
// ── 汉堡菜单 ──
(function() {
  var hamburger = document.getElementById('navHamburger');
  var navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.classList.toggle('nav-open');
    });
    // 移动端下拉菜单
    var dropdowns = navLinks.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(function(dd) {
      var trigger = dd.querySelector('.nav-dropdown-trigger');
      if (trigger) {
        trigger.addEventListener('click', function(e) {
          if (window.innerWidth <= 960) {
            e.preventDefault();
            dd.classList.toggle('open');
          }
        });
      }
    });
    // 点击链接关闭菜单
    navLinks.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        if (window.innerWidth <= 960) {
          hamburger.classList.remove('open');
          navLinks.classList.remove('open');
          document.body.classList.remove('nav-open');
        }
      });
    });
  }
})();

// Carousel (data-driven)
const carousels = {};
function initCarousel(carouselId, trackId, counterId, dotsId) {
  const track = document.getElementById(trackId);
  const total = track.children.length;
  carousels[carouselId] = { index: 0, trackId, counterId, dotsId, total };
  renderDots(dotsId, total, carouselId, trackId);
  updateCarouselUI(carouselId);
}

function moveCarousel(carouselId, trackId, dir) {
  const c = carousels[carouselId];
  if (!c) return;
  c.index = (c.index + dir + c.total) % c.total;
  document.getElementById(c.trackId).style.transform = `translateX(-${c.index * 100}%)`;
  updateCarouselUI(carouselId);
}

function goToSlide(carouselId, trackId, index) {
  const c = carousels[carouselId];
  if (!c) return;
  c.index = index % c.total;
  document.getElementById(c.trackId).style.transform = `translateX(-${c.index * 100}%)`;
  updateCarouselUI(carouselId);
}

function updateCarouselUI(carouselId) {
  const c = carousels[carouselId];
  if (!c) return;
  const { index, total, counterId, dotsId } = c;
  if (counterId) document.getElementById(counterId).textContent = `${index + 1} / ${total}`;
  if (dotsId) {
    document.querySelectorAll(`#${dotsId} .carousel-dot`).forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }
}

function renderDots(dotsId, total, carouselId, trackId) {
  const dots = document.getElementById(dotsId);
  if (!dots) return;
  dots.innerHTML = Array.from({length: total}, (_, i) =>
    `<button class="carousel-dot${i === 0 ? ' active' : ''}" onclick="goToSlide('${carouselId}','${trackId}',${i})"></button>`
  ).join('');
}
initCarousel('officeCarousel', 'officeTrack', 'officeCounter', 'officeDots');

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button');
  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  if (!name || !email) { showButtonFeedback(btn, '请填写姓名和邮箱'); return; }
  showButtonFeedback(btn, '已发送 ✓');
}

// Unified scroll handler
const backToTopBtn = document.getElementById('backToTop');
let scrollTicking = false;
function onMainScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY || window.pageYOffset;
    if (scrollIndicator) {
      if (y > 80 && !indicatorHidden) {
        scrollIndicator.classList.add('hidden');
        scrollIndicator.classList.remove('animate');
        indicatorHidden = true;
      } else if (y <= 10 && indicatorHidden) { triggerScrollIndicator(); }
    }
    if (backToTopBtn) { backToTopBtn.classList.toggle('visible', y > 400); }
    scrollTicking = false;
  });
}
window.addEventListener('scroll', onMainScroll, { passive: true });

// Filter pills update (shared)
function updateFilterPills(active) {
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === active);
  });
}

// Button feedback utility
function showButtonFeedback(btn, message, duration = 2000) {
  const textEl = btn.querySelector('.btn-text');
  if (!textEl) { btn.textContent = message; setTimeout(() => { btn.textContent = ''; }, duration); return; }
  const original = textEl.textContent;
  textEl.textContent = message;
  setTimeout(() => { textEl.textContent = original; }, duration);
}

// Resource tab switcher
document.querySelectorAll('#resourceTabs .resource-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#resourceTabs .resource-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.resFilter;
    document.querySelectorAll('#resourceGrid .resource-item').forEach(item => {
      item.style.display = (cat === 'all' || item.dataset.resCat === cat) ? '' : 'none';
    });
  });
});

// API code copy
function copyApiCode() {
  const code = document.getElementById('apiCode').textContent;
  const btn = document.querySelector('.api-copy-btn');
  navigator.clipboard.writeText(code).then(
    () => showButtonFeedback(btn, '已复制 ✓')
  ).catch(
    () => showButtonFeedback(btn, '复制失败')
  );
}

// Login tab switcher
document.querySelectorAll('.login-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.login-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// Stat Card 3D Tilt
document.querySelectorAll('.stat').forEach(card => {
  let raf = null;
  card.addEventListener('mousemove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) / (rect.width / 2);
      const dy = (e.clientY - centerY) / (rect.height / 2);
      card.style.transition = 'transform 0.1s ease-out';
      card.style.transform = `rotateY(${(dx * 18).toFixed(2)}deg) rotateX(${(-dy * 18).toFixed(2)}deg) scale3d(1.06, 1.06, 1.06)`;
      raf = null;
    });
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s cubic-bezier(0.22, 0.61, 0.36, 1)';
    card.style.transform = 'rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  });
});

// Nav Link 3D Tilt
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('mousemove', (e) => {
    const rect = link.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = (e.clientX - centerX) / (rect.width / 2);
    const dy = (e.clientY - centerY) / (rect.height / 2);
    link.style.transform = `rotateY(${(dx * 18).toFixed(1)}deg) rotateX(${(-dy * 18).toFixed(1)}deg)`;
  });
  link.addEventListener('mouseleave', () => {
    link.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
});

// Modal
// Legacy alias
function closeWorkModal(e) { closeModal(e); }
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';

  // 弹窗内滚动揭示动画（.em-reveal）
  const reveals = el.querySelectorAll('.em-reveal');
  if (reveals.length > 0) {
    reveals.forEach(r => r.classList.remove('em-visible'));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        reveals.forEach((r, i) => {
          setTimeout(() => { r.classList.add('em-visible'); }, i * 80);
        });
      });
    });
  }
}
function closeModal(e) {
  if (e && e.target !== e.currentTarget) return;
  const overlay = document.querySelector('.modal-overlay.open');
  if (overlay) {
    overlay.classList.remove('open'); document.body.style.overflow = '';
    // 重置弹窗内动画
    overlay.querySelectorAll('.em-reveal.em-visible').forEach(r => r.classList.remove('em-visible'));
  }
}

// Unified Escape handler
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const modal = document.querySelector('.modal-overlay.open');
    if (modal) {
      modal.classList.remove('open'); document.body.style.overflow = '';
      modal.querySelectorAll('.em-reveal.em-visible').forEach(r => r.classList.remove('em-visible'));
    }
    if (document.getElementById('lightbox').classList.contains('open')) {
      closeLightbox();
    }
  }
});

// Smooth scroll navigation fix
document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    target.classList.add('visible');
    target.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('visible'));
    requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 75;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Copyright Lightbox - single certificate
document.querySelectorAll('.footer-cert-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const src = link.dataset.cert;
    const caption = link.textContent;
    document.getElementById('copyrightCertImg').src = src;
    document.getElementById('copyrightCertImg').alt = caption;
    document.getElementById('copyrightCertCaption').textContent = caption;
    document.getElementById('copyrightLightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeCopyrightLightbox() {
  document.getElementById('copyrightLightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Init
renderAll();

// 关于我们人物动画：播放到最后一帧定格，离开视口后再回来则重新播放
const aboutVideoPerson = document.querySelector('.about-video-person');
const aboutSection = document.getElementById('about');
if (aboutVideoPerson && aboutSection) {
  aboutVideoPerson.addEventListener('ended', () => {
    aboutVideoPerson.currentTime = aboutVideoPerson.duration;
    aboutVideoPerson.pause();
  });

  let videoHasPlayed = false;
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (videoHasPlayed) {
          aboutVideoPerson.currentTime = 0;
          aboutVideoPerson.play();
        } else {
          videoHasPlayed = true;
        }
      }
    });
  }, { threshold: 0.3 });

  aboutObserver.observe(aboutSection);
}
