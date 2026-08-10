// ════════════════════════════════════════════════════════════════
// GEO收录报表 Dashboard — 独立脚本 (Rpt* 命名空间)
// ════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── 模拟数据 ──
  var RPT_DATA = {
    needOptimize: 128,
    completedWords: 47,
    collectionRate: 36.7,
    mediaAccounts: 89,
    mediaPlatforms: 12,
    totalCollected: 1560,
    collectedPlatforms: 8,
    aiQueryTasks: 342,
    aiQueryTasksDone: 215,
    platformCounts: [
      { key: 'deepseek', name: 'DeepSeek', color: '#5b8def', logo: 'deepseek.png', count: 234 },
      { key: 'doubao', name: '豆包', color: '#22c55e', logo: '豆包.png', count: 198 },
      { key: 'yuanbao', name: '元宝', color: '#FFC42C', logo: '腾讯元宝.png', count: 167 },
      { key: 'qianwen', name: '千问', color: '#ef4444', logo: '千问.png', count: 189 },
      { key: 'wenxin', name: '文心', color: '#8b5cf6', logo: '文心.png', count: 145 },
      { key: 'zhipu', name: '智谱', color: '#ec4899', logo: '智谱.png', count: 156 },
      { key: 'zhipu2', name: '智谱清言', color: '#a78bfa', logo: '智谱.png', count: 112 },
      { key: 'kimi', name: 'Kimi', color: '#06b6d4', logo: 'kimi.png', count: 221 },
      { key: 'nami', name: '纳米', color: '#f59e0b', logo: '纳米.png', count: 133 }
    ],
    trendData: [42, 48, 55, 51, 63, 72, 68, 81, 95, 88, 102, 115, 108, 128],
    keywords: ['品牌营销', '内容创作', 'AI优化', '数字广告', '短视频', '社交媒体', '电商转化', 'SEO策略']
  };

  var LOGO_BASE = '../素材/GEO二级页面/logo/';
  var hasRendered = false;

  // ── 工具函数 ──
  /** 数字增长动画 */
  function animateNumber(el, target, duration, suffix) {
    suffix = suffix || '';
    var start = 0;
    var startTime = null;
    var isPct = typeof target === 'number' && target <= 100 && suffix === '%';

    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      // easeOutExpo
      var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      var current = start + (target - start) * eased;
      if (isPct) {
        el.textContent = current.toFixed(1) + '%';
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isPct ? target.toFixed(1) + '%' : target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  /** 批量数字动画 */
  function animateAllNumbers() {
    var map = [
      { id: 'rptNeedOptimize', val: RPT_DATA.needOptimize },
      { id: 'rptCompletedWords', val: RPT_DATA.completedWords },
      { id: 'rptMediaAccounts', val: RPT_DATA.mediaAccounts },
      { id: 'rptMediaPlatforms', val: RPT_DATA.mediaPlatforms },
      { id: 'rptTotalCollected', val: RPT_DATA.totalCollected },
      { id: 'rptCollectedPlatforms', val: RPT_DATA.collectedPlatforms },
      { id: 'rptAiQueryTasks', val: RPT_DATA.aiQueryTasks }
    ];
    map.forEach(function (item) {
      var el = document.getElementById(item.val);
      if (el) animateNumber(el, item.val, 1200);
    });
  }

  /** 更新时间 */
  function updateTime() {
    var el = document.getElementById('rptUpdateTime');
    if (!el) return;
    var now = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : n; };
    el.textContent = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) +
      ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  }

  // ── 3.2 AI 平台收录网格 ──
  function renderPlatformGrid(container) {
    var grid = container.querySelector('#rptPlatformGrid');
    if (!grid || grid.children.length > 0) return;

    RPT_DATA.platformCounts.forEach(function (p) {
      var item = document.createElement('div');
      item.className = 'rpt-platform-item';
      item.innerHTML =
        '<img class="rpt-platform-logo" src="' + LOGO_BASE + p.logo + '" alt="' + p.name + '" onerror="this.style.display=\'none\'">' +
        '<span class="rpt-platform-name">' + p.name + '</span>' +
        '<span class="rpt-platform-count" id="rpt-plat-' + p.key + '">' + p.count + '</span>';
      grid.appendChild(item);
    });
  }

  // ── 3.1 收录完成率环形图 ──
  function renderDonutChart(container) {
    var svg = container.querySelector('#rptDonutSvg');
    if (!svg || svg.querySelector('.fg-ring-rendered')) return;

    var r = 76;
    var cx = 90;
    var cy = 90;
    var circumference = 2 * Math.PI * r;
    var rate = RPT_DATA.collectionRate / 100;
    var dashLen = circumference * rate;

    var fgRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fgRing.setAttribute('cx', cx);
    fgRing.setAttribute('cy', cy);
    fgRing.setAttribute('r', r);
    fgRing.classList.add('fg-ring');
    fgRing.classList.add('fg-ring-rendered');
    fgRing.setAttribute('stroke', 'url(#rptDonutGrad)');
    // Start with 0
    fgRing.setAttribute('stroke-dasharray', '0 ' + circumference);
    fgRing.setAttribute('stroke-dashoffset', '0');
    svg.appendChild(fgRing);

    // 延迟触发动画
    setTimeout(function () {
      fgRing.setAttribute('stroke-dasharray', dashLen + ' ' + circumference);
    }, 200);
  }

  // ── 3.3 收录占比柱状图 ──
  function renderBarChart(container) {
    var chart = container.querySelector('#rptBarChart');
    if (!chart || chart.children.length > 0) return;

    var maxCount = Math.max.apply(null, RPT_DATA.platformCounts.map(function (p) { return p.count; }));

    RPT_DATA.platformCounts.forEach(function (p) {
      var col = document.createElement('div');
      col.className = 'rpt-bar-col';

      var bar = document.createElement('div');
      bar.className = 'rpt-bar-col-bar';
      bar.style.background = p.color;
      bar.style.height = '4px';
      bar.title = p.name + ': ' + p.count;

      var val = document.createElement('div');
      val.className = 'rpt-bar-col-val';
      val.textContent = p.count;

      var name = document.createElement('div');
      name.className = 'rpt-bar-col-name';
      name.textContent = p.name;

      col.appendChild(val);
      col.appendChild(bar);
      col.appendChild(name);
      chart.appendChild(col);

      // 动画
      var targetH = ((p.count / maxCount) * 100).toFixed(0);
      setTimeout(function () {
        bar.style.height = targetH + '%';
      }, 150);
    });
  }

  // ── 4. 关键词关系图 (SVG) ──
  function renderKeywordGraph(container) {
    var wrap = container.querySelector('#rptKeywordGraph');
    if (!wrap || wrap.querySelector('svg')) return;

    var W = wrap.clientWidth || 440;
    var H = 300;
    var cx = W / 2;
    var cy = H / 2;
    var centerR = 36;
    var nodeR = 20;
    var orbitR = Math.min(W, H) / 2 - 50;

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);

    // 轨道环
    var orbit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    orbit.setAttribute('cx', cx);
    orbit.setAttribute('cy', cy);
    orbit.setAttribute('r', orbitR);
    orbit.classList.add('rpt-kw-orbital');
    svg.appendChild(orbit);

    // 连接线
    var keywords = RPT_DATA.keywords;
    keywords.forEach(function (kw, i) {
      var angle = (i / keywords.length) * Math.PI * 2 - Math.PI / 2;
      var nx = cx + orbitR * Math.cos(angle);
      var ny = cy + orbitR * Math.sin(angle);

      var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', nx);
      line.setAttribute('y2', ny);
      line.classList.add('rpt-kw-line');
      svg.appendChild(line);
    });

    // 外围节点
    keywords.forEach(function (kw, i) {
      var angle = (i / keywords.length) * Math.PI * 2 - Math.PI / 2;
      var nx = cx + orbitR * Math.cos(angle);
      var ny = cy + orbitR * Math.sin(angle);

      var node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      node.setAttribute('cx', nx);
      node.setAttribute('cy', ny);
      node.setAttribute('r', nodeR);
      node.classList.add('rpt-kw-node');
      node.innerHTML = '<title>' + kw + '</title>';
      svg.appendChild(node);

      var text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', nx);
      text.setAttribute('y', ny);
      text.classList.add('rpt-kw-text');
      text.textContent = kw.length > 4 ? kw.substring(0, 4) : kw;
      svg.appendChild(text);
    });

    // 中心节点
    var center = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    center.setAttribute('cx', cx);
    center.setAttribute('cy', cy);
    center.setAttribute('r', centerR);
    center.classList.add('rpt-kw-center');
    svg.appendChild(center);

    var centerText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    centerText.setAttribute('x', cx);
    centerText.setAttribute('y', cy);
    centerText.classList.add('rpt-kw-center-text');
    centerText.textContent = 'GEO';
    svg.appendChild(centerText);

    wrap.appendChild(svg);
  }

  // ── 5. 14 天趋势折线图 (Canvas) ──
  function renderTrendChart(container) {
    var canvas = container.querySelector('#rptTrendCanvas');
    if (!canvas || canvas._rendered) return;
    canvas._rendered = true;

    var dpr = window.devicePixelRatio || 1;
    var rect = canvas.parentElement.getBoundingClientRect();
    var W = rect.width;
    var H = 280;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';

    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    var data = RPT_DATA.trendData;
    var padding = { top: 30, right: 30, bottom: 40, left: 50 };
    var chartW = W - padding.left - padding.right;
    var chartH = H - padding.top - padding.bottom;

    var maxVal = Math.max.apply(null, data) * 1.1;
    var minVal = Math.min.apply(null, data) * 0.9;

    // 网格线
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var y = padding.top + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();

      // Y 轴标签
      var val = Math.round(maxVal - ((maxVal - minVal) / 4) * i);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(val, padding.left - 8, y + 4);
    }

    // X 轴标签
    ctx.textAlign = 'center';
    for (var d = 0; d < data.length; d++) {
      var x = padding.left + (chartW / (data.length - 1)) * d;
      ctx.fillText('D' + (d + 1), x, H - padding.bottom + 20);
    }

    // 数据点
    var points = [];
    data.forEach(function (val, i) {
      var px = padding.left + (chartW / (data.length - 1)) * i;
      var py = padding.top + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;
      points.push({ x: px, y: py });
    });

    // 填充区域
    ctx.beginPath();
    ctx.moveTo(points[0].x, padding.top + chartH);
    points.forEach(function (p) { ctx.lineTo(p.x, p.y); });
    ctx.lineTo(points[points.length - 1].x, padding.top + chartH);
    ctx.closePath();
    var grad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
    grad.addColorStop(0, 'rgba(3,43,171,0.30)');
    grad.addColorStop(1, 'rgba(3,43,171,0.02)');
    ctx.fillStyle = grad;
    ctx.fill();

    // 折线
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(3,43,171,0.90)';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    points.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // 数据点
    points.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(3,43,171,0.90)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(3,43,171,0.15)';
      ctx.fill();
    });

    // Tooltip
    var tip = document.createElement('div');
    tip.className = 'db-donut-tooltip';
    tip.id = 'rptTrendTip';
    container.appendChild(tip);

    canvas.addEventListener('mousemove', function (e) {
      var mx = e.offsetX;
      var my = e.offsetY;
      var closest = null;
      var minDist = Infinity;
      points.forEach(function (p) {
        var dist = Math.sqrt((mx - p.x) * (mx - p.x) + (my - p.y) * (my - p.y));
        if (dist < minDist) { minDist = dist; closest = p; }
      });
      if (closest && minDist < 30) {
        var idx = points.indexOf(closest);
        tip.innerHTML = '<div class="db-donut-tooltip-name" style="color:#5b8def">Day ' + (idx + 1) + '</div><div class="db-donut-tooltip-qoq">收录 <span class="up">' + data[idx] + ' 条</span></div>';
        tip.style.left = closest.x + 'px';
        tip.style.top = (closest.y - 40) + 'px';
        tip.classList.add('show');
      } else {
        tip.classList.remove('show');
      }
    });
    canvas.addEventListener('mouseleave', function () {
      tip.classList.remove('show');
    });
  }

  // ── 入口函数 ──
  function initReportPanel() {
    if (hasRendered) return;
    var panel = document.getElementById('panel-dashboard');
    if (!panel || !panel.classList.contains('active')) return;

    hasRendered = true;
    updateTime();
    renderPlatformGrid(panel);
    renderDonutChart(panel);
    renderBarChart(panel);
    renderKeywordGraph(panel);
    renderTrendChart(panel);

    // 延迟执行数字动画，确保 DOM 就绪
    setTimeout(animateAllNumbers, 400);

    // 每分钟更新时间
    setInterval(updateTime, 60000);
  }

  // ── 挂载到 window ──
  window.RptReport = {
    init: initReportPanel,
    data: RPT_DATA
  };

  // ── 自动检测：页面加载时如果该面板已 active 则初始化 ──
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReportPanel);
  } else {
    // DOM 已就绪，延迟确保其他脚本执行完毕
    setTimeout(initReportPanel, 100);
  }

})();
