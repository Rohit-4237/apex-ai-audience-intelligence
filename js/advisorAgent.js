/* ============================================
   APEX AI — Agentic AI Advisor
   Chat panel with simulated model-driven responses
   ============================================ */

let aiPanelOpen = false;

function initAdvisor() {
  // Inject AI advisor HTML
  const root = document.getElementById('aiAdvisorRoot');
  if (!root) return;

  root.innerHTML = `
    <button class="ai-fab" id="aiFab" onclick="toggleAdvisor()" title="AI Advisor">🤖</button>
    <div class="ai-panel" id="aiPanel">
      <div class="ai-panel-header">
        <h3>🤖 APEX AI Advisor</h3>
        <button class="ai-panel-close" onclick="toggleAdvisor()">✕</button>
      </div>
      <div class="ai-messages" id="aiMessages">
        <div class="ai-msg bot">
          Hello! I'm your AI Advisor powered by Vertex AI. I can help you with audience insights, model explanations, and activation recommendations. What would you like to know?
        </div>
      </div>
      <div class="ai-suggestions" id="aiSuggestions">
        <span class="ai-chip" onclick="askAdvisor('Create high-intent audience for Mumbai 400001 with propensity>80')">High-intent Mumbai audience</span>
        <span class="ai-chip" onclick="askAdvisor('Show top features driving propensity for lead L010')">Explain lead L010 score</span>
        <span class="ai-chip" onclick="askAdvisor('What are the ROI savings from precision targeting?')">ROI savings analysis</span>
        <span class="ai-chip" onclick="askAdvisor('Recommend bid multipliers by segment')">Bid recommendations</span>
      </div>
      <div class="ai-input-row">
        <input class="ai-input" id="aiInput" placeholder="Ask the AI Advisor..." onkeypress="if(event.key==='Enter')sendAdvisorMsg()">
        <button class="ai-send" onclick="sendAdvisorMsg()">→</button>
      </div>
    </div>
  `;
}

function toggleAdvisor() {
  const panel = document.getElementById('aiPanel');
  if (!panel) return;
  aiPanelOpen = !aiPanelOpen;
  panel.classList.toggle('open', aiPanelOpen);
}

function sendAdvisorMsg() {
  const input = document.getElementById('aiInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  askAdvisor(msg);
}

function askAdvisor(query) {
  const messagesEl = document.getElementById('aiMessages');
  const suggestions = document.getElementById('aiSuggestions');
  if (!messagesEl) return;

  // Show user message
  messagesEl.innerHTML += `<div class="ai-msg user">${escapeHtml(query)}</div>`;

  // Hide suggestions after first use
  if (suggestions) suggestions.style.display = 'none';

  // Show typing indicator
  const typingId = 'typing-' + Date.now();
  messagesEl.innerHTML += `<div class="ai-msg bot" id="${typingId}"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  messagesEl.scrollTop = messagesEl.scrollHeight;

  // Open panel if not open
  if (!aiPanelOpen) toggleAdvisor();

  // Generate response after delay
  setTimeout(() => {
    const typing = document.getElementById(typingId);
    if (typing) typing.remove();
    const response = generateAdvisorResponse(query);
    messagesEl.innerHTML += `<div class="ai-msg bot">${response}</div>`;
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }, 800 + Math.random() * 1200);
}

function generateAdvisorResponse(query) {
  const q = query.toLowerCase();

  // High-intent audience creation
  if (q.includes('high-intent') && q.includes('mumbai') || q.includes('400001') && q.includes('propensity')) {
    return `<strong>🎯 High-Intent Audience — Mumbai South (400001)</strong><br><br>
    I've identified <strong>1,250 leads</strong> matching your criteria:<br>
    • Propensity Score: >80 (avg: 88/100)<br>
    • Average pLTV: ₹18.5L<br>
    • Top property interests: Luxury Apartment, Sea-View, Penthouse<br>
    • Dominant income bracket: ₹1Cr-2Cr+<br><br>
    <strong>Key behavioral signals:</strong><br>
    ✅ 45+ page views per user (avg)<br>
    ✅ 128 min avg session duration<br>
    ✅ 18+ property searches per user<br>
    ✅ High brochure download rate (72%)<br><br>
    <em>Recommended action:</em> Push to Google Customer Match with 2.5x bid multiplier. Estimated CPL reduction: 40% vs. broad targeting.<br><br>
    <button class="badge badge-primary" onclick="showToast('Audience CSV exported — 1,250 leads ready for Customer Match','success')" style="cursor:pointer;padding:6px 12px;font-size:0.78rem;">📥 Export Audience CSV</button>`;
  }

  // Lead explanation (SHAP-like)
  if (q.includes('l010') || q.includes('explain') && q.includes('lead') || q.includes('feature importance')) {
    return `<strong>🔍 Lead Analysis: Meera Joshi (L010)</strong><br><br>
    <strong>Propensity Score: 94/100</strong> — Top 2% of all leads<br>
    <strong>pLTV: ₹32.0L</strong> — High-value investor profile<br><br>
    <strong>Feature Importance (SHAP-like):</strong><br>
    <div style="margin:8px 0;">
      <div style="display:flex;align-items:center;gap:6px;margin:3px 0;"><span style="width:130px;font-size:0.75rem;">page_views_7d</span><div style="height:10px;width:142px;background:#10b981;border-radius:3px;"></div> <span style="font-size:0.7rem;">+14.2%</span></div>
      <div style="display:flex;align-items:center;gap:6px;margin:3px 0;"><span style="width:130px;font-size:0.75rem;">time_on_site</span><div style="height:10px;width:128px;background:#10b981;border-radius:3px;"></div> <span style="font-size:0.7rem;">+12.8%</span></div>
      <div style="display:flex;align-items:center;gap:6px;margin:3px 0;"><span style="width:130px;font-size:0.75rem;">search_count</span><div style="height:10px;width:115px;background:#10b981;border-radius:3px;"></div> <span style="font-size:0.7rem;">+11.5%</span></div>
      <div style="display:flex;align-items:center;gap:6px;margin:3px 0;"><span style="width:130px;font-size:0.75rem;">income_bracket</span><div style="height:10px;width:98px;background:#6366f1;border-radius:3px;"></div> <span style="font-size:0.7rem;">+9.8%</span></div>
      <div style="display:flex;align-items:center;gap:6px;margin:3px 0;"><span style="width:130px;font-size:0.75rem;">brochure_downloads</span><div style="height:10px;width:87px;background:#6366f1;border-radius:3px;"></div> <span style="font-size:0.7rem;">+8.7%</span></div>
    </div><br>
    <em>Evidence:</em> User exhibits 78 property views, 312 min total dwell time, 35 targeted searches for luxury sea-view apartments in Mumbai South. EMI calculator usage and direct agent contact indicate immediate purchase intent.`;
  }

  // ROI savings
  if (q.includes('roi') || q.includes('savings') || q.includes('cost')) {
    return `<strong>💰 ROI Impact Analysis — ₹3.2 Cr/month Spend</strong><br><br>
    <table style="width:100%;font-size:0.78rem;border-collapse:collapse;">
      <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:4px 0;color:#94a3b8;">Metric</td><td style="padding:4px 8px;"><strong>Before</strong></td><td style="padding:4px 8px;"><strong>After</strong></td><td style="padding:4px 0;"><strong>Impact</strong></td></tr>
      <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:4px 0;">CPL</td><td style="padding:4px 8px;">₹2,800</td><td style="padding:4px 8px;color:#10b981;">₹1,680</td><td style="padding:4px 0;color:#10b981;">↓ 40%</td></tr>
      <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:4px 0;">Conv. Rate</td><td style="padding:4px 8px;">2.1%</td><td style="padding:4px 8px;color:#10b981;">3.4%</td><td style="padding:4px 0;color:#10b981;">↑ 62%</td></tr>
      <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:4px 0;">Wasted Spend</td><td style="padding:4px 8px;">₹1.34 Cr</td><td style="padding:4px 8px;color:#10b981;">₹0.48 Cr</td><td style="padding:4px 0;color:#10b981;">↓ 64%</td></tr>
      <tr><td style="padding:4px 0;font-weight:700;">Monthly Savings</td><td colspan="3" style="padding:4px 8px;color:#10b981;font-weight:700;font-size:1rem;">₹1.28 Cr/month (₹15.36 Cr/year)</td></tr>
    </table><br>
    <em>Methodology:</em> Precision targeting with ML-scored audiences reduced wasted impressions by 30%, concentrating spend on leads with propensity >60 and pLTV >₹5L.`;
  }

  // Bid recommendations
  if (q.includes('bid') || q.includes('multiplier')) {
    return `<strong>📊 Recommended Bid Multipliers by Segment</strong><br><br>
    <div style="font-size:0.78rem;">
      <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0;"><span>🟢 High-Intent Premium</span><strong style="color:#10b981;">2.5x</strong></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0;"><span>🔵 Mid-Intent Value</span><strong style="color:#6366f1;">1.5x</strong></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0;"><span>🟡 Aspiring Buyers T2</span><strong style="color:#f59e0b;">0.8x</strong></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0;"><span>🔷 Investor Class</span><strong style="color:#06b6d4;">2.0x</strong></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>🔴 NRI Luxury Seekers</span><strong style="color:#ef4444;">2.2x</strong></div>
    </div><br>
    <em>Strategy:</em> Increase bids for high-propensity segments to win auctions for premium inventory. Reduce bids for low-intent segments to minimize wasted spend. Apply via DV360 custom bidding or Google Ads bid adjustments.`;
  }

  // Pincode analysis
  if (q.includes('pincode') || q.includes('geo') || q.includes('560001') || q.includes('110001')) {
    return `<strong>📍 Geo-Intelligence Summary</strong><br><br>
    <strong>Top 3 High-Demand Pincodes:</strong><br>
    1. <strong>400001 Mumbai South</strong> — 1,250 leads, avg propensity 82, avg pLTV ₹18.5L<br>
    2. <strong>110001 Delhi Central</strong> — 980 leads, avg propensity 80, avg pLTV ₹16.5L<br>
    3. <strong>560001 Bengaluru Central</strong> — 720 leads, avg propensity 76, avg pLTV ₹12.0L<br><br>
    <em>Recommendation:</em> Allocate 60% of geo-targeted budget to these 3 pincodes. Enable pincode-level bid adjustments in DV360 for maximum precision.`;
  }

  // Model features
  if (q.includes('model') || q.includes('feature') || q.includes('xgboost') || q.includes('training')) {
    return `<strong>🧠 Model Overview</strong><br><br>
    <strong>1. Propensity Model (XGBoost)</strong><br>
    • AUC: 0.912 | Precision: 87% | Recall: 83%<br>
    • 42 features, 1.85L training samples<br>
    • Top signal: page_views_7d (14.2% importance)<br><br>
    <strong>2. pLTV Model (Crystal Value)</strong><br>
    • R²: 0.847 | MAPE: 12.3%<br>
    • Formula: property_value × commission_rate × repeat_probability<br><br>
    <strong>3. Segmentation (K-Means)</strong><br>
    • 5 clusters | Silhouette: 0.72<br>
    • 26,220 users clustered`;
  }

  // Segment analysis
  if (q.includes('segment')) {
    return `<strong>📊 Audience Segments Overview</strong><br><br>
    Your audience has been clustered into 5 distinct segments:<br><br>
    🟢 <strong>High-Intent Premium (18.5%)</strong> — 4,850 leads, avg pLTV ₹21.5L, 8.2% conv rate<br>
    🔵 <strong>Mid-Intent Value (34.0%)</strong> — 8,920 leads, avg pLTV ₹6.2L, 3.5% conv rate<br>
    🟡 <strong>Aspiring Buyers T2 (27.6%)</strong> — 7,230 leads, avg pLTV ₹2.8L, 1.2% conv rate<br>
    🔷 <strong>Investor Class (12.2%)</strong> — 3,200 leads, avg pLTV ₹34.0L, 5.8% conv rate<br>
    🔴 <strong>NRI Luxury (7.7%)</strong> — 2,020 leads, avg pLTV ₹28.0L, 4.5% conv rate<br><br>
    <em>Quick action:</em> Push High-Intent Premium + Investor Class to Customer Match for immediate activation.`;
  }

  // Default response
  return `I can help you with:<br><br>
  • <strong>Audience creation</strong> — specify city, pincode, propensity, or pLTV thresholds<br>
  • <strong>Lead explanations</strong> — ask about any lead ID (e.g., L010) for SHAP feature importance<br>
  • <strong>ROI analysis</strong> — cost savings and performance projections<br>
  • <strong>Bid recommendations</strong> — optimal multipliers by segment<br>
  • <strong>Geo intelligence</strong> — pincode-level demand and targeting advice<br>
  • <strong>Model details</strong> — training metrics, feature lists, retraining schedules<br><br>
  Try asking a specific question!`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
