// ============================================
// 🔧 사이트 설정 파일 - 이 파일만 수정하면 됩니다!
// ============================================
// 아래 내용을 원하는 대로 바꿔주세요.
// 따옴표(' ') 안의 내용만 수정하면 됩니다.

const SITE_CONFIG = {

  // ─── 회사 기본 정보 ───
  companyName: '우리 회사',
  companyNameEn: 'Our Company',
  logoText: '🏢',  // 로고 이미지 없으면 이모지나 텍스트 사용
  logoImage: '',     // 로고 이미지 파일명 (예: 'logo.png'), 없으면 빈칸

  // ─── 메인 배너 (히어로 섹션) ───
  heroTitle: '최고의 솔루션을\n제공합니다',
  heroSubtitle: '고객의 성공이 우리의 목표입니다. 10년의 경험으로 최상의 서비스를 약속드립니다.',
  heroButtonText: '문의하기',
  heroButtonLink: '#contact',
  heroBackgroundImage: '',  // 배경 이미지 파일명 (예: 'hero-bg.jpg'), 없으면 그라데이션 사용

  // ─── 색상 설정 ───
  colors: {
    primary: '#2563eb',      // 메인 색상 (버튼, 강조)
    primaryDark: '#1d4ed8',  // 메인 색상 (어두운 버전)
    secondary: '#f59e0b',    // 보조 색상
    textDark: '#1f2937',     // 진한 글자색
    textLight: '#6b7280',    // 연한 글자색
    background: '#ffffff',   // 배경색
    backgroundAlt: '#f9fafb', // 대체 배경색 (섹션 구분용)
  },

  // ─── 네비게이션 메뉴 ───
  navItems: [
    { text: '홈', link: '#home' },
    { text: '서비스', link: '#services' },
    { text: '소개', link: '#about' },
    { text: '포트폴리오', link: '#portfolio' },
    { text: '문의', link: '#contact' },
  ],

  // ─── 서비스 섹션 ───
  servicesTitle: '우리의 서비스',
  servicesSubtitle: '다양한 분야에서 전문적인 서비스를 제공합니다',
  services: [
    {
      icon: '💻',
      title: '웹 개발',
      description: '최신 기술을 활용한 반응형 웹사이트를 제작합니다.',
    },
    {
      icon: '📱',
      title: '앱 개발',
      description: 'iOS/Android 네이티브 및 하이브리드 앱을 개발합니다.',
    },
    {
      icon: '🎨',
      title: '디자인',
      description: 'UI/UX 디자인부터 브랜딩까지 토탈 디자인 서비스.',
    },
    {
      icon: '📊',
      title: '컨설팅',
      description: 'IT 전략 수립과 디지털 전환을 지원합니다.',
    },
  ],

  // ─── 회사 소개 섹션 ───
  aboutTitle: '회사 소개',
  aboutDescription: '우리 회사는 2015년 설립 이래 고객 중심의 서비스를 제공해왔습니다. 전문 인력과 축적된 노하우를 바탕으로 최상의 결과물을 만들어냅니다.',
  aboutImage: '',  // 회사 소개 이미지 파일명, 없으면 기본 이미지 사용
  aboutStats: [
    { number: '10+', label: '년 경력' },
    { number: '500+', label: '완료 프로젝트' },
    { number: '200+', label: '고객사' },
    { number: '50+', label: '전문 인력' },
  ],

  // ─── 포트폴리오 섹션 ───
  portfolioTitle: '포트폴리오',
  portfolioSubtitle: '최근 완료한 프로젝트를 소개합니다',
  portfolioItems: [
    {
      title: '쇼핑몰 리뉴얼',
      category: '웹 개발',
      image: '',  // 포트폴리오 이미지, 없으면 플레이스홀더 사용
      description: '대형 온라인 쇼핑몰의 전면 리뉴얼 프로젝트',
    },
    {
      title: '모바일 뱅킹 앱',
      category: '앱 개발',
      image: '',
      description: '간편하고 안전한 모바일 뱅킹 애플리케이션',
    },
    {
      title: '브랜드 리브랜딩',
      category: '디자인',
      image: '',
      description: '식품 브랜드의 전체 아이덴티티 리뉴얼',
    },
  ],

  // ─── 고객 후기 섹션 ───
  testimonialsTitle: '고객 후기',
  testimonials: [
    {
      text: '기대 이상의 결과물을 받았습니다. 소통도 원활하고 일정도 정확하게 지켜주셨어요.',
      author: '김영희',
      company: 'ABC 주식회사 대표',
    },
    {
      text: '전문적이고 체계적인 프로세스 덕분에 안심하고 프로젝트를 맡길 수 있었습니다.',
      author: '박철수',
      company: 'XYZ 스타트업 CTO',
    },
    {
      text: '디자인 퀄리티가 정말 뛰어납니다. 재계약을 바로 진행했습니다.',
      author: '이미영',
      company: '123 커머스 마케팅팀장',
    },
  ],

  // ─── 연락처 섹션 ───
  contactTitle: '문의하기',
  contactSubtitle: '프로젝트에 대해 상담해보세요',
  contactInfo: {
    address: '서울특별시 강남구 테헤란로 123, 4층',
    phone: '02-1234-5678',
    email: 'info@ourcompany.com',
    businessHours: '평일 09:00 - 18:00',
  },

  // ─── 소셜 미디어 ───
  socialLinks: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
    blog: 'https://blog.naver.com/',
  },

  // ─── 푸터 ───
  footerText: '© 2026 우리 회사. All rights reserved.',
  footerLinks: [
    { text: '개인정보처리방침', link: '#privacy' },
    { text: '이용약관', link: '#terms' },
  ],

  // ─── 하위 페이지 (추가 페이지) ───
  // 필요한 만큼 추가/삭제할 수 있습니다
  subPages: [
    {
      id: 'privacy',
      title: '개인정보처리방침',
      content: '여기에 개인정보처리방침 내용을 입력하세요...',
    },
    {
      id: 'terms',
      title: '이용약관',
      content: '여기에 이용약관 내용을 입력하세요...',
    },
  ],
};
