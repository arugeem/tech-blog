import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBlogStore } from '../store/blogStore';
import { useAuthStore } from '../store/authStore';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentPost, isLoading, loadPost, likePost, deletePost, setCurrentPost } = useBlogStore();
  const { user, isAuthenticated } = useAuthStore();
  const [isLiked, setIsLiked] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  useEffect(() => {
    if (id) {
      loadPost(id);
    }
    return () => setCurrentPost(null);
  }, [id, loadPost, setCurrentPost]);

  const handleLike = async () => {
    if (currentPost && !isLiked) {
      await likePost(currentPost.id);
      setIsLiked(true);
    }
  };

  const handleEdit = () => {
    if (currentPost) {
      navigate(`/edit/${currentPost.id}`);
    }
  };

  const handleDelete = async () => {
    if (currentPost && user && (user.role === 'ADMIN' || currentPost.author.id === user.id)) {
      await deletePost(currentPost.id);
      navigate('/posts');
    }
  };

  const handleShare = async () => {
    if (currentPost && navigator.share) {
      try {
        await navigator.share({
          title: currentPost.title,
          text: currentPost.content.substring(0, 100),
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2000);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryLabel = (category: string) => {
    const map: Record<string, string> = {
      tech: 'Technology',
      design: 'Design',
      life: 'Lifestyle',
      business: 'Business',
    };
    return map[category] ?? category;
  };

  const canEdit =
    isAuthenticated &&
    currentPost &&
    (user?.role === 'ADMIN' || currentPost.author.id === user?.id);

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="pt-20 min-h-screen flex items-center justify-center bg-cream">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-ink/20 border-t-ink rounded-full animate-spin mx-auto mb-6" />
            <p className="text-sm uppercase tracking-widest text-gray-400">Loading article</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!currentPost) {
    return (
      <>
        <Header />
        <main className="pt-20 min-h-screen flex items-center justify-center bg-cream">
          <div className="text-center max-w-sm">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">404</p>
            <h2 className="font-serif text-4xl kerning-tight font-bold text-ink mb-4">
              Article Not Found
            </h2>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Link
              to="/posts"
              className="text-xs uppercase tracking-widest border-b border-ink pb-0.5 hover:border-brand hover:text-brand transition-colors"
            >
              Back to Posts
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const paragraphs = currentPost.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const leadParagraph = paragraphs[0] ?? '';
  const restParagraphs = paragraphs.slice(1);

  const sentences = leadParagraph.split(/(?<=[.!?])\s+/);
  const pullQuoteSource = sentences.find((s) => s.length > 80) ?? leadParagraph;
  const pullQuote =
    pullQuoteSource.length > 160
      ? pullQuoteSource.substring(0, 160).replace(/\s\S+$/, '') + '…'
      : pullQuoteSource;

  const readTime = Math.max(1, Math.ceil(currentPost.content.split(/\s+/).length / 200));
  const sectionHeading = getCategoryLabel(currentPost.category);
  const heroImageUrl = `https://picsum.photos/seed/${currentPost.id}/1200/700`;
  const midImageUrl = `https://picsum.photos/seed/${currentPost.id}mid/800/500`;

  return (
    <>
      <Header />

      <main className="pt-20 bg-cream min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-8 pt-10 pb-6">
          <nav className="flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-400">
            <Link to="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <Link to="/posts" className="hover:text-ink transition-colors">
              {getCategoryLabel(currentPost.category)}
            </Link>
            <span>/</span>
            <span className="text-gray-600 truncate max-w-xs">
              {currentPost.title.length > 40
                ? currentPost.title.substring(0, 40) + '…'
                : currentPost.title}
            </span>
          </nav>
        </div>

        <header className="max-w-5xl mx-auto px-6 md:px-8 pb-10">
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="border border-ink/30 rounded-full px-4 py-1 text-xs uppercase tracking-widest text-ink/60 hover:border-ink hover:text-ink transition-colors cursor-default">
              {getCategoryLabel(currentPost.category)}
            </span>
            {currentPost.tags.slice(0, 2).map((tag, i) => (
              <span
                key={i}
                className="border border-ink/20 rounded-full px-4 py-1 text-xs uppercase tracking-widest text-ink/40 hover:border-ink hover:text-ink transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-[4.5rem] kerning-tight font-bold text-ink leading-[1.05] mb-10 max-w-4xl">
            {currentPost.title}
          </h1>

          <div className="flex items-center justify-between border-t border-b border-ink/10 py-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-ink/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                {currentPost.author.avatar ? (
                  <img
                    src={currentPost.author.avatar}
                    alt={currentPost.author.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-medium text-ink/50">
                    {currentPost.author.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{currentPost.author.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDate(currentPost.createdAt)}&ensp;·&ensp;{readTime} min read&ensp;·&ensp;{currentPost.views} views
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                disabled={isLiked}
                className={`group flex items-center gap-2 border rounded-full px-4 py-2 text-xs transition-all ${
                  isLiked
                    ? 'border-rose-300 text-rose-400 bg-rose-50'
                    : 'border-ink/20 text-ink/60 hover:border-rose-400 hover:text-rose-500'
                }`}
                title="Like this article"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill={isLiked ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span>{currentPost.likes + (isLiked ? 1 : 0)}</span>
              </button>

              <div className="relative">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 border border-ink/20 rounded-full px-4 py-2 text-xs text-ink/60 hover:border-ink hover:text-ink transition-all"
                  title="Share article"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                  <span>Share</span>
                </button>
                {shareToast && (
                  <div className="absolute right-0 top-10 bg-ink text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap z-50">
                    Link copied!
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-6 md:px-8 mb-16">
          <div className="overflow-hidden rounded-lg aspect-[16/9] bg-gray-100">
            <img
              src={heroImageUrl}
              alt={currentPost.title}
              className="article-img w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <p className="mt-3 text-xs text-gray-400 italic text-center">
            {getCategoryLabel(currentPost.category)} — {currentPost.title}
          </p>
        </div>

        <article className="max-w-2xl mx-auto px-6 md:px-8 pb-24">
          {leadParagraph && (
            <p className="text-lg md:text-xl leading-[1.75] text-gray-700 mb-10 font-light">
              {leadParagraph}
            </p>
          )}

          {pullQuote && (
            <blockquote className="my-14 pl-8 border-l-[3px] border-ink">
              <p className="font-serif text-2xl md:text-3xl italic text-ink kerning-tight leading-[1.35]">
                "{pullQuote}"
              </p>
              <cite className="mt-4 block text-xs uppercase tracking-widest text-gray-400 not-italic">
                — {currentPost.author.name}
              </cite>
            </blockquote>
          )}

          {restParagraphs.map((para, index) => (
            <React.Fragment key={index}>
              {index === 1 && (
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink kerning-tight mt-14 mb-6">
                  The {sectionHeading} of{' '}
                  {currentPost.title.split(' ').slice(0, 3).join(' ')}
                </h2>
              )}

              <p className="text-[17px] leading-[1.85] text-gray-600 mb-7">{para}</p>

              {index === 2 && restParagraphs.length > 3 && (
                <div className="my-12 -mx-4 md:mx-0">
                  <div className="overflow-hidden rounded-lg aspect-[4/3] bg-gray-100">
                    <img
                      src={midImageUrl}
                      alt="Article illustration"
                      className="article-img w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-3 text-xs text-gray-400 italic text-center">
                    Exploring the nuances of {getCategoryLabel(currentPost.category).toLowerCase()}.
                  </p>
                </div>
              )}
            </React.Fragment>
          ))}

          {currentPost.tags.length > 0 && (
            <div className="mt-16 pt-10 border-t border-ink/10">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-5">
                Explore more topics
              </p>
              <div className="flex flex-wrap gap-2">
                {currentPost.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="border border-ink/25 rounded-full px-5 py-2 text-sm text-ink/70 hover:border-ink hover:text-ink transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {canEdit && (
            <div className="mt-10 pt-8 border-t border-ink/10 flex items-center gap-4">
              <button
                onClick={handleEdit}
                className="text-xs uppercase tracking-widest border-b border-ink/30 pb-0.5 hover:border-ink text-ink/60 hover:text-ink transition-colors"
              >
                Edit Article
              </button>
              <span className="text-ink/20">|</span>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="text-xs uppercase tracking-widest border-b border-red-300 pb-0.5 hover:border-red-500 text-red-400 hover:text-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          )}

          {showDeleteConfirm && (
            <div className="mt-8 p-8 border border-red-100 rounded-lg bg-red-50/50">
              <h3 className="font-serif text-xl font-bold text-ink mb-2">Delete this article?</h3>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                This action cannot be undone. The article will be permanently removed.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={handleDelete}
                  className="px-6 py-2.5 bg-red-500 text-white text-xs uppercase tracking-widest rounded-lg hover:bg-red-600 transition-colors"
                >
                  Delete Permanently
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-6 py-2.5 border border-ink/20 text-ink/60 text-xs uppercase tracking-widest rounded-lg hover:border-ink hover:text-ink transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link
              to="/posts"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 hover:text-ink transition-colors"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              All Articles
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
};

export default PostDetail;
