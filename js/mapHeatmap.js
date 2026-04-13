/* ============================================
   APEX AI — Map & Heatmap Module
   Leaflet-based pincode heatmap with micro-market cards
   ============================================ */

let map = null;
let heatLayer = null;
let markers = [];
let targetedPincodes = [];

function initMap(containerId) {
  const container = document.getElementById(containerId);
  if (!container || typeof L === 'undefined') return;

  // Center on India
  map = L.map(containerId).setView([20.5937, 78.9629], 5);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  renderPincodeMarkers();
  renderHeatmap();
}

function renderPincodeMarkers() {
  if (!map) return;

  // Clear existing markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  PINCODES.forEach(pc => {
    const color = pc.demand === 'high' ? '#10b981' : pc.demand === 'mid' ? '#f59e0b' : '#ef4444';
    const size = Math.max(20, Math.min(50, pc.leads / 30));

    const icon = L.divIcon({
      className: 'pincode-marker',
      html: `<div style="
        width:${size}px;height:${size}px;border-radius:50%;
        background:${color};opacity:0.7;
        display:flex;align-items:center;justify-content:center;
        color:white;font-size:10px;font-weight:700;
        border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);
      ">${pc.leads > 999 ? (pc.leads/1000).toFixed(1)+'K' : pc.leads}</div>`,
      iconSize: [size, size]
    });

    const marker = L.marker([pc.lat, pc.lng], { icon }).addTo(map);

    const isTargeted = targetedPincodes.includes(pc.pincode);
    marker.bindPopup(`
      <div style="font-family:Inter,sans-serif;min-width:200px;">
        <strong style="font-size:14px;">${pc.city}</strong><br>
        <span style="color:#94a3b8;font-size:12px;">Pincode: ${pc.pincode}</span>
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:8px 0;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:12px;">
          <div>Leads: <strong>${formatNumber(pc.leads)}</strong></div>
          <div>Avg Propensity: <strong>${pc.avgPropensity}</strong></div>
          <div>Avg pLTV: <strong>${formatINR(getScaledPltv(pc.avgPltv))}</strong></div>
          <div>Demand: <strong style="color:${color};">${pc.demand.toUpperCase()}</strong></div>
        </div>
        <button onclick="togglePincodeTarget('${pc.pincode}')" style="
          width:100%;margin-top:10px;padding:6px;border:none;border-radius:6px;
          background:${isTargeted ? '#ef4444' : '#6366f1'};color:white;
          font-weight:600;font-size:12px;cursor:pointer;
        ">${isTargeted ? '✕ Remove from Target' : '+ Add to Target List'}</button>
      </div>
    `);

    markers.push(marker);
  });
}

function renderHeatmap() {
  if (!map || typeof L.heatLayer === 'undefined') return;

  const heatData = PINCODES.map(pc => [pc.lat, pc.lng, pc.leads / 100]);

  if (heatLayer) map.removeLayer(heatLayer);
  heatLayer = L.heatLayer(heatData, {
    radius: 40,
    blur: 30,
    maxZoom: 10,
    gradient: {0.2: '#6366f1', 0.4: '#06b6d4', 0.6: '#10b981', 0.8: '#f59e0b', 1.0: '#ef4444'}
  }).addTo(map);
}

function togglePincodeTarget(pincode) {
  const idx = targetedPincodes.indexOf(pincode);
  if (idx >= 0) {
    targetedPincodes.splice(idx, 1);
    showToast(`Removed pincode ${pincode} from target list`, 'info');
  } else {
    targetedPincodes.push(pincode);
    showToast(`Added pincode ${pincode} to target list`, 'success');
  }

  saveSession('targetedPincodes', targetedPincodes);
  renderPincodeMarkers();
  renderTargetList();
}

function renderTargetList() {
  const list = document.getElementById('targetPincodeList');
  if (!list) return;

  if (targetedPincodes.length === 0) {
    list.innerHTML = '<p class="text-muted text-sm">No pincodes targeted yet. Click markers on the map to add.</p>';
    return;
  }

  let html = '';
  targetedPincodes.forEach(pin => {
    const pc = PINCODES.find(p => p.pincode === pin);
    if (!pc) return;
    html += `
      <div class="micro-market premium" style="border-color:${pc.demand === 'high' ? '#10b981' : '#f59e0b'};">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h5>${pc.city} — ${pc.pincode}</h5>
          <button onclick="togglePincodeTarget('${pc.pincode}')" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:1.1rem;" title="Remove">✕</button>
        </div>
        <div class="mm-stats" style="display:flex;gap:1.5rem;margin-top:0.5rem;">
          <span class="mm-stat">Leads: <strong>${formatNumber(pc.leads)}</strong></span>
          <span class="mm-stat">Propensity: <strong>${pc.avgPropensity}</strong></span>
          <span class="mm-stat">pLTV: <strong>${formatINR(getScaledPltv(pc.avgPltv))}</strong></span>
        </div>
      </div>
    `;
  });
  list.innerHTML = html;
}

function focusMap(lat, lng, zoom) {
  if (!map) return;
  map.setView([lat, lng], zoom || 12);
}

/* Initialize targeted pincodes from session */
function loadTargetedPincodes() {
  const saved = loadSession('targetedPincodes');
  if (saved) targetedPincodes = saved;
}
