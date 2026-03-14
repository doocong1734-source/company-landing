========================================
  회사 랜딩페이지 - 사용 가이드
========================================

[폴더 구조]
company-landing/
├── index.html      ← 메인 페이지 (수정 불필요)
├── README.txt      ← 이 파일 (사용 가이드)
├── css/
│   └── style.css   ← 디자인 스타일 (수정 불필요)
├── js/
│   ├── config.js   ← ⭐ 설정 파일 (이것만 수정!)
│   └── app.js      ← 렌더링 엔진 (수정 불필요)
├── images/         ← 이미지 파일 넣는 곳
│   └── (로고, 배경 등 이미지를 여기에 넣으세요)
└── pages/          ← 추가 페이지용 (필요시 사용)

========================================

[수정 방법]

1. js/config.js 파일을 텍스트 편집기(메모장 등)로 엽니다.
2. 따옴표(' ') 안의 내용만 수정합니다.
3. 저장 후 index.html을 브라우저로 열면 바로 확인됩니다.

[수정 예시]

회사명 바꾸기:
  companyName: '우리 회사'  →  companyName: 'ABC 주식회사'

전화번호 바꾸기:
  phone: '02-1234-5678'  →  phone: '02-9999-8888'

색상 바꾸기:
  primary: '#2563eb'  →  primary: '#ff6600'

로고 이미지 넣기:
  1. images/ 폴더에 로고 파일을 넣습니다 (예: logo.png)
  2. config.js에서 logoImage: ''  →  logoImage: 'logo.png'

배경 이미지 넣기:
  1. images/ 폴더에 배경 이미지를 넣습니다 (예: hero-bg.jpg)
  2. config.js에서 heroBackgroundImage: ''  →  heroBackgroundImage: 'hero-bg.jpg'

서비스 항목 추가:
  services 배열에 새 항목을 추가합니다:
  {
    icon: '🚀',
    title: '새 서비스',
    description: '설명을 입력하세요.',
  },

========================================

[하위 페이지 추가]

config.js의 subPages 배열에 추가:
{
  id: 'new-page',
  title: '새 페이지 제목',
  content: '페이지 내용...',
},

footerLinks에도 추가:
{ text: '새 페이지', link: '#new-page' },

========================================

[보는 방법]

index.html 파일을 더블클릭하면 브라우저에서 바로 확인됩니다.
(인터넷 연결 필요 - 폰트 로딩용)
