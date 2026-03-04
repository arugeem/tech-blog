import { useEffect } from 'react';
import { useArchiveStore } from '../store/archiveStore';
import { toArchivePost, ARCHIVE_CATEGORIES } from '../types/archive';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ArchiveHero from '../components/archive/ArchiveHero';
import CategoryFilter from '../components/archive/CategoryFilter';
import PostGrid from '../components/archive/PostGrid';
import ArchiveSkeleton from '../components/archive/ArchiveSkeleton';

const Archive = () => {
  const {
    posts,
    activeCategory,
    sort,
    page,
    totalPages,
    isLoading,
    error,
    setCategory,
    setSort,
    loadPage,
    loadNextPage,
  } = useArchiveStore();

  useEffect(() => {
    loadPage(1);
  }, []);

  const archivePosts = posts.map(toArchivePost);
  const isFirstLoad = isLoading && page === 1;
  const isLoadingMore = isLoading && page > 1;
  const hasMore = page < totalPages;

  return (
    <>
      <Header />
      <div className="bg-[#fcfcfc] text-[#1a1a1a] min-h-screen pt-20">
        <main>
          <ArchiveHero />

          <CategoryFilter
            categories={ARCHIVE_CATEGORIES}
            activeCategory={activeCategory}
            sort={sort}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />

          {error && (
            <div className="max-w-7xl mx-auto px-6 md:px-20 mb-8">
              <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
                <span>{error}</span>
                <button
                  onClick={() => loadPage(1)}
                  className="text-sm font-semibold underline hover:no-underline"
                >
                  다시 시도
                </button>
              </div>
            </div>
          )}

          {isFirstLoad ? (
            <ArchiveSkeleton />
          ) : (
            <PostGrid
              posts={archivePosts}
              onLoadMore={loadNextPage}
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
            />
          )}
        </main>

        {/* Newsletter */}
        <section className="bg-slate-900 text-white py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl mb-6">Stay Inspired</h2>
            <p className="text-slate-400 mb-10 text-lg">
              Get the weekly digest of stories and architectural highlights delivered to your inbox.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow bg-slate-800 border-none rounded-lg px-6 py-4 focus:ring-2 focus:ring-[#137fec] outline-none"
              />
              <button
                type="submit"
                className="bg-[#137fec] text-white font-bold px-8 py-4 rounded-lg hover:brightness-110 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Archive;
