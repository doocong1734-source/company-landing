// ============================================
// 사이트 렌더링 엔진 (수정 불필요!)
// config.js의 설정을 읽어 자동으로 페이지를 생성합니다
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const C = SITE_CONFIG;

  // CSS 변수 적용
  const root = document.documentElement;
  root.style.setProperty('--primary', C.colors.primary);
  root.style.setProperty('--primary-dark', C.colors.primaryDark);
  root.style.setProperty('--secondary', C.colors.secondary);
  root.style.setProperty('--text-dark', C.colors.textDark);
  root.style.setProperty('--text-light', C.colors.textLight);
  root.style.setProperty('--background', C.colors.background);
  root.style.setProperty('--background-alt', C.colors.backgroundAlt);

  // 페이지 타이틀
  document.title = C.companyName;

  // 네비게이션
  const navLinksHTML = C.navItems.map(item =>
    `<li><a href="${item.link}">${item.text}</a></li>`
  ).join('');

  const logoHTML = C.logoImage
    ? `<img src="images/${C.logoImage}" alt="${C.companyName}">`
    : `<span>${C.logoText}</span>`;

  document.getElementById('navbar').innerHTML = `
    <div class="nav-content">
      <a href="#home" class="nav-logo">${logoHTML} ${C.companyName}</a>
      <ul class="nav-links" id="navLinks">${navLinksHTML}</ul>
      <button class="nav-toggle" id="navToggle" aria-label="메뉴">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;

  // 모바일 메뉴 토글
  document.getElementById('navToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
  });

  // 메뉴 클릭 시 닫기
  document.querySelectorAll('#navLinks a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('active');
    });
  });

  // 히어로 섹션
  const heroEl = document.getElementById('hero');
  if (C.heroBackgroundImage) {
    heroEl.style.backgroundImage = `url('images/${C.heroBackgroundImage}')`;
    heroEl.classList.add('has-bg-image');
  }
  heroEl.innerHTML = `
    <div class="hero-content">
      <h1>${C.heroTitle}</h1>
      <p>${C.heroSubtitle}</p>
      <a href="${C.heroButtonLink}" class="hero-btn">${C.heroButtonText}</a>
    </div>
  `;

  // 서비스 섹션
  const servicesHTML = C.services.map(s => `
    <div class="service-card">
      <div class="service-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.description}</p>
    </div>
  `).join('');

  document.getElementById('services').innerHTML = `
    <div class="container">
      <div class="section-title">
        <h2>${C.servicesTitle}</h2>
        <p>${C.servicesSubtitle}</p>
      </div>
      <div class="services-grid">${servicesHTML}</div>
    </div>
  `;

  // 회사 소개 섹션
  const statsHTML = C.aboutStats.map(s => `
    <div class="stat-item">
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');

  const aboutImageHTML = C.aboutImage
    ? `<img src="images/${C.aboutImage}" alt="${C.aboutTitle}">`
    : '🏢';

  document.getElementById('about').innerHTML = `
    <div class="container">
      <div class="section-title">
        <h2>${C.aboutTitle}</h2>
      </div>
      <div class="about-content">
        <div class="about-text">
          <p>${C.aboutDescription}</p>
          <div class="about-stats">${statsHTML}</div>
        </div>
        <div class="about-image">${aboutImageHTML}</div>
      </div>
    </div>
  `;

  // 포트폴리오 섹션
  const portfolioHTML = C.portfolioItems.map((p, i) => {
    const imgHTML = p.image
      ? `<img src="images/${p.image}" alt="${p.title}">`
      : ['🛒', '📱', '🎨'][i % 3];
    return `
      <div class="portfolio-card">
        <div class="portfolio-image">${imgHTML}</div>
        <div class="portfolio-info">
          <div class="portfolio-category">${p.category}</div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('portfolio').innerHTML = `
    <div class="container">
      <div class="section-title">
        <h2>${C.portfolioTitle}</h2>
        <p>${C.portfolioSubtitle}</p>
      </div>
      <div class="portfolio-grid">${portfolioHTML}</div>
    </div>
  `;

  // 고객 후기 섹션
  const testimonialsHTML = C.testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-text">${t.text}</div>
      <div class="testimonial-author">${t.author}</div>
      <div class="testimonial-company">${t.company}</div>
    </div>
  `).join('');

  document.getElementById('testimonials').innerHTML = `
    <div class="container">
      <div class="section-title">
        <h2>${C.testimonialsTitle}</h2>
      </div>
      <div class="testimonials-grid">${testimonialsHTML}</div>
    </div>
  `;

  // 연락처 섹션
  document.getElementById('contact').innerHTML = `
    <div class="container">
      <div class="section-title">
        <h2>${C.contactTitle}</h2>
        <p>${C.contactSubtitle}</p>
      </div>
      <div class="contact-content">
        <form class="contact-form" onsubmit="handleSubmit(event)">
          <div class="form-group">
            <label>이름</label>
            <input type="text" placeholder="이름을 입력하세요" required>
          </div>
          <div class="form-group">
            <label>이메일</label>
            <input type="email" placeholder="이메일을 입력하세요" required>
          </div>
          <div class="form-group">
            <label>전화번호</label>
            <input type="tel" placeholder="전화번호를 입력하세요">
          </div>
          <div class="form-group">
            <label>문의 내용</label>
            <textarea placeholder="문의 내용을 입력하세요" required></textarea>
          </div>
          <button type="submit" class="submit-btn">문의 보내기</button>
        </form>
        <div class="contact-info-list">
          <div class="contact-info-item">
            <div class="contact-icon">📍</div>
            <div>
              <h4>주소</h4>
              <p>${C.contactInfo.address}</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">📞</div>
            <div>
              <h4>전화</h4>
              <p>${C.contactInfo.phone}</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">📧</div>
            <div>
              <h4>이메일</h4>
              <p>${C.contactInfo.email}</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">🕐</div>
            <div>
              <h4>영업시간</h4>
              <p>${C.contactInfo.businessHours}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // 푸터
  const footerLinksHTML = C.footerLinks.map(l =>
    `<a href="${l.link}" onclick="openModal('${l.link.replace('#','')}')">${l.text}</a>`
  ).join('');

  const socialHTML = Object.entries(C.socialLinks).map(([key, url]) => {
    const icons = { instagram: '📷', facebook: '👤', youtube: '🎬', blog: '📝', twitter: '🐦' };
    return `<a href="${url}" target="_blank">${icons[key] || '🔗'}</a>`;
  }).join('');

  document.getElementById('footer').innerHTML = `
    <div class="footer-content">
      <div class="footer-links">${footerLinksHTML}</div>
      <div class="social-links">${socialHTML}</div>
    </div>
    <div class="footer-copyright">${C.footerText}</div>
  `;

  // 하위 페이지 모달 생성
  const modalsHTML = C.subPages.map(page => `
    <div class="modal-overlay" id="modal-${page.id}">
      <div class="modal-content">
        <button class="modal-close" onclick="closeModal('${page.id}')">&times;</button>
        <h2>${page.title}</h2>
        <p>${page.content}</p>
      </div>
    </div>
  `).join('');

  document.getElementById('modals').innerHTML = modalsHTML;

  // 모달 바깥 클릭 시 닫기
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
});

// 모달 열기/닫기
function openModal(id) {
  const modal = document.getElementById(`modal-${id}`);
  if (modal) {
    event.preventDefault();
    modal.classList.add('active');
  }
}

function closeModal(id) {
  document.getElementById(`modal-${id}`).classList.remove('active');
}

// 문의 폼 제출
function handleSubmit(e) {
  e.preventDefault();
  alert('문의가 접수되었습니다! 빠른 시일 내에 답변 드리겠습니다.');
  e.target.reset();
}
