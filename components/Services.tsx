
import React from 'react';
import { Users, Flame, Sun, Globe } from 'lucide-react';

const Services: React.FC = () => {
  const values = [
    {
      title: "연합 (Unity)",
      subtitle: "영적인 네트워킹",
      desc: "그리스도 안에서 서로 연합하여 영적 네트워킹을 이루고, 함께 더 큰 하나님 나라의 역사를 만들어 갑니다.",
      icon: <Users className="text-[#967156]" size={40} />,
      bgColor: "bg-stone-50"
    },
    {
      title: "헌신 (Dedication)",
      subtitle: "부르심과 소명",
      desc: "하나님의 부르심 앞에 머뭇거리지 않습니다. 각자에게 주어진 소명을 깨닫고 자발적인 순종으로 사역을 섬깁니다.",
      icon: <Flame className="text-orange-600" size={40} />,
      bgColor: "bg-orange-50"
    },
    {
      title: "예배 (Worship)",
      subtitle: "하나님의 성품 회복",
      desc: "사역보다 중요한 것은 예배자의 마음입니다. 우리는 잃어버린 하나님의 성품을 회복하며 하나님을 온전히 예배합니다.",
      icon: <Sun className="text-yellow-600" size={40} />,
      bgColor: "bg-yellow-50"
    },
    {
      title: "하나님 나라 (Kingdom)",
      subtitle: "지상명령 성취",
      desc: "우리의 시선은 땅끝을 향합니다. 예수님의 지상명령을 최우선 가치로 삼아 하나님 나라가 임하게 전력합니다.",
      icon: <Globe className="text-teal-700" size={40} />,
      bgColor: "bg-teal-50"
    }
  ];

  return (
    <div className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-[#1a3c34] mb-6">핵심 가치 (Core Values)</h2>
          <div className="w-20 h-2 bg-[#967156] mx-auto rounded-full mb-8"></div>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            킹덤 브릿지 미션은 그리스도의 성품으로 회복되어<br />
            온 땅에 복음의 가교를 놓는 영적 연합 공동체입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, idx) => (
            <div key={idx} className="group p-10 bg-white border border-stone-100 rounded-[50px] hover:shadow-2xl hover:shadow-[#1a3c34]/10 hover:-translate-y-2 transition-all duration-500">
              <div className={`w-20 h-20 ${v.bgColor} rounded-3xl flex items-center justify-center mb-10 transform group-hover:rotate-12 transition-transform`}>
                {v.icon}
              </div>
              <h3 className="text-2xl font-black mb-2 text-[#1a3c34]">{v.title}</h3>
              <p className="text-[#967156] font-bold text-xs uppercase tracking-widest mb-6">{v.subtitle}</p>
              <p className="text-stone-500 leading-relaxed font-medium text-sm">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
