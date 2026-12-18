const I18N = {
  tr: {
    loginTitle: "Belediye Personel Girişi",
    loginSubtitle: "Yalnızca yetkili belediye mühendisleri ve görevlileri içindir.",
    noPublicNotice: "Halk ihbarı kapalıdır • Kayıt olma ekranı bulunmamaktadır.",
    emailLabel: "Kurumsal E-posta / Sicil",
    roleLabel: "Birim Rolü",
    roleEngineer: "Çevre / Geomatik Mühendisi",
    roleOfficer: "Saha & Planlama Görevlisi",
    passLabel: "Şifre",
    loginBtn: "Giriş Yap",
    demoHint: "Demo giriş: <strong>muhendis@belediye.gov.tr</strong> / <strong>GreenPulse2026!</strong>",
    authError: "Geçersiz kurumsal kimlik veya şifre.",
    pilotScope: "Pilot: Türkiye • SDG 13",
    cityRatiosLink: "Şehir & Mahalle Oranları",
    logoutBtn: "Çıkış",
    liveFeedTitle: "Canlı Gelişmeler",
    pauseBtn: "Duraklat",
    resumeBtn: "Sürdür",
    filterAll: "Tüm Kayıp Nedenleri / Çalışmalar",
    causeDrought: "Kuraklık & Isı Stresi",
    causeRunoff: "Aşırı Yağış & Akış",
    causeWildfire: "İklim Tetikli Yangın",
    causePest: "Zararlı & Stres",
    causeAction: "Müdahale Çalışması",
    legendTitle: "Kayıp Nedeni Sembol Lejantı",
    basemapSat: "Uydu",
    basemapStreet: "Sokak",
    kpiCases: "Kayıp / Vaka",
    kpiAvg: "Ort. m²/Kişi",
    citySummaryTitle: "Şehirlerde Kişi Başına Yeşil Alan",
    thCity: "Şehir",
    thRatio: "m²/Kişi",
    thStatus: "Durum",
    ok: "Yeterli",
    warn: "Sınırda",
    crit: "Yetersiz",
    formTitle: "Yeşil Alan Kaybı / Çalışma Ekle",
    cityLabel: "İl / Mahalle",
    causeLabel: "Kayıp Nedeni / Çalışma Türü",
    noteLabel: "Mühendis Bulgusu / Alan Notu",
    saveRecordBtn: "Haritaya & Akışa Ekle",
    savedMsg: "Kayıt haritaya ve canlı akışa eklendi."
  },
  en: {
    loginTitle: "Municipal Staff Sign-In",
    loginSubtitle: "Restricted to authorized municipal engineers and officers only.",
    noPublicNotice: "Public reporting disabled • No registration screen available.",
    emailLabel: "Institutional Email / Staff ID",
    roleLabel: "Department Role",
    roleEngineer: "Environmental / Geomatics Engineer",
    roleOfficer: "Field & Planning Officer",
    passLabel: "Password",
    loginBtn: "Sign In",
    demoHint: "Demo login: <strong>muhendis@belediye.gov.tr</strong> / <strong>GreenPulse2026!</strong>",
    authError: "Invalid municipal credentials.",
    pilotScope: "Pilot: Türkiye • SDG 13",
    cityRatiosLink: "City & Neighborhood Ratios",
    logoutBtn: "Sign Out",
    liveFeedTitle: "Live Updates",
    pauseBtn: "Pause",
    resumeBtn: "Resume",
    filterAll: "All Loss Causes / Actions",
    causeDrought: "Drought & Heat Stress",
    causeRunoff: "Extreme Rainfall & Runoff",
    causeWildfire: "Climate-Linked Wildfire",
    causePest: "Pest & Climate Stress",
    causeAction: "Remediation Action",
    legendTitle: "Loss Cause Symbol Legend",
    basemapSat: "Satellite",
    basemapStreet: "Street",
    kpiCases: "Loss / Cases",
    kpiAvg: "Avg m²/Capita",
    citySummaryTitle: "Per-Capita Green Space by City",
    thCity: "City",
    thRatio: "m²/Capita",
    thStatus: "Status",
    ok: "Sufficient",
    warn: "Borderline",
    crit: "Deficit",
    formTitle: "Add Loss Case / Action",
    cityLabel: "Province / Neighborhood",
    causeLabel: "Loss Cause / Action Type",
    noteLabel: "Engineer Findings / Field Note",
    saveRecordBtn: "Post to Map & Feed",
    savedMsg: "Record added to map and live feed."
  }
};

const NEIGHBORHOODS = [
  { city: "Ankara", name: "Çankaya — Bahçelievler", green_m2: 142000, pop: 24500 },
  { city: "Ankara", name: "Mamak — Boğaziçi", green_m2: 96000, pop: 31200 },
  { city: "İstanbul", name: "Sarıyer — Bahçeköy", green_m2: 410000, pop: 18500 },
  { city: "İstanbul", name: "Kadıköy — Moda", green_m2: 128000, pop: 29800 },
  { city: "İzmir", name: "Karşıyaka — Bostanlı", green_m2: 265000, pop: 32000 },
  { city: "İzmir", name: "Bornova — Erzene", green_m2: 184000, pop: 27400 },
  { city: "Antalya", name: "Kepez — Varsak", green_m2: 215000, pop: 28900 },
  { city: "Konya", name: "Meram — Havzan", green_m2: 298000, pop: 22100 },
  { city: "Bursa", name: "Nilüfer — İhsaniye", green_m2: 334000, pop: 30600 }
];

const INITIAL_EVENTS = [
  {
    id: 1,
    city: "Ankara",
    area: "Çankaya — Bahçelievler",
    lat: 39.921,
    lon: 32.825,
    cause: "drought",
    loss_m2: 14500,
    title_tr: "Kuraklık Kaynaklı Yeşil Alan Kaybı",
    title_en: "Drought-Induced Green Space Loss",
    desc_tr: "Mahalle oranı: 5.80 m²/kişi • NDVI düşüşü doğrulandı.",
    desc_en: "Neighborhood ratio: 5.80 m²/capita • NDVI drop verified.",
    time: "15:42"
  },
  {
    id: 2,
    city: "İstanbul",
    area: "Sarıyer — Bahçeköy",
    lat: 41.176,
    lon: 28.986,
    cause: "runoff",
    loss_m2: 8200,
    title_tr: "Yüzeysel Akış ve Erozyon Kaybı",
    title_en: "Surface Runoff & Erosion Loss",
    desc_tr: "Şiddetli yağış sonrası şev kaybı; rehabilitasyon sürüyor.",
    desc_en: "Slope loss after heavy rain; rehabilitation ongoing.",
    time: "15:48"
  },
  {
    id: 3,
    city: "Antalya",
    area: "Kepez — Varsak",
    lat: 36.935,
    lon: 30.655,
    cause: "wildfire",
    loss_m2: 22400,
    title_tr: "İklim Tetikli Yangın Alanı",
    title_en: "Climate-Linked Wildfire Zone",
    desc_tr: "Termal izleme ve yeniden ağaçlandırma etüdü aktif.",
    desc_en: "Thermal monitoring and reforestation survey active.",
    time: "15:52"
  },
  {
    id: 4,
    city: "İzmir",
    area: "Karşıyaka — Bostanlı",
    lat: 38.460,
    lon: 27.110,
    cause: "pest",
    loss_m2: 4100,
    title_tr: "Sıcaklık Bağlı Zararlı Stresi",
    title_en: "Heat-Linked Pest Stress",
    desc_tr: "Koru alanında biyolojik mücadele başlatıldı.",
    desc_en: "Biological pest control started in grove.",
    time: "15:56"
  },
  {
    id: 5,
    city: "Konya",
    area: "Meram — Havzan",
    lat: 37.845,
    lon: 32.425,
    cause: "action",
    loss_m2: 0,
    title_tr: "Kuraklığa Dayanıklı Dikim Çalışması",
    title_en: "Drought-Resilient Planting Action",
    desc_tr: "13.48 m²/kişi • 1.450 yeni fidan eklendi.",
    desc_en: "13.48 m²/capita • 1,450 new saplings planted.",
    time: "15:59"
  }
];

const STREAM_POOL = [
  { city: "Ankara", area: "Mamak — Boğaziçi", lat: 39.935, lon: 32.915, cause: "drought", title_tr: "Isı Stresi Tespit Edildi", title_en: "Heat Stress Detected", desc_tr: "Mahalle oranı: 3.08 m²/kişi (Yetersiz) • Acil sulama önerisi.", desc_en: "Ratio: 3.08 m²/capita (Deficit) • Urgent irrigation recommended." },
  { city: "Bursa", area: "Nilüfer — İhsaniye", lat: 40.215, lon: 28.945, cause: "action", title_tr: "Yağmur Bahçesi Müdahalesi", title_en: "Rain Garden Intervention", desc_tr: "10.92 m²/kişi • Yüzey akışı tutma kapasitesi artırıldı.", desc_en: "10.92 m²/capita • Runoff retention capacity increased." }
];

let lang = localStorage.getItem("gp_lang") || "tr";
let events = [...INITIAL_EVENTS];
let paused = false;
let streamIdx = 0;
let map, markerLayer, satLayer, streetLayer;

function getCityRatios() {
  const agg = {};
  NEIGHBORHOODS.forEach(n => {
    if (!agg[n.city]) agg[n.city] = { green: 0, pop: 0 };
    agg[n.city].green += n.green_m2;
    agg[n.city].pop += n.pop;
  });
  return Object.entries(agg).map(([city, v]) => ({
    city,
    green: v.green,
    pop: v.pop,
    ratio: v.green / v.pop
  }));
}

function renderCitySummary() {
  const rows = getCityRatios();
  const tbody = document.getElementById("cityTableBody");
  tbody.innerHTML = rows.map(r => {
    let cls = "badge-ok", label = I18N[lang].ok;
    if (r.ratio < 6) { cls = "badge-crit"; label = I18N[lang].crit; }
    else if (r.ratio < 9) { cls = "badge-warn"; label = I18N[lang].warn; }
    return `<tr><td><strong>${r.city}</strong></td><td>${r.ratio.toFixed(2)}</td><td><span class="badge ${cls}">${label}</span></td></tr>`;
  }).join("");

  const totalGreen = rows.reduce((s, r) => s + r.green, 0);
  const totalPop = rows.reduce((s, r) => s + r.pop, 0);
  document.getElementById("kpiAvg").textContent = (totalGreen / totalPop).toFixed(1);
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (I18N[lang][k]) el.innerHTML = I18N[lang][k];
  });
  const toggleText = lang === "tr" ? "EN" : "TR";
  document.getElementById("langToggle").textContent = toggleText;
  document.getElementById("langToggleAuth").textContent = toggleText;
  document.getElementById("pauseFeedBtn").textContent = paused ? I18N[lang].resumeBtn : I18N[lang].pauseBtn;
  renderCitySummary();
  renderFeed();
  renderMarkers();
}

function createSymbolIcon(cause) {
  const colors = { drought: "#ef6c00", runoff: "#0288d1", wildfire: "#d32f2f", pest: "#8e24aa", action: "#2eb872" };
  const c = colors[cause] || "#2eb872";
  let html = `<div style="width:14px;height:14px;border-radius:50%;background:${c};border:2px solid #fff;"></div>`;
  if (cause === "runoff") html = `<div style="width:12px;height:12px;transform:rotate(45deg);background:${c};border:2px solid #fff;"></div>`;
  else if (cause === "wildfire") html = `<div style="width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:15px solid ${c};"></div>`;
  else if (cause === "pest") html = `<div style="width:13px;height:13px;border-radius:2px;background:${c};border:2px solid #fff;"></div>`;
  return L.divIcon({ className: "gp-marker", html, iconSize: [18, 18], iconAnchor: [9, 9] });
}

function initMap() {
  satLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri",
    maxZoom: 19
  });
  streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  });

  map = L.map("map", { center: [39.1, 32.8], zoom: 6, layers: [satLayer] });
  markerLayer = L.layerGroup().addTo(map);
  renderMarkers();

  const btnSat = document.getElementById("btnSatellite");
  const btnStreet = document.getElementById("btnStreet");
  btnSat.addEventListener("click", () => {
    if (!map.hasLayer(satLayer)) map.addLayer(satLayer);
    if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
    btnSat.classList.add("active");
    btnStreet.classList.remove("active");
  });
  btnStreet.addEventListener("click", () => {
    if (!map.hasLayer(streetLayer)) map.addLayer(streetLayer);
    if (map.hasLayer(satLayer)) map.removeLayer(satLayer);
    btnStreet.classList.add("active");
    btnSat.classList.remove("active");
  });
}

function renderMarkers() {
  if (!markerLayer) return;
  markerLayer.clearLayers();
  const filter = document.getElementById("causeFilter").value;
  events.filter(ev => filter === "all" || ev.cause === filter).forEach(ev => {
    const title = lang === "tr" ? ev.title_tr : ev.title_en;
    const desc = lang === "tr" ? ev.desc_tr : ev.desc_en;
    L.marker([ev.lat, ev.lon], { icon: createSymbolIcon(ev.cause) })
      .bindPopup(`<strong>${title}</strong><br/><em>${ev.city} — ${ev.area}</em><br/>${desc}`)
      .addTo(markerLayer);
  });
}

function renderFeed() {
  const feed = document.getElementById("liveFeed");
  const filter = document.getElementById("causeFilter").value;
  const filtered = events.filter(ev => filter === "all" || ev.cause === filter);

  feed.innerHTML = filtered.map(ev => `
    <article class="feed-card cause-${ev.cause}" data-lat="${ev.lat}" data-lon="${ev.lon}">
      <div class="feed-meta"><span>${ev.city} — ${ev.area}</span><span>${ev.time}</span></div>
      <div class="feed-title">${lang === "tr" ? ev.title_tr : ev.title_en}</div>
      <div class="feed-desc">${lang === "tr" ? ev.desc_tr : ev.desc_en}</div>
    </article>
  `).join("");

  feed.querySelectorAll(".feed-card").forEach(card => {
    card.addEventListener("click", () => {
      if (map) map.flyTo([parseFloat(card.dataset.lat), parseFloat(card.dataset.lon)], 11);
    });
  });

  document.getElementById("kpiCases").textContent = String(events.length);
}

function setupAuth() {
  const overlay = document.getElementById("authOverlay");
  const session = JSON.parse(sessionStorage.getItem("gp_staff_session") || "null");
  if (session) {
    overlay.classList.add("hidden");
    document.getElementById("userChip").textContent = `${session.email} (${session.role})`;
  }

  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("staffEmail").value.trim().toLowerCase();
    const pass = document.getElementById("staffPass").value;
    const role = document.getElementById("staffRole").value;
    if (!(email.endsWith("@belediye.gov.tr") || email.startsWith("sicil-")) || pass.length < 6) {
      document.getElementById("authError").textContent = I18N[lang].authError;
      return;
    }
    sessionStorage.setItem("gp_staff_session", JSON.stringify({ email, role }));
    overlay.classList.add("hidden");
    document.getElementById("userChip").textContent = `${email} (${role})`;
    if (map) setTimeout(() => map.invalidateSize(), 120);
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem("gp_staff_session");
    overlay.classList.remove("hidden");
  });
}

function setupEvents() {
  const toggleLang = () => {
    lang = lang === "tr" ? "en" : "tr";
    localStorage.setItem("gp_lang", lang);
    applyI18n();
  };
  document.getElementById("langToggle").addEventListener("click", toggleLang);
  document.getElementById("langToggleAuth").addEventListener("click", toggleLang);

  document.getElementById("causeFilter").addEventListener("change", () => {
    renderFeed();
    renderMarkers();
  });

  document.getElementById("pauseFeedBtn").addEventListener("click", () => {
    paused = !paused;
    document.getElementById("pauseFeedBtn").textContent = paused ? I18N[lang].resumeBtn : I18N[lang].pauseBtn;
  });

  document.getElementById("recordForm").addEventListener("submit", e => {
    e.preventDefault();
    const [city, area, latStr, lonStr] = document.getElementById("citySelect").value.split("|");
    const lat = parseFloat(latStr), lon = parseFloat(lonStr);
    const cause = document.getElementById("causeSelect").value;
    const note = document.getElementById("noteInput").value.trim();
    const now = new Date().toTimeString().slice(0, 5);
    events.unshift({
      id: Date.now(), city, area, lat, lon, cause,
      title_tr: cause === "action" ? "Yeni Müdahale Çalışması" : "Yeni Yeşil Alan Kaybı",
      title_en: cause === "action" ? "New Remediation Action" : "New Green Space Loss",
      desc_tr: note, desc_en: note, time: now
    });
    document.getElementById("noteInput").value = "";
    document.getElementById("formStatus").textContent = I18N[lang].savedMsg;
    renderFeed();
    renderMarkers();
    if (map) map.flyTo([lat, lon], 11);
  });

  setInterval(() => {
    if (paused) return;
    const tpl = STREAM_POOL[streamIdx % STREAM_POOL.length];
    streamIdx += 1;
    events.unshift({ ...tpl, id: Date.now(), time: new Date().toTimeString().slice(0, 5) });
    if (events.length > 25) events.pop();
    renderFeed();
    renderMarkers();
  }, 15000);
}

document.addEventListener("DOMContentLoaded", () => {
  setupAuth();
  setupEvents();
  initMap();
  applyI18n();
});
