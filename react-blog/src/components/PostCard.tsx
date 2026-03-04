import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogStore } from '../store/blogStore';

interface PostCardProps {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    name: string;
  };
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  reversed?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  title,
  content,
  category,
  author,
  createdAt,
  likes,
  reversed = false,
}) => {
  const { likePost } = useBlogStore();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }).toUpperCase();
  };

  const readTime = Math.max(1, Math.ceil(content.length / 1000));
  const excerpt = content.length > 160 ? content.substring(0, 160) + '...' : content;

  const getCategoryLabel = (cat: string) => {
    const map: Record<string, string> = {
      tech: 'Technology',
      design: 'Design',
      life: 'Lifestyle',
      business: 'Business',
    };
    return map[cat] ?? cat;
  };

  const placeholderColors: Record<string, string> = {
    tech: 'from-slate-700 to-slate-900',
    design: 'from-stone-300 to-stone-500',
    life: 'from-emerald-200 to-teal-400',
    business: 'from-amber-200 to-orange-400',
  };
  const gradient = placeholderColors[category] ?? 'from-gray-200 to-gray-400';

  return (
    <article className={`grid grid-cols-1 md:grid-cols-12 gap-12 items-center`}>
      <div className={`md:col-span-7 overflow-hidden rounded-lg group ${reversed ? 'order-1 md:order-2' : ''}`}>
        <Link to={`/post/${id}`}>
          <div className={`w-full h-[480px] bg-gradient-to-br ${gradient} article-img`} />
        </Link>
      </div>

      <div className={`md:col-span-5 ${reversed ? 'md:pr-12 order-2 md:order-1' : 'md:pl-12'}`}>
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#137fec] font-bold">
          {getCategoryLabel(category)}
        </span>
        <Link to={`/post/${id}`}>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-6 leading-tight hover:opacity-70 transition-opacity">
            {title}
          </h2>
        </Link>
        <p className="text-gray-600 mb-8 leading-relaxed">{excerpt}</p>
        <div className="text-xs opacity-50 mb-2">{author.name}</div>
        <div className="flex items-center justify-between border-t border-gray-100 pt-6">
          <div className="text-[10px] uppercase tracking-widest opacity-50">
            {formatDate(createdAt)} — {readTime} MIN READ
          </div>
          <button
            onClick={() => likePost(id)}
            className="flex items-center space-x-2 group/btn"
          >
            <svg
              className="h-4 w-4 text-gray-400 group-hover/btn:text-red-500 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span className="text-xs font-medium text-gray-400 group-hover/btn:text-ink transition-colors">
              {likes >= 1000 ? `${(likes / 1000).toFixed(1)}k` : likes}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;