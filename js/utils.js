// ── Hero Particles ──
(function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const COUNT = 55;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < COUNT; i++) {
    const dot = document.createElement('div');
    dot.classList.add('hero-particle');
    // 随机大小 3px~10px
    const size = 3 + Math.random() * 7;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';
    // 位置
    dot.style.left = Math.random() * 100 + '%';
    // 动画参数
    dot.style.setProperty('--dur', (5 + Math.random() * 8) + 's');
    dot.style.setProperty('--delay', (Math.random() * 6) + 's');
    dot.style.setProperty('--drift', (Math.random() - 0.5) * 160 + 'px');
    dot.style.setProperty('--drift2', (Math.random() - 0.5) * 240 + 'px');
    // 部分粒子用品牌蓝
    if (Math.random() < 0.35) dot.style.background = '#032BAB';
    frag.appendChild(dot);
  }
  container.appendChild(frag);
})();

// ── Scroll Reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => revealObserver.observe(el));

// ── 数字增长动画 ──
let countTriggered = false;
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
    } else {
      // 离开时重置，再次进入可重新播放
      countTriggered = false;
      const nums = document.querySelectorAll('.stat-num[data-target]');
      nums.forEach(el => { el.textContent = '0'; });
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) countObserver.observe(statsSection);

function animateCounters() {
  if (countTriggered) return;
  countTriggered = true;

  const nums = document.querySelectorAll('.stat-num[data-target]');
  nums.forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();
    const isYear = (target >= 2000);

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (isYear) {
        el.innerHTML = current + '<span class="stat-suffix">' + suffix + '</span>';
      } else {
        el.innerHTML = '<span class="stat-num-main">' + current + '</span><span class="stat-suffix">' + suffix + '</span>';
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.innerHTML = isYear ? (target + '<span class="stat-suffix">' + suffix + '</span>') : ('<span class="stat-num-main">' + target + '</span><span class="stat-suffix">' + suffix + '</span>');
      }
    }

    requestAnimationFrame(update);
  });
}

// ── Scroll Indicator ──
const scrollIndicator = document.getElementById('scrollIndicator');
let indicatorHidden = false;

function triggerScrollIndicator() {
  if (!scrollIndicator) return;
  scrollIndicator.classList.remove('hidden', 'animate');
  // 强制回流后重新添加 animate
  void scrollIndicator.offsetWidth;
  scrollIndicator.classList.add('animate');
  indicatorHidden = false;
}

// 页面加载后延迟触发首次动画
window.addEventListener('load', () => {
  setTimeout(triggerScrollIndicator, 800);
});