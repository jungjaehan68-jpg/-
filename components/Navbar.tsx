
import React, { useState, useEffect } from 'react';
import { Menu, X, Settings } from 'lucide-react';

interface NavbarProps {
  onAdminClick: () => void;
  siteName: string;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminClick, siteName }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '홈', href: '#home' },
    { name: '서비스', href: '#services' },
    { name: '포트폴리오', href: '#portfolio' },
    { name: '소개', href: '#about' },
    { name: '블로그', href: '#blog' },
    { name: '문의하기', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-lg border-b border-stone-100 py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            {/* Logo representation based on user's image */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#967156] opacity-10 rounded-lg transform rotate-12 group-hover:rotate-0 transition-transform"></div>
              <svg viewBox="0 0 100 100" className="w-8 h-8 text-[#967156]">
                <path d="M20 80 V40 L50 20 L80 40 V80 M50 20 V80 M35 80 V50 M65 80 V50" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className={`font-black text-lg tracking-tight leading-none ${isScrolled ? 'text-[#1a3c34]' : 'text-stone-900'}`}>
                KINGDOM BRIDGE
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] mt-0.5 ${isScrolled ? 'text-[#967156]' : 'text-[#967156]/80'}`}>
                MISSION
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold hover:text-[#967156] transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-700'}`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onAdminClick}
              className={`p-2 rounded-full hover:bg-stone-100 transition-colors ${isScrolled ? 'text-stone-400' : 'text-stone-500'}`}
            >
              <Settings size={18} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-900"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-white z-50 flex flex-col p-8 animate-in fade-in zoom-in duration-300">
          <div className="flex justify-end mb-12">
            <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
          </div>
          <div className="space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-3xl font-black text-stone-900 border-b-4 border-stone-50 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
