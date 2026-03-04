import { useNavigate } from 'react-router-dom';
import type { ArchivePost } from '../../types/archive';

const FALLBACK = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80';

interface Props {
  post: ArchivePost;
}

const SidebarCard = ({ post }: Props) => {
  const navigate = useNavigate();

  return (
    <article
      className="group cursor-pointer"
      onClick={() => navigate(`/post/${post.id}`)}
    >
      <div className="overflow-hidden rounded-xl mb-4 bg-slate-200 aspect-[4/3]">
        <img
          src={post.coverImage || FALLBACK}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      <span className="text-xs font-black tracking-widest uppercase text-[#137fec] mb-2 block">
        {post.category}
      </span>

      <h3 className="font-serif text-2xl group-hover:text-[#137fec] transition-colors mb-2">
        {post.title}
      </h3>

      <div className="flex items-center justify-between text-slate-500 text-sm">
        <span>{post.readTime} min read</span>
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-lg">favorite</span>
          <span>{post.likes.toLocaleString()}</span>
        </div>
      </div>
    </article>
  );
};

export default SidebarCard;
