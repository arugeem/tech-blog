import express from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../index';

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: '인증이 필요합니다.' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'fallback-secret';
    const decoded = jwt.verify(token, secret) as any;
    (req as any).user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: '유효하지 않은 토큰입니다.' });
  }
};

// Get all posts with filtering and search
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      author,
      sort
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {};

    if (category && category !== 'all') {
      where.category = category;
    }

    if (author) {
      where.author = {
        name: {
          contains: author as string,
          mode: 'insensitive'
        }
      };
    }

    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { content: { contains: search as string, mode: 'insensitive' } },
        { tags: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true
            }
          }
        },
        orderBy: sort === 'popular' ? { likes: 'desc' } : { createdAt: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.post.count({ where })
    ]);

    // Parse tags for each post
    const postsWithParsedTags = posts.map(post => ({
      ...post,
      tags: JSON.parse(post.tags)
    }));

    res.json({
      posts: postsWithParsedTags,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });

  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: '게시물을 가져오는 중 오류가 발생했습니다.' });
  }
});

// Get single post by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params as { id: string };

    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!post) {
      return res.status(404).json({ error: '게시물을 찾을 수 없습니다.' });
    }

    // Increment views
    await prisma.post.update({
      where: { id },
      data: { views: { increment: 1 } }
    });

    const postWithParsedTags = {
      ...post,
      tags: JSON.parse(post.tags)
    };

    res.json(postWithParsedTags);

  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: '게시물을 가져오는 중 오류가 발생했습니다.' });
  }
});

// Create new post
router.post('/', authenticateToken, async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const { title, content, category, tags } = req.body;
    const userId = (req as any).user.userId;

    if (!title || !content || !category) {
      return res.status(400).json({ error: '제목, 내용, 카테고리는 필수입니다.' });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        category,
        tags: JSON.stringify(tags || []) as string,
        authorId: userId as string
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    });

    const postWithParsedTags = {
      ...post,
      tags: JSON.parse(post.tags)
    };

    res.json(postWithParsedTags);

  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: '게시물 등록 중 오류가 발생했습니다.' });
  }
});

router.put('/:id', authenticateToken, async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { title, content, category, tags } = req.body;
    const userId = (req as any).user.userId;
    const userRole = (req as any).user.role;

    const existingPost = await prisma.post.findUnique({
      where: { id }
    });

    if (!existingPost) {
      return res.status(404).json({ error: '게시물을 찾을 수 없습니다.' });
    }

    if (existingPost.authorId !== userId && userRole !== 'ADMIN') {
      return res.status(403).json({ error: '수정 권한이 없습니다.' });
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        category,
        tags: JSON.stringify(tags || []) as string,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    });

    const postWithParsedTags = {
      ...post,
      tags: JSON.parse(post.tags)
    };

    res.json(postWithParsedTags);

  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: '게시물 수정 중 오류가 발생했습니다.' });
  }
});

// Delete post
router.delete('/:id', authenticateToken, async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = (req as any).user.userId;
    const userRole = (req as any).user.role;

    const existingPost = await prisma.post.findUnique({
      where: { id }
    });

    if (!existingPost) {
      return res.status(404).json({ error: '게시물을 찾을 수 없습니다.' });
    }

    if (existingPost.authorId !== userId && userRole !== 'ADMIN') {
      return res.status(403).json({ error: '삭제 권한이 없습니다.' });
    }

    await prisma.post.delete({
      where: { id }
    });

    res.json({ message: '게시물이 삭제되었습니다.' });

  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: '게시물 삭제 중 오류가 발생했습니다.' });
  }
});

// Like post
router.post('/:id/like', async (req, res) => {
  try {
    const { id } = req.params as { id: string };

    const post = await prisma.post.update({
      where: { id },
      data: { likes: { increment: 1 } }
    });

    res.json({ likes: post.likes });

  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ error: '좋아요 처리 중 오류가 발생했습니다.' });
  }
});

export default router;