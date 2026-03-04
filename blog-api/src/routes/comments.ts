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

// Get comments for a post
router.get('/post/:postId', async (req, res) => {
  try {
    const { postId } = req.params as { postId: string };
    const { page = 1, limit = 20 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where: { postId },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.comment.count({ where: { postId } })
    ]);

    res.json({
      comments,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });

  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ error: '댓글을 가져오는 중 오류가 발생했습니다.' });
  }
});

// Create comment
router.post('/', authenticateToken, async (req, res, next) => {
  try {
    const { content, postId } = req.body;
    const userId = (req as any).user.userId;

    if (!content || !postId) {
      return res.status(400).json({ error: '내용과 게시물 ID는 필수입니다.' });
    }

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      return res.status(404).json({ error: '게시물을 찾을 수 없습니다.' });
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        postId,
        authorId: userId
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

    res.status(201).json(comment);

  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ error: '댓글 작성 중 오류가 발생했습니다.' });
  }
});

// Update comment
router.put('/:id', authenticateToken, async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const { content } = req.body;
    const userId = (req as any).user.userId;
    const userRole = (req as any).user.role;

    if (!content) {
      return res.status(400).json({ error: '내용은 필수입니다.' });
    }

    const existingComment = await prisma.comment.findUnique({
      where: { id }
    });

    if (!existingComment) {
      return res.status(404).json({ error: '댓글을 찾을 수 없습니다.' });
    }

    if (existingComment.authorId !== userId && userRole !== 'ADMIN') {
      return res.status(403).json({ error: '수정 권한이 없습니다.' });
    }

    const updatedComment = await prisma.comment.update({
      where: { id },
      data: { content },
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

    res.json(updatedComment);

  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({ error: '댓글 수정 중 오류가 발생했습니다.' });
  }
});

// Delete comment
router.delete('/:id', authenticateToken, async (req, res, next) => {
  try {
    const { id } = req.params as { id: string };
    const userId = (req as any).user.userId;
    const userRole = (req as any).user.role;

    const existingComment = await prisma.comment.findUnique({
      where: { id }
    });

    if (!existingComment) {
      return res.status(404).json({ error: '댓글을 찾을 수 없습니다.' });
    }

    if (existingComment.authorId !== userId && userRole !== 'ADMIN') {
      return res.status(403).json({ error: '삭제 권한이 없습니다.' });
    }

    await prisma.comment.delete({
      where: { id }
    });

    res.json({ message: '댓글이 삭제되었습니다.' });

  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ error: '댓글 삭제 중 오류가 발생했습니다.' });
  }
});

export default router;