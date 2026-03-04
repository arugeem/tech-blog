import type { ArchivePost } from '../../types/archive';
import FeaturedCard from './FeaturedCard';
import SidebarCard from './SidebarCard';
import GridCard from './GridCard';

interface Props {
  posts: ArchivePost[];
  onLoadMore: () => void;
  hasMore: boolean;
  isLoadingMore: boolean;
}

const PostGrid = ({ posts, onLoadMore, hasMore, isLoadingMore }: Props) => {
  if (posts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-20 pb-24 text-center py-24">
        <p className="text-slate-500 text-lg">No stories found.</p>
      </div>
    );
  }

  const featured = posts[0];
  const sidebar = posts.slice(1, 3);
  const grid = posts.slice(3, 6);
  const extra = posts.slice(6);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-20 pb-24">
      {/* Row 1: Featured + Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <FeaturedCard post={featured} />

        {sidebar.length > 0 && (
          <div className="md:col-span-4 flex flex-col gap-10">
            {sidebar.map((post) => (
              <SidebarCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>

      {/* Row 2: 3-col grid */}
      {grid.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-10">
          {grid.map((post) => (
            <GridCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Extra posts (load more appended) */}
      {extra.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-10">
          {extra.map((post) => (
            <GridCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="mt-20 flex justify-center">
          <button
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="px-10 py-4 border-2 border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all rounded-lg uppercase tracking-widest text-sm disabled:opacity-50"
          >
            {isLoadingMore ? 'Loading…' : 'Load More Stories'}
          </button>
        </div>
      )}
    </section>
  );
};

export default PostGrid;
