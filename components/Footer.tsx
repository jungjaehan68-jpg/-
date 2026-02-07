
import React from 'react';

interface FooterProps {
  siteName: string;
}

const Footer: React.FC<FooterProps> = ({ siteName }) => {
  return (
    <footer className="bg-stone-950 text-stone-500 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <svg viewBox="0 0 100 100" className="w-8 h-8 text-[#967156]">
                <path d="M20 80 V40 L50 20 L80 40 V80 M50 20 V80 M35 80 V50 M65 80 V50" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight leading-none text-white">KINGDOM BRIDGE</span>
                <span className="text-[10px] font-bold tracking-[0.2em] mt-0.5 text-[#967156]">MISSION</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-8 max-w-xs">
              그리스도의 몸 된 지체들이 연합하여 영적 네트워킹을 이루고, 열방을 향해 나아가는 거룩한 다리입니다.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#967156] hover:text-white transition-all cursor-pointer">YT</div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#967156] hover:text-white transition-all cursor-pointer">IG</div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#967156] hover:text-white transition-all cursor-pointer">FB</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Contact Info</h4>
            <div className="space-y-4 text-sm">
              <p>📍 서울특별시 관악구 (신년 정기모임 장소 안내 참조)</p>
              <p>📞 010-8524-9200</p>
              <p>✉️ kbm@kbmission.com</p>
              <p>💳 NH농협 301-0368-9129-01</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">사명 선언문</a></li>
              <li><a href="#ministry" className="hover:text-white transition-colors">주요 사역</a></li>
              <li><a href="#sponsorship" className="hover:text-white transition-colors">후원 안내</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">KBM 미디어</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 Kingdom Bridge Mission. All rights reserved.</p>
          <div className="flex gap-8 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
