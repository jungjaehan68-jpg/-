
import React, { useState } from 'react';
import { SiteConfig, PortfolioItem, BlogPost } from '../types';
import { X, Save, Plus, Trash2, Edit2, Layout, Image, FileText, Settings } from 'lucide-react';

interface AdminDashboardProps {
  config: SiteConfig;
  onUpdateConfig: (config: SiteConfig) => void;
  portfolio: PortfolioItem[];
  onUpdatePortfolio: (items: PortfolioItem[]) => void;
  blogs: BlogPost[];
  onUpdateBlogs: (posts: BlogPost[]) => void;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  config, onUpdateConfig, 
  portfolio, onUpdatePortfolio,
  blogs, onUpdateBlogs,
  onClose 
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'portfolio' | 'blog'>('general');
  const [tempConfig, setTempConfig] = useState<SiteConfig>(config);
  const [tempPortfolio, setTempPortfolio] = useState<PortfolioItem[]>(portfolio);
  const [tempBlogs, setTempBlogs] = useState<BlogPost[]>(blogs);

  const handleSaveAll = () => {
    onUpdateConfig(tempConfig);
    onUpdatePortfolio(tempPortfolio);
    onUpdateBlogs(tempBlogs);
    alert('설정이 저장되었습니다.');
  };

  const addPortfolio = () => {
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: '새 프로젝트',
      category: 'Web',
      imageUrl: 'https://picsum.photos/seed/new/800/600',
      description: '새 프로젝트 설명을 입력하세요.'
    };
    setTempPortfolio([...tempPortfolio, newItem]);
  };

  const deletePortfolio = (id: string) => {
    setTempPortfolio(tempPortfolio.filter(p => p.id !== id));
  };

  const addBlog = () => {
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: '새 블로그 포스트',
      date: new Date().toLocaleDateString(),
      excerpt: '요약 내용을 입력하세요.',
      content: '',
      imageUrl: 'https://picsum.photos/seed/newblog/800/400'
    };
    setTempBlogs([...tempBlogs, newPost]);
  };

  const deleteBlog = (id: string) => {
    setTempBlogs(tempBlogs.filter(b => b.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[100] flex bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h1 className="font-bold text-xl">관리자 대시보드</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('general')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'general' ? 'bg-black text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <Settings size={18} /> 일반 설정
          </button>
          <button 
            onClick={() => setActiveTab('portfolio')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'portfolio' ? 'bg-black text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <Image size={18} /> 포트폴리오 관리
          </button>
          <button 
            onClick={() => setActiveTab('blog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'blog' ? 'bg-black text-white' : 'hover:bg-gray-100 text-gray-600'}`}
          >
            <FileText size={18} /> 블로그 관리
          </button>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <button 
            onClick={handleSaveAll}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition-colors mb-2"
          >
            <Save size={18} /> 전체 저장
          </button>
          <button 
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-bold transition-colors"
          >
            <X size={18} /> 닫기
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-3xl font-bold mb-8">일반 사이트 설정</h2>
              <div className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">사이트 이름</label>
                  <input 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={tempConfig.siteName}
                    onChange={e => setTempConfig({...tempConfig, siteName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">메인 헤드라인 (Hero Title)</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
                    value={tempConfig.heroTitle}
                    onChange={e => setTempConfig({...tempConfig, heroTitle: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">서브 헤드라인 (Hero Subtitle)</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
                    value={tempConfig.heroSubtitle}
                    onChange={e => setTempConfig({...tempConfig, heroSubtitle: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">회사 소개 (About)</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-48"
                    value={tempConfig.aboutText}
                    onChange={e => setTempConfig({...tempConfig, aboutText: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">대표 이메일</label>
                    <input 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={tempConfig.contactEmail}
                      onChange={e => setTempConfig({...tempConfig, contactEmail: e.target.value})}
                    />
                  </div>
                   <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">대표 전화번호</label>
                    <input 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={tempConfig.contactPhone}
                      onChange={e => setTempConfig({...tempConfig, contactPhone: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">포트폴리오 관리</h2>
                <button 
                  onClick={addPortfolio}
                  className="bg-black text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800"
                >
                  <Plus size={18} /> 항목 추가
                </button>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {tempPortfolio.map((item, idx) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-6">
                    <div className="w-48 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          className="px-3 py-2 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-blue-500 outline-none text-sm font-bold"
                          placeholder="제목"
                          value={item.title}
                          onChange={e => {
                            const updated = [...tempPortfolio];
                            updated[idx].title = e.target.value;
                            setTempPortfolio(updated);
                          }}
                        />
                        <input 
                          className="px-3 py-2 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                          placeholder="카테고리"
                          value={item.category}
                          onChange={e => {
                            const updated = [...tempPortfolio];
                            updated[idx].category = e.target.value;
                            setTempPortfolio(updated);
                          }}
                        />
                      </div>
                      <input 
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                        placeholder="이미지 URL"
                        value={item.imageUrl}
                        onChange={e => {
                          const updated = [...tempPortfolio];
                          updated[idx].imageUrl = e.target.value;
                          setTempPortfolio(updated);
                        }}
                      />
                    </div>
                    <button 
                      onClick={() => deletePortfolio(item.id)}
                      className="text-red-500 p-2 hover:bg-red-50 rounded-lg self-start transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
               <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">블로그 관리</h2>
                <button 
                  onClick={addBlog}
                  className="bg-black text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800"
                >
                  <Plus size={18} /> 게시글 작성
                </button>
              </div>

              <div className="space-y-6">
                {tempBlogs.map((post, idx) => (
                  <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1 space-y-4 pr-6">
                        <input 
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                          placeholder="제목"
                          value={post.title}
                          onChange={e => {
                            const updated = [...tempBlogs];
                            updated[idx].title = e.target.value;
                            setTempBlogs(updated);
                          }}
                        />
                        <textarea 
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-blue-500 outline-none text-sm h-20"
                          placeholder="요약 내용"
                          value={post.excerpt}
                          onChange={e => {
                            const updated = [...tempBlogs];
                            updated[idx].excerpt = e.target.value;
                            setTempBlogs(updated);
                          }}
                        />
                      </div>
                      <button 
                        onClick={() => deleteBlog(post.id)}
                        className="text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
