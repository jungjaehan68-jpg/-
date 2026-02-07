
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface ContactProps {
  email: string;
  phone: string;
}

const Contact: React.FC<ContactProps> = ({ email, phone }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('https://formspree.io/f/xpqjzpwl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          formType: 'General Contact',
          ...formData
        })
      });

      if (response.ok) {
        setIsSent(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('전송에 실패했습니다. 나중에 다시 시도해주세요.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-50 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-stone-100">
          <div className="bg-[#1a3c34] text-white p-12 lg:w-2/5 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-black mb-6">프로젝트 & 사역 문의</h2>
              <p className="text-stone-400 mb-12 font-medium">킹덤 브릿지 미션과 함께 열방을 향한 다리를 건설할 파트너를 기다립니다.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                    <Mail size={22} className="text-[#967156]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Email</span>
                    <span className="font-bold">{email}</span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                    <Phone size={22} className="text-[#967156]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Phone</span>
                    <span className="font-bold">{phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                    <MapPin size={22} className="text-[#967156]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Location</span>
                    <span className="font-bold">서울시 관악구 (정기모임 안내 참조)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#967156] transition-all cursor-pointer group">
                <span className="text-xs font-bold group-hover:text-white">YT</span>
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#967156] transition-all cursor-pointer group">
                <span className="text-xs font-bold group-hover:text-white">IG</span>
              </div>
            </div>
          </div>

          <div className="p-12 lg:w-3/5 bg-white">
            {isSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-black text-[#1a3c34]">메시지가 성공적으로 전달되었습니다!</h3>
                <p className="text-stone-500 max-w-sm mx-auto">남겨주신 소중한 문의 사항을 검토 후 빠른 시일 내에 답변 드리겠습니다. 감사합니다.</p>
                <button 
                  onClick={() => setIsSent(false)}
                  className="px-8 py-3 bg-stone-100 text-stone-600 font-bold rounded-full hover:bg-stone-200 transition-colors"
                >
                  새로운 메시지 보내기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">이름 / 단체명</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="성함 혹은 교회명을 입력하세요"
                      className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#967156]/20 focus:border-[#967156] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">연락처 (이메일/번호)</label>
                    <input 
                      type="text" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="연락받으실 정보를 입력하세요"
                      className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#967156]/20 focus:border-[#967156] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-stone-400 uppercase tracking-widest">문의 내용</label>
                  <textarea 
                    rows={6}
                    required
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="사역 협력 혹은 후원 관련 문의 내용을 남겨주세요."
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#967156]/20 focus:border-[#967156] transition-all resize-none"
                  ></textarea>
                </div>
                
                {error && <p className="text-red-500 text-sm font-bold">{error}</p>}

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[#1a3c34] text-white rounded-2xl font-black flex items-center justify-center gap-3 transition-all hover:bg-[#254f45] shadow-xl shadow-teal-900/10 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      메시지 전송하기
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
