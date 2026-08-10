// ── Portfolio data ──
// 替换 src 为真实案例图片/视频路径
const portfolio = [
  { type: 'iframe', cat: 'video', title: '联梦跳悦 - AIGC混剪作品合集', src: 'https://player.xinpianchang.com/?aid=13611369&mid=NK0mw6RkaPbwW1na', cover: '素材/作品展示 视频/公司AI作品集封面.png' },
  { type: 'iframe', cat: 'video', title: 'PUBG&联梦跳悦-合集', src: 'https://player.xinpianchang.com/?aid=13708184&mid=XzVJwDGNWdM7D0EZ', cover: '素材/作品展示 视频/PUBG&联梦跳悦-合集.jpg' },
  { type: 'iframe', cat: 'video', title: 'bilibili&联梦跳悦-AIGC作品混剪合集', src: 'https://player.xinpianchang.com/?aid=13611363&mid=qd9g4rDb22E7v86Z', cover: '素材/作品展示 视频/bilibili&联梦跳悦-AIGC作品混剪合集.png' },
  { type: 'iframe', cat: 'video', title: '环球影城-UBR团队成员方言拜年', src: 'https://player.xinpianchang.com/?aid=13608164&mid=Mnp8wWg3zJrwK0lG', cover: '素材/作品展示 视频/环球影城.png' },
  { type: 'iframe', cat: 'video', title: '88VIP篮球少年王大赛纪录片', src: 'https://player.xinpianchang.com/?aid=13611146&mid=yM1l43Vl21pwod2V', cover: '素材/作品展示 视频/88VIP篮球少年王大赛纪录片.png' },
  { type: 'gallery', cat: 'image', title: '三国·谋定天下', cover: '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2173=V01=1200_628=NS=BS=00=20251229=x=x=AI生图片=立绘=海报站位改造1.png', gallery: [
    '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2173=V01=1200_628=NS=BS=00=20251229=x=x=AI生图片=立绘=海报站位改造1.png',
    '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2175=V01=2000628=NS=BS=00=20251229=x=x=AI生成=AI图片=多职业=最后的六职改造1.png',
    '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2177=V01=1200_628=NS=BS=00=20251229=x=x=AI生成=AI图片=立绘=请预约改造1.png',
    '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2178=V01=1200-628=NS=BS=00=20251229=x=x=AI生成=AI图片=卡牌=KOF卡牌改造1.jpg',
    '素材/作品展示 平面/三国谋定天下/TC=PRE=UA=P=2179=V01=1200x628=NS=BS=00=20251229=x=x=AI生成=AI图片=立绘=大透视预约改造.jpg'
  ]},
  { type: 'gallery', cat: 'image', title: 'CapCut', cover: '素材/作品展示 平面/CapCut/1方.png', gallery: [
    '素材/作品展示 平面/CapCut/1方.png',
    '素材/作品展示 平面/CapCut/2方.png',
    '素材/作品展示 平面/CapCut/3方.png',
    '素材/作品展示 平面/CapCut/09-4_5.png'
  ]},
  { type: 'gallery', cat: 'image', title: 'TikTok', cover: '素材/作品展示 平面/TikTok/1.1-1910_1000.png', gallery: [
    '素材/作品展示 平面/TikTok/1.1-1910_1000.png',
    '素材/作品展示 平面/TikTok/1.2-1910_1000.png',
    '素材/作品展示 平面/TikTok/2.1.png',
    '素材/作品展示 平面/TikTok/2.2.jpg',
    '素材/作品展示 平面/TikTok/2.3.jpg',
    '素材/作品展示 平面/TikTok/2.4.png',
    '素材/作品展示 平面/TikTok/2.5.png',
    '素材/作品展示 平面/TikTok/2.png',
    '素材/作品展示 平面/TikTok/ED sheeran.png',
    '素材/作品展示 平面/TikTok/ILLIT UG-英.png',
    '素材/作品展示 平面/TikTok/ILLIT UG-韩.png',
    '素材/作品展示 平面/TikTok/TWS.jpg'
  ]},
  { type: 'gallery', cat: 'image', title: 'CiCi', cover: '素材/作品展示 平面/CiCi/多功能2横.png', gallery: [
    '素材/作品展示 平面/CiCi/多功能2横.png',
    '素材/作品展示 平面/CiCi/情感1横.jpg'
  ]},
  { type: 'gallery', cat: 'image', title: '周杰伦&抖音', cover: '素材/作品展示 平面/周杰伦&抖音/1.png', gallery: [
    '素材/作品展示 平面/周杰伦&抖音/1.png',
    '素材/作品展示 平面/周杰伦&抖音/2.png',
    '素材/作品展示 平面/周杰伦&抖音/3.png',
    '素材/作品展示 平面/周杰伦&抖音/4.png',
    '素材/作品展示 平面/周杰伦&抖音/5.png',
    '素材/作品展示 平面/周杰伦&抖音/6.png',
    '素材/作品展示 平面/周杰伦&抖音/7.png',
    '素材/作品展示 平面/周杰伦&抖音/8.png'
  ]},
  { type: 'gallery', cat: 'image', title: '环球', cover: '素材/作品展示 平面/环球/2025环球1.jpg', gallery: [
    '素材/作品展示 平面/环球/2025环球1.jpg',
    '素材/作品展示 平面/环球/2025环球2.jpg',
    '素材/作品展示 平面/环球/2025环球3.jpg',
    '素材/作品展示 平面/环球/2025环球4.jpg',
    '素材/作品展示 平面/环球/2025环球5.jpg',
    '素材/作品展示 平面/环球/2025环球6.jpg',
    '素材/作品展示 平面/环球/2025环球7.jpg',
    '素材/作品展示 平面/环球/2025环球8.jpg',
    '素材/作品展示 平面/环球/2025环球9.jpg',
    '素材/作品展示 平面/环球/2025环球10.jpg',
    '素材/作品展示 平面/环球/2025环球11.jpg',
    '素材/作品展示 平面/环球/2025环球12.jpg',
    '素材/作品展示 平面/环球/2025环球13.jpg',
    '素材/作品展示 平面/环球/2025环球15.jpg',
    '素材/作品展示 平面/环球/2025环球17.jpg',
    '素材/作品展示 平面/环球/2025环球19.jpg',
    '素材/作品展示 平面/环球/2025环球20.jpg',
    '素材/作品展示 平面/环球/2025环球22.jpg'
  ]},
  { type: 'gallery', cat: 'image', title: '小红书', cover: '素材/作品展示 平面/小红书/1.jpg', gallery: [
    '素材/作品展示 平面/小红书/1.jpg',
    '素材/作品展示 平面/小红书/2.jpg',
    '素材/作品展示 平面/小红书/3.jpg',
    '素材/作品展示 平面/小红书/4.jpg',
    '素材/作品展示 平面/小红书/5.jpg',
    '素材/作品展示 平面/小红书/6.jpg',
    '素材/作品展示 平面/小红书/7.jpg',
    '素材/作品展示 平面/小红书/8.jpg'
  ]},
];

let activeFilter = 'all';

function renderAll(filter = 'all') {
  renderMasonry(filter);
  renderImageGallery(filter);
  activeFilter = filter;
}

function renderImageGallery(filter = 'all') {
  const container = document.getElementById('imageGalleryTrack');
  const wrap = document.getElementById('imageGalleryWrap');
  const items = portfolio.filter(p => p.type === 'gallery');

  if (filter === 'video') { container.innerHTML = ''; wrap.style.display = 'none'; return; }
  if (items.length === 0) { container.innerHTML = ''; wrap.style.display = 'none'; return; }

  wrap.style.display = 'block';

  // 启动无限滚动动画
  container.style.display = 'flex';
  container.style.gap = '12px';
  container.style.width = 'max-content';
  container.style.animation = 'worksMarquee 60s linear infinite reverse';
  container.style.animationPlayState = 'running';

  container.onmouseenter = () => { container.style.animationPlayState = 'paused'; };
  container.onmouseleave = () => { container.style.animationPlayState = 'running'; };

  // 复制一份用于无缝循环
  const doubled = [...items, ...items];

  container.innerHTML = doubled.map((item, gi) => {
    const firstImg = item.gallery && item.gallery[0] ? item.gallery[0] : '';
    const total = item.gallery ? item.gallery.length : 0;
    const realIndex = gi % items.length;
    return `
      <div class="masonry-item" style="width:300px" onclick="event.stopPropagation();openGalleryLightbox(${realIndex})">
        ${firstImg ? `<img src="${firstImg}" alt="${item.title}" loading="lazy" style="width:300px;height:200px">` : `<div class="masonry-placeholder" style="width:300px;height:200px">${item.title}</div>`}
        <div class="overlay"><span>${item.title}<br><small>${total} 张作品</small></span></div>
      </div>
    `;
  }).join('');

  // Update filter pills
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

function openGalleryLightbox(gi) {
  const items = portfolio.filter(p => p.type === 'gallery');
  const item = items[gi];
  if (!item || !item.gallery) return;
  const lb = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');

  content.innerHTML = `
    <div class="gallery-lightbox-inner" data-current="0" data-images="${item.gallery.join(',')}">
      <div class="gallery-lightbox-stage">
        <button class="gallery-nav gallery-prev" onclick="event.stopPropagation();galleryNav(-1)" title="上一张">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M17 6L9 14l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="gallery-lightbox-main">
          <img src="${item.gallery[0]}" alt="" id="galleryMainImg">
        </div>
        <button class="gallery-nav gallery-next" onclick="event.stopPropagation();galleryNav(1)" title="下一张">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M11 6l8 8-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="gallery-lightbox-thumbs" id="galleryThumbs">
        ${item.gallery.map((src, i) => `
          <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="event.stopPropagation();galleryJump(${i})">
            <img src="${src}" alt="">
          </div>
        `).join('')}
      </div>
      <div class="gallery-lightbox-title">${item.title} <span id="galleryCounter">1 / ${item.gallery.length}</span></div>
    </div>
  `;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function galleryNav(dir) {
  const inner = document.querySelector('.gallery-lightbox-inner');
  if (!inner) return;
  const images = inner.dataset.images.split(',');
  let cur = parseInt(inner.dataset.current);
  cur = (cur + dir + images.length) % images.length;
  inner.dataset.current = cur;
  document.getElementById('galleryMainImg').src = images[cur];
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.classList.toggle('active', i === cur));
  const counter = document.getElementById('galleryCounter');
  if (counter) counter.textContent = `${cur + 1} / ${images.length}`;
}

function galleryJump(idx) {
  const inner = document.querySelector('.gallery-lightbox-inner');
  if (!inner) return;
  const images = inner.dataset.images.split(',');
  inner.dataset.current = idx;
  document.getElementById('galleryMainImg').src = images[idx];
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  const counter = document.getElementById('galleryCounter');
  if (counter) counter.textContent = `${idx + 1} / ${images.length}`;
}

// Keyboard nav for gallery
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open') && document.querySelector('.gallery-lightbox-inner')) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); galleryNav(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); galleryNav(1); }
  }
});

// ── renderMasonry (视频区) ──
function renderMasonry(filter = 'all') {
  const container = document.getElementById('masonryTrack');
  const wrap = document.getElementById('masonryWrap');
  const items = portfolio.filter(p => p.cat === 'video');

  if (filter === 'image') { wrap.style.display = 'none'; return; }
  wrap.style.display = 'block';

  const doubled = [...items, ...items];
  container.innerHTML = doubled.map((item, i) => {
    const imgSrc = item.cover || '';
    return `<div class="masonry-item" onclick="event.stopPropagation();openLightbox(${i % items.length})"><img src="${imgSrc}" alt="${item.title}" loading="lazy"><div class="play-badge">▶</div><div class="overlay"><span>${item.title}</span></div></div>`;
  }).join('');
  updateFilterPills(filter);
}

// Filter pills
document.querySelectorAll('.filter-pill').forEach(btn => {
  btn.addEventListener('click', () => renderAll(btn.dataset.filter));
});

// Lightbox
function openLightbox(idx) {
  const items = portfolio.filter(p => p.cat === 'video');
  const item = items[idx];
  if (!item || !item.src) return;
  const lb = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');
  content.innerHTML = `<iframe src="${item.src}" allowfullscreen allow="fullscreen" style="width:1100px;height:85vh;border-radius:12px;border:none;box-shadow:0 40px 80px rgba(0,0,0,0.6);" loading="lazy"></iframe>`;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  document.body.style.overflow = '';
  const content = document.getElementById('lightboxContent');
  content.innerHTML = '';
}