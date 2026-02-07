
import { PortfolioItem, BlogPost, SiteConfig, CoreValue } from './types';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  siteName: "KINGDOM BRIDGE MISSION",
  heroTitle: "그리스도와 열방을 잇는\n거룩한 다리가 됩니다",
  heroSubtitle: "그리스도의 몸 된 지체들이 연합하여 하나님 나라를 전하며,\n영적인 돌봄이 필요한 곳을 잇는 '거룩한 다리'가 킹덤 브릿지 미션의 사명입니다.",
  aboutText: "킹덤 브릿지 미션은 그리스도의 몸 된 지체들이 연합하여 성전을 이루는 믿음의 공동체입니다. 우리는 그리스도가 필요한 나라와 도시, 교회와 이웃에게 하나님 나라를 전하며 마침내 모든 열방과 백성이 하나님을 예배하게 하는 일에 전력합니다.",
  contactEmail: "kbm@kbmission.com",
  contactPhone: "010-8524-9200",
  accentColor: "#967156",
  bankAccount: "NH농협은행 301-0368-9129-01 (예금주: 킹덤브릿지미션)"
};

export const CORE_VALUES: CoreValue[] = [
  {
    id: '1',
    title: '연합 (Unity)',
    subtitle: '영적인 네트워킹',
    description: '그리스도 안에서 서로 연합하여 영적 네트워킹을 이루고, 함께 더 큰 하나님 나라의 역사를 만들어 갑니다.',
    icon: 'Users'
  },
  {
    id: '2',
    title: '헌신 (Dedication)',
    subtitle: '부르심과 소명',
    description: '하나님의 부르심 앞에 머뭇거리지 않습니다. 자발적인 순종과 헌신으로 사역의 현장을 섬깁니다.',
    icon: 'Flame'
  },
  {
    id: '3',
    title: '예배 (Worship)',
    subtitle: '하나님의 성품 회복',
    description: '사역보다 중요한 것은 예배자의 마음입니다. 삶의 모든 자리에서 하나님을 온전히 예배합니다.',
    icon: 'Sun'
  },
  {
    id: '4',
    title: '하나님 나라 (Kingdom)',
    subtitle: '지상명령 성취',
    description: '예수님의 지상명령을 최우선 가치로 삼아, 이 땅에 하나님 나라가 임하게 하는 일에 전력합니다.',
    icon: 'Globe'
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: '선교지 리포팅 & 미디어',
    category: 'Ministry 01',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    description: '보이지 않는 선교 현장을 보이게 만듭니다. 현장 탐방 및 선교사 인터뷰 제작.'
  },
  {
    id: '2',
    title: '선교사 멤버 케어',
    category: 'Ministry 02',
    imageUrl: 'https://images.unsplash.com/photo-1541976590-71394168159b?auto=format&fit=crop&q=80&w=800',
    description: '선교사가 살아야 선교지가 살아납니다. 재충전 지원 및 목적형 후원 프로젝트.'
  },
  {
    id: '3',
    title: '글로벌 신학 교육',
    category: 'Ministry 03',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    description: '현지 지도자를 세워 자립을 돕습니다. 현지 신학교 운영 및 온라인 신학 강좌.'
  },
  {
    id: '4',
    title: '영적 발전소',
    category: 'Ministry 04',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    description: '수요 삶의 기도 온라인 기도회 및 영적 중보 네트워킹.'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: '필리핀 세부 MSDC 장학사역 리포트',
    date: '2024.03.20',
    excerpt: '필리핀을 변화시킬 영적 리더들이 자라나고 있습니다.',
    content: '상세 내용...',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: '바콜로드 선교센터 건축 현황',
    date: '2024.03.15',
    excerpt: '영혼 구원의 방주가 될 선교센터가 세워지고 있습니다.',
    content: '상세 내용...',
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800'
  }
];
