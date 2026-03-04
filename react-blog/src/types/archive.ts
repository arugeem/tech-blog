import type { Post } from '../api/posts';

export type { Post };

export interface ArchivePost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage?: string;
  author: { id: string; name: string; avatar?: string };
  likes: number;
  readTime: number;
  createdAt: string;
}

export interface CategoryOption {
  value: string;
  label: string;
}

export const ARCHIVE_CATEGORIES: CategoryOption[] = [
  { value: 'all', label: 'All Stories' },
  { value: 'tech', label: 'Tech' },
  { value: 'design', label: 'Design' },
  { value: 'life', label: 'Lifestyle' },
  { value: 'business', label: 'Business' },
];

export const toArchivePost = (post: Post): ArchivePost => {
  const words = post.content.trim().split(/\s+/).length;
  return {
    id: post.id,
    title: post.title,
    excerpt: post.content.replace(/<[^>]*>/g, '').slice(0, 150).trimEnd() + '…',
    category: post.category,
    coverImage: post.coverImage,
    author: post.author,
    likes: post.likes,
    readTime: Math.max(1, Math.ceil(words / 200)),
    createdAt: post.createdAt,
  };
};
