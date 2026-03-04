import React, { useState, useEffect } from 'react';
import { useBlogStore } from '../store/blogStore';
import PostCard from '../components/PostCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PostList: React.FC = () => {
  const { 
    filteredPosts, 
    searchQuery, 
    selectedCategory, 
    setSearchQuery, 
    setSelectedCategory,
    loadPosts
  } = useBlogStore();

  useEffect(() => {
    loadPosts({ 
      category: selectedCategory === 'all' ? undefined : selectedCategory,
      search: searchQuery || undefined
    });
  }, [loadPosts, selectedCategory, searchQuery]);
  
  const [displayCount, setDisplayCount] = useState(6);
  const displayedPosts = filteredPosts().slice(0, displayCount);

  const categories = [
    { value: 'all', label: '모든 카테고리' },
    { value: 'tech', label: '기술' },
    { value: 'life', label: '라이프스타일' },
    { value: 'design', label: '디자인' },
    { value: 'business', label: '비즈니스' },
  ];

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
            <h1 className="text-3xl font-bold text-gray-900">최신 게시물</h1>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              
              <form onSubmit={handleSearch} className="flex">
                <input
                  type="text"
                  placeholder="검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-r-lg hover:bg-primary-dark transition-colors"
                >
                  🔍
                </button>
              </form>
            </div>
          </div>

          {displayedPosts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                게시물이 없습니다
              </h3>
              <p className="text-gray-500">
                {searchQuery || selectedCategory !== 'all' 
                  ? '검색 조건에 맞는 게시물이 없습니다.' 
                  : '아직 게시물이 없습니다.'}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {displayedPosts.map((post) => (
                  <PostCard key={post.id} {...post} />
                ))}
              </div>

              {displayedPosts.length < filteredPosts().length && (
                <div className="text-center">
                  <button
                    onClick={handleLoadMore}
                    className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
                  >
                    더 보기
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PostList;