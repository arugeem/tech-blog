import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBlogStore } from '../store/blogStore';
import PostCard from '../components/PostCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdpXlIonk3Oq2Ab9SgUkW7NOcrrTvaUNsnS2_-iWHKP1Ar9APV9AjxV0-6pDaKyuy-GsyyY376-ButqtUiwfeWs9mKc_f0PFxwTg1fsu_IZXXJtr7712b5wHf2jSUoGtAFQZ4odQXN3jb4MZEzrHQdoWKG6g7din0Qs8V8Kk-6vZAi429ZDnJb9WMXY8U8KmDK_j13gtNzoa4z5I7BKECa6eKk1nzMnfcZB6n89EvyXSsL3kkRbPF-w-SHpRZTGH__0crH205nTpUQ';

const SPACE_IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB_wSX_bKtZqYlMar4qrtsWHHIFnLbvOVEIl9lR0WFAx8vaY1388VoLfV2xMPAhv6Uvjl8-_Fpw87XJjvf86vNkhY_AoXGLmeEmvH7fWJCJjdO_i01Vx4kSHjNOB546VAm24-d0_2UtHsFguNmBn6SffdvK6LYScAjseEy3QhinhUiejSNVIP9pBBioNTqsVwXUGn9bHfLtUZhgu7JOYSokFn5NgE1ImetEEyxzVXkN1qRIJMjt2dED8Q4_xN5Fp4UM69EVkACY2ftt',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC0qlB5hOsVO5CTjkgv8_mlIuwf0onJfi0y_6DIM8EkZuAqS4tRgBc8-0xqGAUz2DJw27fZ3xwKQXgF_SOcriLF8_7aD9PiGp2HYd4la6csiNGVsoJVYh94lKsxkqaJSEKlk5ltzwepzsCGTF40NjW1jSbsvlTg3SQHuruQsEtke65Ze-ECqUZtep16hFmjw3ATH2FcdSLqAth8m1Uo-gXXOIMSkuZHz6z0vvpnJt8PFMSY2fGTmfI6hV_yNr6L7leHUoMQlr1E3fR3',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB6s97GcWuz7tRnqF6aB_LKq-gz1-cwf9_OCMiWhpTL1wZDWzfK0NP3b0e9LQM2gBKWvDxIOJq39g2xjV8ZCKt_KXxucq5lLKQVTkXocdgNkxvJrHTGfNbEDhW2gEuN8Ug2DZZmf-YUAECZBmraxixGevuJlZOGDRVXJ-TgkJRkKFdn7YDM2AOnn2WDy-UHfhdKUNb_7aNAi9q8kRmaZpM0LOq7vIyFZWyfOhx7tQ4uTIgIFt2kSpzXuZJWDdZrjkjJePSROrGoqACE',
];

const SPACE_LABELS = [
  { index: '01', type: 'Objects', name: 'The Herit Library', location: 'Seoul, Gangnam-gu' },
  { index: '02', type: 'Atmosphere', name: 'Pause & Reflect Cafe', location: 'Kyoto, Japan' },
  { index: '03', type: 'Creation', name: 'Drafting Studio 4', location: 'Berlin, DE' },
];

const Home: React.FC = () => {
  const { posts, loadPosts } = useBlogStore();

  useEffect(() => {
    loadPosts({ limit: 6 });
  }, [loadPosts]);

  const journalPosts = posts.slice(0, 2);
  const spacePosts = posts.slice(2, 5);

  return (
    <>
      <Header />

      <header className="relative w-full overflow-hidden bg-cream pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between relative z-10">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] mb-4 block opacity-60">
              Vol. 01 — The Aesthetic Issue
            </span>
            <h1 className="text-7xl md:text-[120px] font-serif leading-[0.9] kerning-tight mb-8">
              The art of <br /><i className="font-normal">nothing.</i>
            </h1>
            <p className="text-lg opacity-80 leading-relaxed max-w-md">
              A digital journal dedicated to minimalist architecture, curated living, and the quiet spaces in between.
            </p>
          </div>
          <div className="mt-12 md:mt-0 text-right">
            <div className="text-[10px] uppercase tracking-widest mb-2 opacity-50">Latest Posts</div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium">{posts.length > 0 ? posts[0]?.author?.name ?? 'Chronicle' : 'Chronicle'}</span>
              <div className="w-12 h-px bg-ink opacity-20" />
              <Link to="/posts" className="text-sm opacity-50 hover:opacity-100 transition-opacity">View All →</Link>
            </div>
          </div>
        </div>

        <div className="mt-16 relative h-[600px] w-full overflow-hidden rounded-lg grayscale hover:grayscale-0 transition-all duration-1000">
          <img
            alt="Chronicle Hero"
            className="w-full h-full object-cover"
            src={HERO_IMAGE}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[200px] font-serif opacity-5 text-white select-none kerning-tight">
              Quiet
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-24">
        {journalPosts.length > 0 ? (
          <section className="space-y-40">
            {journalPosts.map((post, i) => (
              <PostCard key={post.id} {...post} reversed={i % 2 !== 0} />
            ))}
          </section>
        ) : (
          <section className="text-center py-40">
            <p className="text-4xl font-serif opacity-30">No stories yet.</p>
            <Link
              to="/write"
              className="mt-8 inline-block text-xs uppercase tracking-widest border-b border-ink pb-1 hover:text-[#137fec] hover:border-[#137fec] transition-colors"
            >
              Write the first one →
            </Link>
          </section>
        )}

        <section className="mt-40 border-t border-ink/10 pt-24 relative">
          <div className="absolute left-0 top-24 vertical-text text-[10px] uppercase tracking-[1em] opacity-30 h-full hidden lg:block">
            CURATED COLLECTIONS / 2024
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start mb-20 md:ml-12">
            <h3 className="text-5xl font-serif leading-none">
              Spaces of <br />Resonance.
            </h3>
            <p className="max-w-sm text-sm opacity-60 mt-6 md:mt-0 leading-relaxed">
              A physical extension of our digital philosophy. These are locations that embody the Chronicle spirit—quiet, deliberate, and deeply human.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:ml-12">
            {spacePosts.length > 0 ? spacePosts.map((post, i) => (
              <div key={post.id} className={`space-y-6 ${i === 1 ? 'md:mt-12' : ''}`}>
                <Link to={`/post/${post.id}`} className="block">
                  <div className={`aspect-[4/5] overflow-hidden rounded-lg bg-gradient-to-br ${
                    post.category === 'tech' ? 'from-slate-700 to-slate-900' :
                    post.category === 'design' ? 'from-stone-300 to-stone-500' :
                    post.category === 'life' ? 'from-emerald-200 to-teal-400' :
                    'from-amber-200 to-orange-400'
                  } hover:opacity-80 transition-opacity cursor-pointer`} />
                </Link>
                <div>
                  <span className="text-[9px] uppercase tracking-widest opacity-40">
                    {String(i + 1).padStart(2, '0')} / {post.category}
                  </span>
                  <Link to={`/post/${post.id}`}>
                    <h4 className="text-xl font-medium mt-2 hover:opacity-60 transition-opacity">{post.title}</h4>
                  </Link>
                  <p className="text-xs opacity-50 mt-1 uppercase tracking-tighter">{post.author.name}</p>
                </div>
              </div>
            )) : SPACE_LABELS.map((space, i) => (
              <div key={space.index} className={`space-y-6 ${i === 1 ? 'md:mt-12' : ''}`}>
                <div className="aspect-[4/5] bg-gray-100 overflow-hidden rounded-lg">
                  <img
                    className="w-full h-full object-cover hover:opacity-80 transition-opacity cursor-pointer"
                    src={SPACE_IMAGES[i]}
                    alt={space.name}
                  />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest opacity-40">
                    {space.index} / {space.type}
                  </span>
                  <h4 className="text-xl font-medium mt-2">{space.name}</h4>
                  <p className="text-xs opacity-50 mt-1 uppercase tracking-tighter">{space.location}</p>
                </div>
              </div>
            ))}
          </div>

          {posts.length > 0 && (
            <div className="mt-20 md:ml-12 flex items-center space-x-6">
              <Link
                to="/posts"
                className="text-xs uppercase tracking-widest border-b border-ink pb-1 hover:text-[#137fec] hover:border-[#137fec] transition-colors"
              >
                View All Posts →
              </Link>
              <span className="text-xs opacity-30">{posts.length} stories</span>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;