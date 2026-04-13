/* ============================================
   APEX AI — UI Interactions
   App shell, navigation, localStorage persistence
   ============================================ */

const STEPS = [
  {id:'login',title:'Login',path:'../index.html',icon:'🔐'},
  {id:'data-connect',title:'Data Connections',path:'data-connect.html',icon:'🔗'},
  {id:'mapping',title:'Schema & Mapping',path:'mapping.html',icon:'🗂️'},
  {id:'feature-engineering',title:'Feature Engineering',path:'feature-engineering.html',icon:'⚙️'},
  {id:'model-training',title:'Model Training',path:'model-training.html',icon:'🧠'},
  {id:'segmentation',title:'Segmentation & Insights',path:'segmentation.html',icon:'📊'},
  {id:'activation',title:'Audience Activation',path:'activation.html',icon:'🚀'},
  {id:'dashboard',title:'Performance Dashboard',path:'dashboard.html',icon:'📈'},
  {id:'advisor',title:'AI Advisor',path:'advisor.html',icon:'🤖'},
  {id:'retrain-console',title:'Retrain Console',path:'retrain-console.html',icon:'🔄'}
];

let currentStepIndex = 0;

function initApp(pageId) {
  currentStepIndex = STEPS.findIndex(s => s.id === pageId);
  if (currentStepIndex < 0) currentStepIndex = 0;

  // Mark steps up to current as visited
  const visited = JSON.parse(sessionStorage.getItem('apex_visited') || '[]');
  if (!visited.includes(pageId)) visited.push(pageId);
  sessionStorage.setItem('apex_visited', JSON.stringify(visited));

  renderSidebar(pageId);
  renderHeader(pageId);
  renderFooter(pageId);
  initAdvisor();
}

function renderSidebar(activeId) {
  const sidebar = document.getElementById('appSidebar');
  if (!sidebar) return;
  const visited = JSON.parse(sessionStorage.getItem('apex_visited') || '[]');
  const clientName = sessionStorage.getItem('apex_client') || 'PwC × Google GTech';

  let html = `
    <div class="sidebar-logo">
      <div class="logo-icon">A</div>
      <div class="logo-text">APEX <span class="accent">AI</span></div>
    </div>
    <div class="sidebar-client">
      <div class="client-name">${clientName}</div>
    </div>
    <nav class="sidebar-steps">
  `;

  STEPS.forEach((step, i) => {
    if (i === 0) return; // skip login in sidebar
    const isActive = step.id === activeId;
    const isCompleted = visited.includes(step.id) && !isActive;
    let cls = 'step-item';
    if (isActive) cls += ' active';
    else if (isCompleted) cls += ' completed';

    const pagePath = activeId === 'login' ? 'pages/' + step.path : step.path;

    html += `
      <a href="${pagePath}" class="${cls}">
        <span class="step-number">${isCompleted ? '✓' : i}</span>
        <span class="step-label">${step.title}</span>
      </a>
    `;
  });

  html += `
    </nav>
    <div class="sidebar-footer">
      APEX AI v2.1 — Audience Intelligence<br>
      Powered by Google Marketing Platform
    </div>
  `;

  sidebar.innerHTML = html;
}

function renderHeader(pageId) {
  const header = document.getElementById('appHeader');
  if (!header) return;
  const step = STEPS.find(s => s.id === pageId) || STEPS[0];
  const spend = sessionStorage.getItem('apex_spend') || '₹0 Cr/month';
  const currentVertical = sessionStorage.getItem('apex_vertical') || 'realestate';
  const isFirst = currentStepIndex <= 1;
  const isLast = currentStepIndex >= STEPS.length - 1;

  const ACCOUNTS = [
    { value: 'fashion',     label: 'Aurelia Fashion House' },
    { value: 'electronics', label: 'NovaTech Digital' },
    { value: 'realestate',  label: 'UrbanNest Realty' }
  ];
  const accountOptions = ACCOUNTS.map(a =>
    `<option value="${a.value}" ${a.value === currentVertical ? 'selected' : ''}>${a.label}</option>`
  ).join('');

  header.innerHTML = `
    <div class="header-left">
      <button class="header-nav-btn" onclick="navigateBack()" ${isFirst ? 'disabled' : ''}>← Back</button>
      <span class="header-breadcrumb">
        Audience Intelligence &rsaquo; <span class="current">${step.title}</span>
      </span>
      <button class="header-nav-btn primary" onclick="navigateNext()">${isLast ? '✓ Finish' : 'Next →'}</button>
    </div>
    <div class="header-right">
      <span class="header-spend-badge">Monthly Ad Spend: ${spend}</span>
      <select class="header-account-select" onchange="switchAccount(this.value)" title="Switch Account">
        ${accountOptions}
      </select>
      <button class="header-logout-btn" onclick="logoutApp()">Logout</button>
      <div class="header-avatar" title="Admin User">AD</div>
    </div>
  `;
}

function logoutApp() {
  sessionStorage.clear();
  window.location.href = '../index.html';
}

function switchAccount(vertical) {
  const ACCOUNT_MAP = {
    fashion:     'Aurelia Fashion House — Premium Apparel & Lifestyle',
    electronics: 'NovaTech Digital — Consumer Electronics & Smart Devices',
    realestate:  'UrbanNest Realty — Residential Real Estate'
  };
  sessionStorage.clear();
  sessionStorage.setItem('apex_vertical', vertical);
  sessionStorage.setItem('apex_client', ACCOUNT_MAP[vertical]);
  sessionStorage.setItem('apex_spend_cr', '0');
  sessionStorage.setItem('apex_spend', '₹0 Cr/month');
  sessionStorage.setItem('apex_visited', JSON.stringify(['login']));
  window.location.href = 'data-connect.html';
}

function renderFooter(pageId) {
  const footer = document.getElementById('appFooter');
  if (!footer) return;
  const isFirst = currentStepIndex <= 1;
  const isLast = currentStepIndex >= STEPS.length - 1;

  let dotsHtml = '';
  for (let i = 1; i < STEPS.length; i++) {
    const cls = i === currentStepIndex ? 'step-dot active' : (i < currentStepIndex ? 'step-dot done' : 'step-dot');
    dotsHtml += `<span class="${cls}"></span>`;
  }

  footer.innerHTML = `
    <button class="btn-back" onclick="navigateBack()" ${isFirst ? 'disabled' : ''}>← Back</button>
    <div class="step-dots">${dotsHtml}</div>
    <button class="btn-next" onclick="navigateNext()">${isLast ? '✓ Finish' : 'Next →'}</button>
  `;
}

function navigateNext() {
  if (currentStepIndex < STEPS.length - 1) {
    const next = STEPS[currentStepIndex + 1];
    const path = currentStepIndex === 0 ? 'pages/' + next.path : next.path;
    window.location.href = path;
  }
}

function navigateBack() {
  if (currentStepIndex > 1) {
    const prev = STEPS[currentStepIndex - 1];
    window.location.href = prev.path;
  } else if (currentStepIndex === 1) {
    window.location.href = '../index.html';
  }
}

/* --- Session Storage Helpers --- */
function saveSession(key, value) {
  sessionStorage.setItem('apex_' + key, JSON.stringify(value));
}

function loadSession(key) {
  const val = sessionStorage.getItem('apex_' + key);
  return val ? JSON.parse(val) : null;
}

/* --- UI Helpers --- */
function showToast(message, type) {
  type = type || 'info';
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; top: 1rem; right: 1rem; z-index: 9999;
    padding: 0.75rem 1.25rem; border-radius: 8px;
    font-size: 0.85rem; font-weight: 600; color: white;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function simulateLoading(element, duration, callback) {
  duration = duration || 2000;
  element.style.opacity = '0.5';
  element.style.pointerEvents = 'none';
  setTimeout(() => {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
    if (callback) callback();
  }, duration);
}

function toggleElement(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

/* --- Sort Table --- */
function sortTable(tableId, colIndex, dataType) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const tbody = table.querySelector('tbody');
  const rows = Array.from(tbody.querySelectorAll('tr'));
  const asc = table.dataset.sortDir !== 'asc';
  table.dataset.sortDir = asc ? 'asc' : 'desc';

  rows.sort((a, b) => {
    let va = a.cells[colIndex].textContent.trim();
    let vb = b.cells[colIndex].textContent.trim();
    if (dataType === 'number') {
      va = parseFloat(va.replace(/[₹,%\s,LCr]/g, '')) || 0;
      vb = parseFloat(vb.replace(/[₹,%\s,LCr]/g, '')) || 0;
    }
    if (va < vb) return asc ? -1 : 1;
    if (va > vb) return asc ? 1 : -1;
    return 0;
  });

  rows.forEach(r => tbody.appendChild(r));
}
