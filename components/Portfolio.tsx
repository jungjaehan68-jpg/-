
import React, { useState } from 'react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  items: PortfolioItem[];
}

const Portfolio: React.FC<PortfolioProps> = ({ items }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(items.map(i => i.category))];

  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(i => i.category === filter);

  return (
    <div className="py-32 px-6 lg:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-[#1a3c34] mb-4 tracking-tight">포트폴리오</h2>
          <p className="text-stone-500 text-lg font-medium">우리가 완성한 신뢰의 다리들을 확인해보세요.</p>
        </div>
        
        <div className="flex flex-wrap gap-3 bg-stone-100 p-2 rounded-full">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full text-xs font-black tracking-widest uppercase transition-all ${
                filter === cat 
                ? 'bg-[#967156] text-white shadow-lg shadow-orange-900/10' 
                : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {filteredItems.map(item => (
          <div key={item.id} className="group relative rounded-[40px] overflow-hidden bg-white shadow-xl shadow-stone-200/50">
            <div className="aspect-[16/10] overflow-hidden">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="p-10">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[#967156] text-[10px] font-black uppercase tracking-[0.3em]">{item.category}</span>
                <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center text-[#1a3c34] font-black hover:bg-[#1a3c34] hover:text-white transition-colors cursor-pointer">→</div>
              </div>
              <h3 className="text-2xl font-black text-[#1a3c34] mb-4">{item.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed font-medium">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
