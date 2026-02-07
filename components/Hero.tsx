
import React from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle }) => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-stone-50 pt-24">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#967156]/5 to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#1a3c34] opacity-5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-[#967156]/10 text-[#967156] text-xs font-black uppercase tracking-widest border border-[#967156]/20">
              <Heart size={14} className="fill-[#967156]" />
              Kingdom Bridge Mission
            </div>
            
            <h1 className="text-4xl md:text-7xl font-black text-[#1a3c34] leading-[1.1] mb-8 whitespace-pre-line tracking-tight drop-shadow-sm">
              {title}
            </h1>
            
            <p className="text-lg md:text-xl text-stone-600 mb-10 whitespace-pre-line max-w-lg leading-relaxed font-medium">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#sponsorship" 
                className="px-10 py-5 bg-[#967156] text-white font-black rounded-full hover:bg-[#7a5c46] transition-all shadow-xl shadow-orange-900/20 flex items-center justify-center group"
              >
                브릿지 메이커 되기
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
              </a>
              <a 
                href="#portfolio" 
                className="px-10 py-5 bg-white border-2 border-stone-200 text-stone-800 font-black rounded-full hover:border-[#1a3c34] hover:text-[#1a3c34] transition-all flex items-center justify-center"
              >
                사역 현장 리포트
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative animate-in zoom-in duration-1000">
            {/* The "Front Door" Visual representation based on the Logo */}
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center group">
              <div className="absolute inset-0 border-[20px] border-stone-100 rounded-[80px] transform rotate-3 transition-transform group-hover:rotate-0 duration-1000"></div>
              
              <div className="w-[85%] h-[85%] bg-white rounded-[60px] shadow-2xl overflow-hidden flex flex-col items-center justify-center p-12 border border-stone-100 relative group">
                <div className="absolute inset-0 bg-stone-50 opacity-0 group-hover:opacity-40 transition-opacity"></div>
                <div className="w-full h-full flex flex-col items-center justify-center z-10">
                   <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#967156] mb-8 drop-shadow-xl transform group-hover:scale-110 transition-transform duration-700">
                    <path 
                      d="M15 85 V35 L50 15 L85 35 V85 M50 15 V85 M32 85 V45 M68 85 V45 M32 85 H68" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="6" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                    <path d="M50 15 L50 10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                  <div className="text-center">
                    <div className="text-2xl font-black text-[#1a3c34] tracking-tight leading-none mb-1">KINGDOM BRIDGE</div>
                    <div className="text-[12px] font-bold text-[#967156] tracking-[0.4em]">MISSION</div>
                  </div>
                </div>
              </div>

              {/* Floaties */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-white rounded-2xl shadow-lg p-4 flex items-center justify-center animate-bounce duration-[3000ms]">
                <div className="w-12 h-1 bg-[#1a3c34] rounded-full"></div>
              </div>
              <div className="absolute -bottom-10 -right-6 w-36 h-36 bg-[#1a3c34] rounded-full shadow-lg flex items-center justify-center text-white font-black text-sm p-6 text-center transform -rotate-12">
                Holy Bridge for the Nations
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
