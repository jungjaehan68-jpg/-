
import React from 'react';

interface AboutProps {
  content: string;
}

const About: React.FC<AboutProps> = ({ content }) => {
  return (
    <div className="py-32 bg-stone-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Professional Studio" className="w-full h-full object-cover" />
            </div>
            {/* Decorative element that echoes the logo's bridge feel */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#967156] rounded-full flex items-center justify-center p-8 border-8 border-stone-100 shadow-xl">
              <div className="text-center text-white">
                <p className="text-5xl font-black mb-1">100%</p>
                <p className="text-[10px] font-bold tracking-widest uppercase opacity-80">Vision Connected</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[#967156] font-black tracking-[0.3em] uppercase text-sm mb-6">MISSION & VISION</h2>
            <h3 className="text-4xl md:text-6xl font-black text-[#1a3c34] mb-10 leading-[1.15]">
              함께 걷는<br />비즈니스의 여정
            </h3>
            <p className="text-stone-600 text-lg leading-relaxed mb-12 font-medium">
              {content}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-8 bg-white rounded-[30px] shadow-sm">
                <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center font-black mb-4">01</div>
                <h4 className="font-black text-xl text-[#1a3c34] mb-3">연결의 철학</h4>
                <p className="text-stone-500 text-sm leading-relaxed">단순한 공급자와 소비자의 관계를 넘어, 브랜드의 철학이 고객에게 닿는 완벽한 통로가 됩니다.</p>
              </div>
              <div className="p-8 bg-white rounded-[30px] shadow-sm">
                <div className="w-10 h-10 bg-orange-50 text-[#967156] rounded-xl flex items-center justify-center font-black mb-4">02</div>
                <h4 className="font-black text-xl text-[#1a3c34] mb-3">혁신적인 미학</h4>
                <p className="text-stone-500 text-sm leading-relaxed">트렌드를 앞서가는 직선적인 미학을 바탕으로, 시간이 흘러도 변하지 않는 클래식한 가치를 창조합니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 right-[-5%] transform -translate-y-1/2 opacity-[0.03] rotate-90 pointer-events-none">
        <span className="text-[25rem] font-black select-none">KINGDOM</span>
      </div>
    </div>
  );
};

export default About;
