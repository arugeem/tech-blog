import { useNavigate } from 'react-router-dom';
import type { ArchivePost } from '../../types/archive';

const FALLBACK = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80';

interface Props {
  post: ArchivePost;
}

const FeaturedCard = ({ post }: Props) => {
  const navigate = useNavigate();

  return (
    <article
      className="md:col-span-8 group cursor-pointer"
      onClick={() => navigate(`/post/${post.id}`)}
    >
      <div className="overflow-hidden rounded-xl mb-6 bg-slate-200">
        <img
          src={post.coverImage || FALLBACK}
          alt={post.title}
          className="w-full h-64 md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className="flex items-center gap-4 mb-3">
        <span className="text-xs font-black tracking-widest uppercase text-[#137fec]">
          {post.category}
        </span>
        <span className="w-1 h-1 bg-slate-300 rounded-full" />
        <span className="text-xs font-medium text-slate-500">
          {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
      </div>

      <h2 className="font-serif text-3xl md:text-4xl mb-4 group-hover:text-[#137fec] transition-colors">
        {post.title}
      </h2>

      <p className="text-slate-600 mb-6 line-clamp-2">{post.excerpt}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <span className="material-symbols-outlined text-lg">schedule</span>
          {post.readTime} min read
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full hover:bg-[#137fec]/10 hover:text-[#137fec] transition-colors"
        >
          <span className="material-symbols-outlined text-lg">favorite</span>
          <span className="text-sm font-bold">{post.likes.toLocaleString()}</span>
        </button>
      </div>
    </article>
  );
};

export default FeaturedCard;
