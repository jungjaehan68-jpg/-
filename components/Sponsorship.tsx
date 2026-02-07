
import React, { useState } from 'react';
import { CreditCard, Calendar, Gift, Heart, ArrowRight, X, CheckCircle2 } from 'lucide-react';

interface SponsorshipProps {
  bankAccount: string;
}

const Sponsorship: React.FC<SponsorshipProps> = ({ bankAccount }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const [form, setForm] = useState({
    type: '정기후원',
    amount: '',
    period: '계속',
    name: '',
    birthday: '',
    phone: '',
    email: '',
    address: '',
    church: '',
    position: '',
    prayerPartner: false,
    agreed: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agreed) {
      alert('약관에 동의해주세요.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/xpqjzpwl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'Sponsorship Pledge',
          ...form
        })
      });

      if (response.ok) {
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
          setIsModalOpen(false);
          setForm({ ...form, name: '', amount: '', phone: '', email: '', birthday: '', address: '', church: '', position: '', agreed: false });
        }, 3000);
      } else {
        alert('전송에 실패했습니다. 다시 시도해주세요.');
      }
    } catch (err) {
      alert('오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const methods = [
    {
      title: "정기 후원 (Monthly)",
      desc: "매월 약정된 금액으로 사역이 멈추지 않게 하는 가장 큰 힘입니다.",
      icon: <Calendar className="text-blue-600" />,
      tag: "매달 기도의 무릎을 함께 모아주세요"
    },
    {
      title: "일시 후원 (One-time)",
      desc: "긴급 구호, 선교 센터 건축 등 특별한 프로젝트를 지원합니다.",
      icon: <Gift className="text-orange-600" />,
      tag: "자유로운 금액으로 동참 가능"
    },
    {
      title: "기도 후원 (Prayer)",
      desc: "사역의 동력을 공급하는 기도의 힘, 중보 기도 네트워크에 참여하세요.",
      icon: <Heart className="text-rose-600" />,
      tag: "가장 강력한 선교의 도구"
    }
  ];

  return (
    <div className="py-32 bg-[#1a3c34] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[#967156] font-black tracking-widest uppercase text-sm mb-6">BECOME A BRIDGE MAKER</h2>
            <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              당신도<br />'보내는 선교사'입니다
            </h3>
            <p className="text-stone-300 text-lg leading-relaxed mb-10">
              현장으로 가는 선교사가 있다면, 그들을 지원하는 선교사가 필요합니다.<br />
              커피 한 잔의 값이면 선교지의 끊어진 다리를 다시 이을 수 있습니다.<br />
              킹덤 브릿지와 함께 <strong>하나님 나라의 주주(株主)</strong>가 되어주세요.
            </p>
            
            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
              <div className="flex items-center gap-4 mb-4">
                <CreditCard className="text-[#967156]" />
                <h4 className="font-bold text-xl">공식 후원 계좌</h4>
              </div>
              <p className="text-2xl font-black text-white tracking-tight mb-2">{bankAccount.split('(')[0]}</p>
              <p className="text-stone-400 text-sm">예금주: 킹덤브릿지미션</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {methods.map((m, idx) => (
              <div key={idx} className="bg-white group p-8 rounded-[35px] flex items-center gap-8 hover:translate-x-4 transition-transform duration-500 cursor-pointer">
                <div className="w-16 h-16 bg-stone-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  {m.icon}
                </div>
                <div>
                  <h4 className="text-xl font-black text-[#1a3c34] mb-1">{m.title}</h4>
                  <p className="text-[#967156] text-[10px] font-bold uppercase tracking-widest mb-2">{m.tag}</p>
                  <p className="text-stone-500 text-sm">{m.desc}</p>
                </div>
                <ArrowRight className="ml-auto text-stone-200 group-hover:text-[#967156] transition-colors" />
              </div>
            ))}
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full mt-4 py-6 bg-[#967156] text-white font-black rounded-full hover:bg-[#7a5c46] transition-all flex items-center justify-center gap-2 shadow-2xl shadow-orange-900/40"
            >
              온라인 후원 약정서 작성하기
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Sponsorship Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/90 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white text-[#1a3c34] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[40px] shadow-2xl p-8 md:p-12 animate-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-8 right-8 p-2 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            {isSent ? (
              <div className="py-20 text-center space-y-6">
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={56} />
                </div>
                <h3 className="text-3xl font-black">약정이 완료되었습니다!</h3>
                <p className="text-stone-500 text-lg">열방을 향한 다리가 되어주셔서 진심으로 감사합니다.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h3 className="text-3xl font-black mb-2">온라인 후원 약정서</h3>
                  <p className="text-stone-500 font-medium">하나님 나라의 주주로 동참해주셔서 감사합니다.</p>
                </div>

                <div className="space-y-6">
                  {/* 후원 정보 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">후원 구분</label>
                      <select 
                        value={form.type} 
                        onChange={e => setForm({...form, type: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#967156]/20"
                      >
                        <option>정기후원</option>
                        <option>일시후원</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">후원 금액 (원)</label>
                      <input 
                        type="number" 
                        placeholder="예: 30000"
                        required
                        value={form.amount}
                        onChange={e => setForm({...form, amount: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#967156]/20"
                      />
                    </div>
                  </div>

                  {/* 후원자 정보 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">성명</label>
                      <input 
                        type="text" 
                        required
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">생년월일 (8자리)</label>
                      <input 
                        type="text" 
                        placeholder="19900101"
                        required
                        value={form.birthday}
                        onChange={e => setForm({...form, birthday: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">핸드폰 번호</label>
                      <input 
                        type="tel" 
                        required
                        value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">이메일 주소</label>
                      <input 
                        type="email" 
                        required
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">주소</label>
                    <input 
                      type="text" 
                      value={form.address}
                      onChange={e => setForm({...form, address: e.target.value})}
                      className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">섬기는 교회</label>
                      <input 
                        type="text" 
                        value={form.church}
                        onChange={e => setForm({...form, church: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-stone-400 uppercase tracking-widest">직분</label>
                      <input 
                        type="text" 
                        value={form.position}
                        onChange={e => setForm({...form, position: e.target.value})}
                        className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-5 bg-stone-50 rounded-2xl space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 accent-[#967156]"
                        checked={form.prayerPartner}
                        onChange={e => setForm({...form, prayerPartner: e.target.checked})}
                      />
                      <span className="text-sm font-bold">기도 후원에 동참하겠습니다</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer border-t border-stone-200 pt-4">
                      <input 
                        type="checkbox" 
                        required
                        className="w-5 h-5 accent-[#967156] mt-1"
                        checked={form.agreed}
                        onChange={e => setForm({...form, agreed: e.target.checked})}
                      />
                      <span className="text-xs text-stone-500 leading-relaxed">
                        이와 같이 킹덤브릿지미션을 위하여 기도하며 후원하며 하나님 나라 확장과 선교사역에 동참하겠습니다. (개인정보 수집 및 이용 동의 포함)
                      </span>
                    </label>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[#967156] text-white rounded-2xl font-black text-lg hover:bg-[#7a5c46] transition-all disabled:opacity-50 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : '약정서 제출하기'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sponsorship;
