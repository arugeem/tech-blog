import React from 'react';
import { useBlogStore } from '../store/blogStore';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About: React.FC = () => {
  const { posts } = useBlogStore();

  const stats = {
    totalPosts: posts.length,
    totalViews: posts.reduce((sum, post) => sum + post.views, 0),
    totalLikes: posts.reduce((sum, post) => sum + post.likes, 0),
  };

  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen bg-gray-50">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">블로그 소개</h1>
                
                <div className="prose prose-lg max-w-none text-gray-700">
                  <p className="mb-6 leading-relaxed">
                    안녕하세요! 이 블로그는 다양한 주제에 대한 생각과 경험을 공유하는 공간입니다. 
                    기술, 라이프스타일, 디자인, 비즈니스 등 다양한 카테고리의 콘텐츠를 통해 함께 성장하고 
                    영감을 얻어가는 것을 목표로 합니다.
                  </p>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900">우리의 목표</h2>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <span className="text-primary mr-3">✓</span>
                      <span>지식 공유를 통한 커뮤니티 성장 촉진</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-3">✓</span>
                      <span>다양한 관점의 아이디어 교류</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-3">✓</span>
                      <span>실용적인 정보와 영감 제공</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-3">✓</span>
                      <span>지속적인 학습과 개발 문화 조성</span>
                    </li>
                  </ul>

                  <h2 className="text-2xl font-semibold mb-4 text-gray-900">주요 카테고리</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-blue-900 mb-2">🔧 기술</h3>
                      <p className="text-blue-700">
                        최신 개발 트렌드, 프로그래밍 언어, 프레임워크 관련 정보
                      </p>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-purple-900 mb-2">🎨 디자인</h3>
                      <p className="text-purple-700">
                        UI/UX, 웹 디자인, 시각적 경험 디자인 관련 콘텐츠
                      </p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-green-900 mb-2">🌱 라이프스타일</h3>
                      <p className="text-green-700">
                        일상, 여행, 건강, 개인 성장에 대한 이야기
                      </p>
                    </div>
                    <div className="bg-orange-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-orange-900 mb-2">💼 비즈니스</h3>
                      <p className="text-orange-700">
                        경영, 마케팅, 스타트업, 커리어 관련 조언
                      </p>
                    </div>
                  </div>

                  <h2 className="text-2xl font-semibold mb-4 text-gray-900">참여 방법</h2>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <ol className="space-y-3">
                      <li>1. 회원가입으로 커뮤니티에 참여하세요</li>
                      <li>2. 흥미로운 주제로 게시물을 작성해주세요</li>
                      <li>3. 다른 사람의 게시물에 댓글과 좋아요로 소통하세요</li>
                      <li>4. 지식과 경험을 나누며 함께 성장해요</li>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stats.totalPosts}</div>
                  <div className="text-gray-600 font-medium">게시물</div>
                  <div className="text-gray-500 text-sm mt-2">지금까지 작성된 총 게시물 수</div>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stats.totalViews}</div>
                  <div className="text-gray-600 font-medium">조회수</div>
                  <div className="text-gray-500 text-sm mt-2">전체 게시물 조회 수 합계</div>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stats.totalLikes}</div>
                  <div className="text-gray-600 font-medium">좋아요</div>
                  <div className="text-gray-500 text-sm mt-2">받은 좋아요 총 개수</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-lg p-8 text-center">
                <h2 className="text-3xl font-bold mb-4">함께 이야기를 나눠요</h2>
                <p className="mb-6 opacity-90">
                  당신의 경험과 지식이 다른 사람에게 영감이 될 수 있습니다.
                </p>
                <a
                  href="/write"
                  className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  첫 게시물 작성하기
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;