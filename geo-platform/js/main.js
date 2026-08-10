// ═══ 面板名称映射 ═══
var panelNames = {
  'dashboard': '🏠 工作台',
  'create-task': '📋 创建优化任务',
  'geo-list': '📊 GEO优化结果',
  'enterprise-kb': '🏢 企业知识库',
  'product-kb': '📦 产品知识库',
  'my-sites': '🌐 我的站点',
  'new-site': '新建站点',
  'ai-write': 'AI写文章',
  'viral-rewrite': '🔥 爆文仿写',
  'all-articles': '📄 所有文章',
  'cmd-list': '📋 指令列表',
  'article-cats': '📂 文章分类',
  'avatar-lib': '👤 形象库',
  'voice-lib': '🔊 声音库',
  'dh-videos': '🎬 数字人成片',
  'copy-lib': '📝 文案库',
  'output-lib': '📦 成品库',
  'image-lib': '🖼️ AI图库',
  'material-lib': '📁 素材库',
  'output-lib-video': '📦 成品库',
  'copy-lib-video': '📝 文案库',
  'one-click-video': '⚡ 一键成片',
  'social-publish': '📱 自媒体发布',
  'map-mark': '📍 地图标记',
  'create-publish': '➕ 创建发布任务',
  'publish-log': '📋 发布记录',
  'official-media': '📰 官媒发布',
  'submission-log': '📋 投稿记录',
  'kol-publish': '🤝 合作大V发布',
  'submission-log-kol': '📋 投稿记录',
  'b2b-sites': '🏢 B2B行业网站',
  'b2b-schedule': '⏱️ B2B定时发布',
  'contact-mgr': '📇 联系方式管理',
  'publish-log-b2b': '📋 发布记录',
  'dh-publish': '🧑 数字人发布',
  'short-video-publish': '🎬 短视频发布',
  'geo-report': '📈 GEO收录报表',
  'ai-collection-query': '🔍 AI收录查询',
  'query-log': '📋 查询记录',
  'query-report': '📊 查询报表',
  'cost-log': '💰 消耗记录',
  'ai-points': '🤖 AI点数消耗',
  'keyword-index': '🔑 关键词指数',
  'ai-keyword-expand': '🔍 AI关键词拓展',
  'ai-full-diagnosis': '🔬 AI全景诊断',
  'seo-diagnosis': '📋 SEO全维度诊断',
  'profile': '👤 个人信息',
  'menu-mgr': '📋 菜单管理',
  'pc-helper': '💻 PC助手下载',
  'keyword-index': '🔑 关键词指数',
  'ai-keyword-expand': '🔍 AI关键词拓展',
  'ai-full-diagnosis': '🔬 AI全景诊断',
  'seo-diagnosis': '📋 SEO全维度诊断'
};

// ═══ 侧边栏导航 — 面板切换 ═══
var currentPanel = 'panel-dashboard';
var tabBar = document.querySelector('.top-bar-row2');
var tabTrack = document.getElementById('tabTrack');

function ensureTab(panelId, panelKey) {
  // 检查是否已有该面板的 tab
  var existingTab = tabBar.querySelector('.tab-item[data-panel="' + panelId + '"]');
  if (existingTab) {
    // 激活该 tab
    tabBar.querySelectorAll('.tab-item').forEach(function(t) { t.classList.remove('active'); });
    existingTab.classList.add('active');
    return;
  }
  // 创建新 tab
  var label = panelNames[panelKey] || panelKey;
  var tab = document.createElement('div');
  tab.className = 'tab-item active';
  tab.setAttribute('data-panel', panelId);
  tab.innerHTML = label + '<span class="tab-close">✕</span>';
  // 取消之前的 active
  tabBar.querySelectorAll('.tab-item').forEach(function(t) { t.classList.remove('active'); });
  tabTrack.appendChild(tab);
  checkScrollArrows();
}

function switchPanel(panelId, linkEl) {
  if (panelId === currentPanel) return;

  var oldPanel = document.getElementById(currentPanel);
  if (oldPanel) oldPanel.classList.remove('active');

  var panel = document.getElementById(panelId);
  if (!panel) { console.warn('Panel not found:', panelId); return; }
  panel.classList.add('active');
  currentPanel = panelId;

  // 记住当前面板
  localStorage.setItem('geoCurrentPanel', panelId);

  // 更新侧边栏激活状态
  document.querySelectorAll('.sidebar-nav a.active').forEach(function(a) { a.classList.remove('active'); });
  document.querySelectorAll('.sub-nav a.active').forEach(function(a) { a.classList.remove('active'); });

  if (linkEl) linkEl.classList.add('active');

  // 更新顶栏标签
  var panelKey = panelId.replace('panel-', '');
  ensureTab(panelId, panelKey);

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // 触发 geo-report 旧仪表盘渲染
  if (panelId === 'panel-geo-report') {
    setTimeout(function() {
      renderPlatformTable(panel);
      renderDonut(panel);
    }, 100);
  }

  // 触发 report 面板初始化
  if (panelId === 'panel-dashboard' && typeof RptReport !== 'undefined') {
    setTimeout(function() { RptReport.init(); }, 100);
  }
}

// 绑定侧边栏导航点击事件
document.querySelectorAll('.sidebar-nav a, .sub-nav a').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    if (this.classList.contains('sub-toggle')) {
      var li = this.closest('.has-sub');
      if (li) li.classList.toggle('open');
      return;
    }
    var panelKey = this.getAttribute('data-panel');
    if (!panelKey) return;
    switchPanel('panel-' + panelKey, this);
  });
});

// 顶栏标签点击 — 切换面板
tabBar.addEventListener('click', function(e) {
  // 点击关闭按钮
  if (e.target.classList.contains('tab-close')) {
    e.stopPropagation();
    var tab = e.target.closest('.tab-item');
    if (!tab) return;
    var panelId = tab.getAttribute('data-panel');
    var wasActive = tab.classList.contains('active');
    tab.remove();
    // 如果关掉的是当前活跃标签，切到最后一个 tab 或工作台
    if (wasActive) {
      var remaining = tabBar.querySelectorAll('.tab-item');
      if (remaining.length > 0) {
        var lastTab = remaining[remaining.length - 1];
        switchPanel(lastTab.getAttribute('data-panel'),
          document.querySelector('.sidebar-nav a[data-panel="' + lastTab.getAttribute('data-panel').replace('panel-', '') + '"]'));
      } else {
        switchPanel('panel-dashboard', document.querySelector('.sidebar-nav a[data-panel="dashboard"]'));
      }
    }
    return;
  }
  // 点击 tab 本身切换面板
  var tab = e.target.closest('.tab-item');
  if (!tab) return;
  var panelId = tab.getAttribute('data-panel');
  if (panelId && panelId !== currentPanel) {
    switchPanel(panelId, document.querySelector('.sidebar-nav a[data-panel="' + panelId.replace('panel-', '') + '"]'));
  }
});

// ═══ 平台芯片选择 ═══
(function initPlatformChips() {
  const chipsContainer = document.getElementById('modalPlatformChips');
  if (!chipsContainer) return;
  chipsContainer.addEventListener('click', function(e) {
    const chip = e.target.closest('.platform-chip');
    if (!chip) return;
    chip.classList.toggle('selected');
  });
})();

// ═══ 关键词标签 ═══
(function initKeywordTags() {
  const area = document.getElementById('keywordTagsArea');
  const input = document.getElementById('keywordInput');
  if (!area || !input) return;

  const tags = [];

  function addTag(text) {
    const trimmed = text.trim();
    if (!trimmed || tags.includes(trimmed)) return;
    tags.push(trimmed);

    const tag = document.createElement('span');
    tag.className = 'keyword-tag';
    tag.innerHTML = trimmed + '<span class="tag-remove">×</span>';
    tag.querySelector('.tag-remove').addEventListener('click', function() {
      const idx = tags.indexOf(trimmed);
      if (idx > -1) tags.splice(idx, 1);
      tag.remove();
    });

    area.insertBefore(tag, input);
    input.value = '';
  }

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(input.value);
    }
    // Backspace on empty input removes last tag
    if (e.key === 'Backspace' && input.value === '' && tags.length > 0) {
      const lastTag = tags.pop();
      const tagEl = area.querySelector('.keyword-tag:last-of-type');
      if (tagEl) tagEl.remove();
    }
  });
})();

// ═══ 声音库板块切换 ═══
(function initVoiceTabs() {
  var tabs = document.getElementById('voiceTabs');
  if (!tabs) return;
  tabs.addEventListener('click', function(e) {
    var chip = e.target.closest('.geo-list-status-chip');
    if (!chip) return;
    var tabKey = chip.getAttribute('data-voice-tab');
    // 更新按钮状态
    tabs.querySelectorAll('.geo-list-status-chip').forEach(function(c) { c.classList.remove('active'); });
    chip.classList.add('active');
    // 切换面板
    document.querySelectorAll('.voice-tab-panel').forEach(function(p) { p.classList.remove('active'); });
    var panel = document.getElementById('voice-tab-' + tabKey);
    if (panel) panel.classList.add('active');
  });
})();

// ═══ 查询记录板块切换 ═══
(function initQueryLogTabs() {
  var tabs = document.getElementById('queryLogTabs');
  if (!tabs) return;
  tabs.addEventListener('click', function(e) {
    var chip = e.target.closest('.geo-list-status-chip');
    if (!chip) return;
    var tabKey = chip.getAttribute('data-ql-tab');
    tabs.querySelectorAll('.geo-list-status-chip').forEach(function(c) { c.classList.remove('active'); });
    chip.classList.add('active');
    document.querySelectorAll('.ql-tab-panel').forEach(function(p) { p.classList.remove('active'); });
    var panel = document.getElementById('ql-tab-' + tabKey);
    if (panel) panel.classList.add('active');
  });
})();

// ── voice-tab-panel 基础样式 ──
(function injectVoiceTabStyles() {
  var style = document.createElement('style');
  style.textContent = '.voice-tab-panel{display:none}.voice-tab-panel.active{display:block}' +
    '.ql-tab-panel{display:none}.ql-tab-panel.active{display:block}' +
    '#voiceTabs{background:transparent;border:none;padding:0;gap:0}' +
    '#voiceTabs .geo-list-status-chip{background:transparent;border:none;border-radius:0;border-bottom:2px solid transparent;padding:8px 20px;color:rgba(255,255,255,0.50);font-size:13px;font-weight:500}' +
    '#voiceTabs .geo-list-status-chip:hover{color:rgba(255,255,255,0.80);background:transparent}' +
    '#voiceTabs .geo-list-status-chip.active{background:transparent;color:var(--paper);border-bottom-color:var(--brand-blue)}' +
    '#queryLogTabs{background:transparent;border:none;padding:0;gap:0}' +
    '#queryLogTabs .geo-list-status-chip{background:transparent;border:none;border-radius:0;border-bottom:2px solid transparent;padding:8px 20px;color:rgba(255,255,255,0.50);font-size:13px;font-weight:500}' +
    '#queryLogTabs .geo-list-status-chip:hover{color:rgba(255,255,255,0.80);background:transparent}' +
    '#queryLogTabs .geo-list-status-chip.active{background:transparent;color:var(--paper);border-bottom-color:var(--brand-blue)}' +
    '.mm-tab-panel{display:none}.mm-tab-panel.active{display:block}' +
    '#menuMgrTabs{background:transparent;border:none;padding:0;gap:0}' +
    '#menuMgrTabs .geo-list-status-chip{background:transparent;border:none;border-radius:0;border-bottom:2px solid transparent;padding:8px 20px;color:rgba(255,255,255,0.50);font-size:13px;font-weight:500}' +
    '#menuMgrTabs .geo-list-status-chip:hover{color:rgba(255,255,255,0.80);background:transparent}' +
    '#menuMgrTabs .geo-list-status-chip.active{background:transparent;color:var(--paper);border-bottom-color:var(--brand-blue)}';

// ═══ 菜单管理板块切换 ═══
(function initMenuMgrTabs() {
  var tabs = document.getElementById('menuMgrTabs');
  if (!tabs) return;
  tabs.addEventListener('click', function(e) {
    var chip = e.target.closest('.geo-list-status-chip');
    if (!chip) return;
    var tabKey = chip.getAttribute('data-mm-tab');
    tabs.querySelectorAll('.geo-list-status-chip').forEach(function(c) { c.classList.remove('active'); });
    chip.classList.add('active');
    document.querySelectorAll('.mm-tab-panel').forEach(function(p) { p.classList.remove('active'); });
    var panel = document.getElementById('mm-tab-' + tabKey);
    if (panel) panel.classList.add('active');
  });
})();

// ═══ 数字人成片 视频比例芯片 + 视频装修 Tab 切换 ═══
(function initDressTabs() {
  // 视频比例芯片
  document.querySelectorAll('.ratio-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var group = chip.closest('div');
      group.querySelectorAll('.ratio-chip').forEach(function(c) {
        c.classList.remove('active');
        c.style.border = '1px solid rgba(255,255,255,0.10)';
        c.style.background = 'rgba(255,255,255,0.03)';
        c.style.color = 'rgba(255,255,255,0.55)';
      });
      chip.classList.add('active');
      chip.style.border = '1px solid var(--brand-blue)';
      chip.style.background = 'rgba(3,43,171,0.18)';
      chip.style.color = 'var(--paper)';
    });
  });
  // 视频装修 Tab
  document.querySelectorAll('.dress-tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      var bar = tab.closest('div');
      var key = tab.getAttribute('data-dress');
      bar.querySelectorAll('.dress-tab').forEach(function(t) {
        t.classList.remove('active');
        t.style.background = 'transparent';
        t.style.color = 'rgba(255,255,255,0.50)';
      });
      tab.classList.add('active');
      tab.style.background = 'rgba(3,43,171,0.22)';
      tab.style.color = 'var(--paper)';
      // 面板切换
      document.querySelectorAll('.dress-panel').forEach(function(p) { p.style.display = 'none'; });
      var panel = document.getElementById('dress-' + key);
      if (panel) panel.style.display = 'block';
    });
  });
})();
  document.head.appendChild(style);
})();

// ═══ URL 列表 ═══
(function initUrlList() {
  const list = document.getElementById('urlList');
  const addBtn = document.getElementById('urlAddBtn');
  if (!list || !addBtn) return;

  addBtn.addEventListener('click', function() {
    const row = document.createElement('div');
    row.className = 'url-row';
    row.innerHTML = '<input type="url" class="task-field-input" placeholder="https://example.com"><button class="url-remove-btn" title="移除">×</button>';
    row.querySelector('.url-remove-btn').addEventListener('click', () => row.remove());
    list.appendChild(row);
  });

  // 初始化第一个移除按钮
  const firstRemove = list.querySelector('.url-remove-btn');
  if (firstRemove) {
    firstRemove.addEventListener('click', function() {
      const rows = list.querySelectorAll('.url-row');
      if (rows.length > 1) firstRemove.closest('.url-row').remove();
    });
  }
})();

// ═══ 优先级选择 ═══
(function initPriority() {
  const group = document.getElementById('priorityGroup');
  if (!group) return;
  group.addEventListener('click', function(e) {
    const opt = e.target.closest('.priority-opt');
    if (!opt) return;
    group.querySelectorAll('.priority-opt').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });
})();

// ═══ 任务表单弹窗 ═══
function openTaskFormModal() {
  document.getElementById('taskFormModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeTaskFormModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('taskFormModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ═══ 自定义卡片下拉 ═══
function toggleCardSelect(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var wasOpen = el.classList.contains('open');
  // 关闭所有
  document.querySelectorAll('.card-select.open').forEach(function(s) { s.classList.remove('open'); });
  if (!wasOpen) el.classList.add('open');
}
function selectCardOption(selectId, val, optEl) {
  var select = document.getElementById(selectId);
  if (!select) return;
  // 更新显示文本
  var valEl = select.querySelector('.card-select-val');
  if (valEl) valEl.textContent = val;
  // 更新选中状态
  select.querySelectorAll('.card-select-option').forEach(function(o) { o.classList.remove('selected'); });
  if (optEl) optEl.classList.add('selected');
  // 关闭
  select.classList.remove('open');
}
// 点击外部关闭
document.addEventListener('click', function(e) {
  if (!e.target.closest('.card-select')) {
    document.querySelectorAll('.card-select.open').forEach(function(s) { s.classList.remove('open'); });
  }
});

// ═══ 复制IP ═══
function copyIP() {
  var text = "00.000.000.000";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      alert('IP已复制到剪贴板');
    });
  } else {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('IP已复制到剪贴板');
  }
}

// ═══ 状态芯片切换 ═══
(function initStatusChips() {
  var chipGroups = document.querySelectorAll('.geo-list-status-chips');
  chipGroups.forEach(function(group) {
    group.addEventListener('click', function(e) {
      var chip = e.target.closest('.geo-list-status-chip');
      if (!chip) return;
      group.querySelectorAll('.geo-list-status-chip').forEach(function(c) { c.classList.remove('active'); });
      chip.classList.add('active');
    });
  });
})();

// ═══ 提交任务按钮 ═══
(function initSubmitBtn() {
  const btn = document.getElementById('submitTaskBtn');
  if (!btn) return;
  btn.addEventListener('click', function() {
    const firstInput = document.querySelector('#taskFormModal .task-field-input');
    if (!firstInput || !firstInput.value.trim()) {
      alert('请填写优化目标');
      return;
    }
    btn.textContent = '✓ 已提交';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8h8M8 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg> 提交优化任务';
      btn.style.background = '';
      closeTaskFormModal();
      // 刷新列表（待实现）
    }, 1500);
  });
})();
// 登录弹窗
function openGeoLogin() {
  document.getElementById('geoLoginModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeGeoLogin(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('geoLoginModal').classList.remove('open');
  document.body.style.overflow = '';
}

// 登录Tab切换
document.querySelectorAll('[data-geo-tab]').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.geoTab;
    document.querySelectorAll('[data-geo-tab]').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('#geo-login-account, #geo-login-register').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// ── 仪表盘数据渲染 ──
const DASH_PLATFORMS = [
  { key:'deepseek', name:'deepseek', color:'#5b8def', logo:'deepseek.png', qoq:'+12.5%', dir:'up' },
  { key:'doubao',   name:'豆包',     color:'#22c55e', logo:'豆包.png', qoq:'+8.3%', dir:'up' },
  { key:'yuanbao',  name:'元宝',     color:'#FFC42C', logo:'腾讯元宝.png', qoq:'-3.2%', dir:'down' },
  { key:'qianwen',  name:'千问',     color:'#ef4444', logo:'千问.png', qoq:'+15.7%', dir:'up' },
  { key:'wenxin',   name:'文心',     color:'#8b5cf6', logo:'文心.png', qoq:'-1.8%', dir:'down' },
  { key:'nami',     name:'纳米',     color:'#f59e0b', logo:'纳米.png', qoq:'0.0%', dir:'flat' },
  { key:'kimi',     name:'kimi',     color:'#06b6d4', logo:'kimi.png', qoq:'+22.1%', dir:'up' },
  { key:'zhipu',    name:'智谱',     color:'#ec4899', logo:'智谱.png', qoq:'+5.4%', dir:'up' },
  { key:'zhipu2',   name:'智谱清言', color:'#a78bfa', logo:'智谱.png', qoq:'+4.2%', dir:'up' }
];

// 收录分布表格
function renderPlatformTable(container) {
  const tbody = container.querySelector('#platformTableBody');
  if (!tbody) return;
  // 避免重复渲染
  if (tbody.children.length > 0) return;
  DASH_PLATFORMS.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td><div class="db-plat-cell">' +
      '<img class="db-plat-img" src="../素材/GEO二级页面/logo/' + p.logo + '" alt="' + p.name + '" onerror="this.style.display=\'none\'">' +
      '<span class="db-plat-name">' + p.name + '</span></div></td>' +
      '<td>0</td><td>0</td><td>0%</td><td>0</td>';
    tbody.appendChild(tr);
  });
}

// 收录占比环形图 + hover 交互 + 悬浮提示
function renderDonut(container) {
  const svg = container.querySelector('#donutChart');
  const legend = container.querySelector('#chartLegend');
  const totalEl = container.querySelector('#donutTotal');
  const stage = container.querySelector('.db-donut-stage');
  if (!svg || !stage) return;
  // 避免重复渲染
  if (svg.querySelector('.db-donut-group')) return;

  const cx = 110, cy = 110, r = 82, sw = 28;
  const total = DASH_PLATFORMS.length;
  const circumference = 2 * Math.PI * r;
  const segLen = circumference / total - 4;

  // tooltip
  const tip = document.createElement('div');
  tip.className = 'db-donut-tooltip';
  stage.appendChild(tip);

  const allGroups = [];

  let offset = 0;
  DASH_PLATFORMS.forEach(p => {
    // group
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.classList.add('db-donut-group');

    // visible arc
    const arc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    arc.setAttribute('cx', cx); arc.setAttribute('cy', cy); arc.setAttribute('r', r);
    arc.setAttribute('fill', 'none');
    arc.setAttribute('stroke', p.color);
    arc.setAttribute('stroke-width', sw);
    arc.setAttribute('stroke-dasharray', segLen + ' ' + (circumference - segLen));
    arc.setAttribute('stroke-dashoffset', -offset);
    arc.setAttribute('stroke-linecap', 'butt');
    arc.classList.add('db-donut-arc');
    g.appendChild(arc);

    // hover events
    g.addEventListener('mouseenter', e => {
      // dim others
      allGroups.forEach(gg => { if (gg !== g) gg.classList.add('was-dimmed'); });
      // show tooltip
      const rect = g.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const x = rect.left + rect.width/2 - stageRect.left;
      const y = rect.top + rect.height/2 - stageRect.top;
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
      const dirClass = p.dir === 'up' ? 'up' : (p.dir === 'down' ? 'down' : 'flat');
      const dirEmoji = p.dir === 'up' ? '▲' : (p.dir === 'down' ? '▼' : '─');
      tip.innerHTML = '<div class="db-donut-tooltip-name" style="color:' + p.color + '">' + p.name + '</div><div class="db-donut-tooltip-qoq">环比 <span class="' + dirClass + '">' + dirEmoji + ' ' + p.qoq + '</span></div>';
      tip.classList.add('show');
    });
    g.addEventListener('mouseleave', () => {
      allGroups.forEach(gg => gg.classList.remove('was-dimmed'));
      tip.classList.remove('show');
    });

    svg.appendChild(g);
    allGroups.push(g);
    offset += circumference / total;

    // 图例
    if (legend) {
      const item = document.createElement('span');
      item.className = 'db-legend-item';
      item.innerHTML = '<span class="db-legend-dot" style="background:' + p.color + '"></span><span class="db-legend-name">' + p.name + '</span><span class="db-legend-val">0</span>';
      legend.appendChild(item);
    }
  });

  if (totalEl) totalEl.textContent = '0';
}

// 页面加载时渲染旧仪表盘（GEO收录报表），面板切换时按需渲染
(function initDashboardRender() {
  var geoReportPanel = document.getElementById('panel-geo-report');
  // 如果页面初次加载时 geo-report 在 DOM 中存在（它可能不在初始 active 状态）
  // 改用 panel-dashboard 检查：如果 dashboard active 但 geo-report 还没渲染，则不在此处渲染
  // 仅在 geo-report 为 active 时渲染
  if (geoReportPanel && geoReportPanel.classList.contains('active')) {
    renderPlatformTable(geoReportPanel);
    renderDonut(geoReportPanel);
  }
})();

// 页面加载时恢复上次打开的面板
(function restorePanel() {
  var saved = localStorage.getItem('geoCurrentPanel');
  if (saved && document.getElementById(saved)) {
    var panelKey = saved.replace('panel-', '');
    var link = document.querySelector('.sidebar-nav a[data-panel="' + panelKey + '"], .sub-nav a[data-panel="' + panelKey + '"]');
    switchPanel(saved, link);
  }
})();

// Escape 关闭
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const geoLogin = document.getElementById('geoLoginModal');
    if (geoLogin && geoLogin.classList.contains('open')) {
      geoLogin.classList.remove('open');
      document.body.style.overflow = '';
    }
    const taskModal = document.getElementById('taskFormModal');
    if (taskModal && taskModal.classList.contains('open')) {
      closeTaskFormModal();
    }
  }
});

// ═══ 个人信息板块切换 ═══
function switchProfileTab(tabId, btnEl) {
  // 更新左侧导航激活状态
  document.querySelectorAll('.profile-tab').forEach(function(t) { t.classList.remove('active'); });
  if (btnEl) btnEl.classList.add('active');
  // 切换右侧面板
  document.querySelectorAll('.profile-panel').forEach(function(p) { p.classList.remove('active'); });
  var panel = document.getElementById(tabId);
  if (panel) panel.classList.add('active');
}

// ═══ 标签页左右滚动箭头 ═══
var TAB_SCROLL_AMOUNT = 200;

function scrollTabs(direction) {
  if (!tabTrack) return;
  tabTrack.scrollBy({ left: direction * TAB_SCROLL_AMOUNT, behavior: 'smooth' });
  setTimeout(checkScrollArrows, 400);
}

function checkScrollArrows() {
  if (!tabTrack) return;
  var canScrollLeft = tabTrack.scrollLeft > 1;
  var canScrollRight = tabTrack.scrollLeft + tabTrack.clientWidth < tabTrack.scrollWidth - 1;
  var btnL = document.getElementById('tabScrollLeft');
  var btnR = document.getElementById('tabScrollRight');
  if (btnL) { if (canScrollLeft) btnL.classList.remove('disabled'); else btnL.classList.add('disabled'); }
  if (btnR) { if (canScrollRight) btnR.classList.remove('disabled'); else btnR.classList.add('disabled'); }
}

if (tabTrack) {
  tabTrack.addEventListener('scroll', function() {
    checkScrollArrows();
  });
  setTimeout(checkScrollArrows, 500);
  window.addEventListener('load', function() {
    setTimeout(checkScrollArrows, 200);
  });
  var origEnsureTab = ensureTab;
  ensureTab = function(panelId, panelKey) {
    origEnsureTab(panelId, panelKey);
    setTimeout(checkScrollArrows, 100);
  };
}