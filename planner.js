/* ══════════════════════════════════════════════
   If You Had 24 Hours — planner.js
   앱 셸(탭 전환) + Build(24시간 타임 버짓 빌더) + Map + 저장(localStorage)
   이 파일은 app.js보다 먼저 로드되어 window.Planner를 미리 노출한다 —
   Explore의 "+ 내 하루에 추가" 버튼이 클릭 시점에 그걸 찾아 쓴다.
   ══════════════════════════════════════════════ */
(() => {
'use strict';

const $  = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

/* ── 언어 (app.js와 별도로 같은 localStorage 키를 읽어 동기화) ── */
let lang = localStorage.getItem('lang')
  || (navigator.language && navigator.language.toLowerCase().startsWith('en') ? 'en' : 'ko');

/* ── 활동 팔레트: category가 있으면 실제 큐레이션 장소를 먼저 추천하고,
   없으면(휴식/이동/직접추가) 바로 일반 항목으로 추가한다. ── */
const ACTIVITIES = [
  { key: 'coffee',    category: 'coffee',    durMin: 60,  label: { ko: '커피',         en: 'Coffee' } },
  { key: 'meal',      category: 'meal',      durMin: 90,  label: { ko: '식사',         en: 'Meal' } },
  { key: 'museum',    category: 'museum',    durMin: 120, label: { ko: '박물관/문화',  en: 'Museum' } },
  { key: 'shopping',  category: 'shopping',  durMin: 90,  label: { ko: '쇼핑',         en: 'Shopping' } },
  { key: 'nature',    category: 'nature',    durMin: 75,  label: { ko: '자연/공원',    en: 'Nature' } },
  { key: 'nightlife', category: 'nightlife', durMin: 120, label: { ko: '나이트라이프', en: 'Nightlife' } },
  { key: 'rest',      category: null,        durMin: 60,  label: { ko: '휴식',         en: 'Rest' } },
  { key: 'travel',    category: null,        durMin: 20,  label: { ko: '이동',         en: 'Travel' } },
  { key: 'custom',    category: null,        durMin: 60,  label: { ko: '직접 추가',    en: 'Custom' } },
];

const T = {
  ko: {
    tabExplore: '탐색', tabBuild: '만들기', tabMap: '지도',
    buildEyebrow: '나만의 하루 만들기', buildTitle: '24시간이 주어졌어요.',
    left: '남음', startLabel: '시작 시간',
    warnAmbitious: '오늘 하루가 좀 욕심난 계획이 됐네요.',
    warnOver: '24시간을 넘었어요 — 뭔가는 빼야 할 것 같아요.',
    paletteLabel: '하루에 추가하기',
    emptyDay: '아직 아무것도 없어요 — 위에서 첫 일정을 추가해보세요.',
    save: '이 하루 저장하기', viewMap: '지도에서 보기', clear: '초기화',
    savedLabel: '저장한 하루들',
    load: '불러오기', map: '지도', del: '삭제',
    customPrompt: '이 활동은 뭐라고 부를까요?', customDefault: '커스텀',
    savePrompt: '이 하루에 이름을 붙여주세요', saveDefault: '나만의 하루',
    clearConfirm: '오늘 만든 하루를 지울까요?',
    addRoute: '+ 이 코스 전체를 내 하루에 추가',
    addRouteDone: '내 하루에 추가됨 ✓',
    addVenue: '+ 내 하루에 추가', addVenueDone: '추가됨 ✓',
    mapEyebrow: '동선 확인', mapTitle: '하루가 흘러가는 길.',
    mapNote: '핀은 대략적인 위치이고, 이동 시간은 직선 거리 기준 추정치예요. 정확한 경로는 지도 앱으로 다시 확인하세요.',
    mapEmpty: '아직 지도에 찍을 장소가 없어요. Explore에서 장소를 추가하거나, Build에서 실제 장소를 골라보세요.',
    stops: '개 정거장', walk: '도보', transit: '이동',
    suggestEmpty: cityName => `${cityName}엔 아직 이 카테고리 추천이 없어요.`,
    addGeneric: (label, h) => `그냥 ${label} 일반 항목으로 추가 (~${h})`,
  },
  en: {
    tabExplore: 'Explore', tabBuild: 'Build', tabMap: 'Map',
    buildEyebrow: 'Build your day', buildTitle: 'You’ve got 24 hours.',
    left: 'left', startLabel: 'Start time',
    warnAmbitious: 'Your day is getting a little ambitious.',
    warnOver: 'That’s more than 24 hours — something’s gotta give.',
    paletteLabel: 'Add to your day',
    emptyDay: 'Nothing here yet — add your first stop above.',
    save: 'Save this day', viewMap: 'View on map', clear: 'Clear',
    savedLabel: 'Saved days',
    load: 'Load', map: 'Map', del: 'Delete',
    customPrompt: 'What should we call this?', customDefault: 'Custom',
    savePrompt: 'Name this day', saveDefault: 'My Day',
    clearConfirm: 'Clear everything you’ve added today?',
    addRoute: '+ Add this whole route to My Day',
    addRouteDone: 'Added to My Day ✓',
    addVenue: '+ Add to My Day', addVenueDone: 'Added ✓',
    mapEyebrow: 'Your route', mapTitle: 'Where the day goes.',
    mapNote: 'Pins are approximate, and travel times are straight-line estimates — double check real directions in a maps app.',
    mapEmpty: 'Nothing on the map yet. Add real places from Explore, or pull one into Build.',
    stops: ' stops', walk: 'walk', transit: 'transit',
    suggestEmpty: cityName => `No picks for this category in ${cityName} yet.`,
    addGeneric: (label, h) => `Just add generic ${label} (~${h})`,
  },
};
const t = k => T[lang][k];

/* ── 상태 ──────────────────────────────────── */
let plan = [];              // [{id, label, durMin, lat, lng, venueKey, venueCity}]
let startH = 8;
let suggestCity = (typeof CITIES !== 'undefined' && CITIES[0]) || null;   // 추천 패널이 보여줄 도시
let suggestKey = null;      // 지금 열려 있는 카테고리 (null이면 패널 닫힘)

const fmtClockInput = h => {
  const t = ((h % 24) + 24) % 24;
  const hh = Math.floor(t + 1e-9), mm = Math.round((t - hh) * 60);
  return `${String(mm === 60 ? hh + 1 : hh).padStart(2, '0')}:${String(mm === 60 ? 0 : mm).padStart(2, '0')}`;
};
const fmtLeft = min => {
  const neg = min < 0, m = Math.abs(Math.round(min));
  const h = Math.floor(m / 60), mm = m % 60;
  return (neg ? '−' : '') + h + 'h' + (mm ? ' ' + mm + 'm' : '');
};
const fmtRing = min => {
  const neg = min < 0, m = Math.abs(Math.round(min));
  const h = Math.floor(m / 60), mm = m % 60;
  return (neg ? '−' : '') + h + ':' + String(mm).padStart(2, '0');
};
const fmtHours = min => {
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}.${Math.round(m / 6)}h` : `${h}h`;
};

const totalMin = () => plan.reduce((s, i) => s + i.durMin, 0);

/* 어떤 도시의 어떤 카테고리에 해당하는 실제(큐레이션) 장소들 — 중복 제거 */
function venuesFor(cityObj, category) {
  if (!cityObj || !category) return [];
  const seen = new Set(), out = [];
  cityObj.routes.forEach(r => r.stops.forEach(s => {
    if (s.category === category && !seen.has(s.name)) { seen.add(s.name); out.push(s); }
  }));
  return out;
}

/* ── localStorage 저장 ─────────────────────── */
const STORE_KEY = 'ifyouhad24_days';
const loadSavedDays = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch { return []; } };
const persistSavedDays = list => localStorage.setItem(STORE_KEY, JSON.stringify(list));

/* ── DOM refs ──────────────────────────────── */
const tabnav = $('#tabnav');
const views = { explore: $('#view-explore'), build: $('#view-build'), map: $('#view-map') };

const budgetFill = $('#budgetFill'), budgetLeft = $('#budgetLeft');
const budgetWarning = $('#budgetWarning'), budgetEl = $('#budget');
const startTimeInput = $('#startTime');
const paletteGrid = $('#paletteGrid'), paletteSuggest = $('#paletteSuggest');
const dayListEmpty = $('#dayListEmpty'), dayListItems = $('#dayListItems');
const savedDaysList = $('#savedDaysList');
const RING_C = 2 * Math.PI * 52;

/* ── 정적 문구 갱신 ────────────────────────── */
function paintStatic() {
  $('#tabExploreLabel').textContent = t('tabExplore');
  $('#tabBuildLabel').textContent   = t('tabBuild');
  $('#tabMapLabel').textContent     = t('tabMap');

  $('#buildEyebrow').textContent = t('buildEyebrow');
  $('#buildTitle').textContent   = t('buildTitle');
  $('#budgetLeftLabel').textContent = t('left');
  $('#startLabel').textContent = t('startLabel');
  $('#paletteLabel').textContent = t('paletteLabel');
  $('#dayListEmpty').textContent = t('emptyDay');
  $('#saveDayBtn').textContent = t('save');
  $('#viewOnMapBtn').textContent = t('viewMap');
  $('#clearDayBtn').textContent = t('clear');
  $('#savedDaysLabel').textContent = t('savedLabel');

  $('#mapEyebrow').textContent = t('mapEyebrow');
  $('#mapTitle').textContent = t('mapTitle');
  $('#mapNote').textContent = t('mapNote');

  paletteGrid.innerHTML = ACTIVITIES.map(a =>
    `<button type="button" data-key="${a.key}" aria-current="${a.key === suggestKey}">${esc(a.label[lang])}</button>`
  ).join('');
}

/* ── 카테고리 추천 패널 (실제 장소 vs 그냥 일반 항목) ── */
function renderSuggestPanel() {
  paletteGrid.querySelectorAll('button[data-key]').forEach(b => b.setAttribute('aria-current', b.dataset.key === suggestKey));

  if (!suggestKey) { paletteSuggest.classList.remove('is-open'); paletteSuggest.innerHTML = ''; return; }
  const a = ACTIVITIES.find(x => x.key === suggestKey);
  const venues = venuesFor(suggestCity, suggestKey);
  const cities = (typeof CITIES !== 'undefined') ? CITIES : [];

  paletteSuggest.classList.add('is-open');
  paletteSuggest.innerHTML = `
    <div class="paletteSuggest__inner">
      <div class="paletteSuggest__head">
        <div class="paletteSuggest__cities">
          ${cities.map(c => `<button type="button" data-city="${c.id}" aria-current="${suggestCity && c.id === suggestCity.id}">${esc(c.name)}</button>`).join('')}
        </div>
        <button type="button" class="paletteSuggest__close" data-close aria-label="close">×</button>
      </div>
      ${venues.length ? `
        <ul class="paletteSuggest__list">
          ${venues.map(v => {
            const added = plan.some(i => i.venueKey === v.name);
            return `
            <li>
              <button type="button" class="paletteSuggest__venue${added ? ' is-added' : ''}" data-add-venue="${esc(v.name)}">
                <b>${added ? '✓ ' : ''}${esc(v.name)}</b><span>${esc(v.kr)}</span>
              </button>
            </li>`;
          }).join('')}
        </ul>` : `<p class="paletteSuggest__empty">${esc(t('suggestEmpty')(suggestCity ? suggestCity.name : ''))}</p>`
      }
      <button type="button" class="paletteSuggest__generic" data-add-generic>${esc(t('addGeneric')(a.label[lang], fmtHours(a.durMin)))}</button>
    </div>`;
}

/* ── Build 화면 렌더 ───────────────────────── */
function renderBudget() {
  const spent = totalMin();
  const remaining = 24 * 60 - spent;
  const frac = clamp(remaining / (24 * 60), 0, 1);
  budgetFill.style.strokeDashoffset = (RING_C * (1 - frac)).toFixed(1);

  let color = 'var(--good)', warn = '';
  if (remaining < 0) { color = 'var(--danger)'; warn = t('warnOver'); }
  else if (remaining < 240) { color = 'var(--warn)'; warn = t('warnAmbitious'); }
  budgetEl.style.setProperty('--budget-color', color);
  budgetLeft.textContent = fmtRing(remaining);
  budgetWarning.textContent = warn;
}

function renderDayList() {
  dayListEmpty.style.display = plan.length ? 'none' : '';
  let cum = 0;
  dayListItems.innerHTML = plan.map((item, idx) => {
    const startOfItem = startH + cum / 60;
    cum += item.durMin;
    const remainingAfter = 24 * 60 - cum;
    const over = remainingAfter < 0;
    const durH = Math.floor(item.durMin / 60), durM = item.durMin % 60;
    const durTxt = durH ? `${durH}h${durM ? ' ' + durM + 'm' : ''}` : `${durM}m`;
    return `
      <li class="dayItem${over ? ' is-over' : ''}" data-idx="${idx}">
        <span class="dayItem__time">${fmtClockInput(startOfItem)}</span>
        <span class="dayItem__label">${esc(item.label)}${item.venueCity ? `<span class="dayItem__venueTag">${esc(item.venueCity)}</span>` : ''}</span>
        <span class="dayItem__dur">
          <button class="dayItem__durBtn" type="button" data-d="-15" aria-label="-15min">−</button>
          <b>${durTxt}</b>
          <button class="dayItem__durBtn" type="button" data-d="15" aria-label="+15min">+</button>
        </span>
        <span class="dayItem__left">${fmtLeft(remainingAfter)} ${t('left')}</span>
        <span class="dayItem__move">
          <button type="button" data-move="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" data-move="down" ${idx === plan.length - 1 ? 'disabled' : ''}>↓</button>
        </span>
        <button class="dayItem__remove" type="button" data-remove aria-label="remove">×</button>
      </li>`;
  }).join('');
}

function renderSavedDays() {
  const days = loadSavedDays();
  savedDaysList.innerHTML = days.map(d => {
    const mins = d.items.reduce((s, i) => s + i.durMin, 0);
    const h = Math.floor(mins / 60), m = mins % 60;
    return `
      <div class="savedDay" data-id="${d.id}">
        <div class="savedDay__info">
          <b>${esc(d.name)}</b>
          <span>${d.items.length}${t('stops')} · ${h}h${m ? ' ' + m + 'm' : ''}</span>
        </div>
        <div class="savedDay__acts">
          <button type="button" data-act="load">${t('load')}</button>
          <button type="button" data-act="map">${t('map')}</button>
          <button type="button" data-act="delete">${t('del')}</button>
        </div>
      </div>`;
  }).join('');
}

function renderAll() {
  renderBudget();
  renderDayList();
  renderSavedDays();
  renderSuggestPanel();
}

/* ── Map 화면 ──────────────────────────────── */
let leafletMap = null, leafletLayer = null;
function ensureMap() {
  if (leafletMap || typeof L === 'undefined') return leafletMap;
  leafletMap = L.map('leafletMap', { scrollWheelZoom: true }).setView([20, 0], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors', maxZoom: 19,
  }).addTo(leafletMap);
  leafletLayer = L.layerGroup().addTo(leafletMap);
  return leafletMap;
}

function haversineKm(a, b) {
  const R = 6371, toRad = d => d * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}
function approxTravelMin(km) {
  return km <= 1.5 ? Math.max(1, Math.round(km / 4.5 * 60)) : Math.round(km / 20 * 60) + 8;
}

function renderMap() {
  const map = ensureMap();
  const mapList = $('#mapList');
  const geo = plan.filter(i => typeof i.lat === 'number' && typeof i.lng === 'number');

  if (!map) { mapList.innerHTML = `<li class="mapShell__empty">${esc(t('mapEmpty'))}</li>`; return; }
  leafletLayer.clearLayers();

  if (!geo.length) {
    mapList.innerHTML = `<li class="mapShell__empty">${esc(t('mapEmpty'))}</li>`;
    map.setView([20, 0], 2);
    requestAnimationFrame(() => map.invalidateSize());
    return;
  }

  const rows = [];
  geo.forEach((item, i) => {
    L.circleMarker([item.lat, item.lng], {
      radius: 9, color: '#fff', weight: 2, fillColor: '#141820', fillOpacity: 1,
    }).addTo(leafletLayer).bindPopup(`<b>${i + 1}. ${esc(item.label)}</b>`);

    rows.push(`
      <li class="mapItem">
        <span class="mapItem__n">${i + 1}</span>
        <span class="mapItem__body"><b>${esc(item.label)}</b>${item.venueCity ? `<span>${esc(item.venueCity)}</span>` : ''}</span>
      </li>`);

    if (i < geo.length - 1) {
      const km = haversineKm(item, geo[i + 1]);
      const mins = approxTravelMin(km);
      const mode = km <= 1.5 ? t('walk') : t('transit');
      rows.push(`<li class="mapShell__gap">~${mins} min · ${mode} (${km.toFixed(1)}km)</li>`);
    }
  });

  if (geo.length > 1) {
    L.polyline(geo.map(i => [i.lat, i.lng]), {
      color: '#141820', weight: 3, opacity: .55, dashArray: '2 8',
    }).addTo(leafletLayer);
  }

  mapList.innerHTML = rows.join('');
  const bounds = L.latLngBounds(geo.map(i => [i.lat, i.lng]));
  map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
  requestAnimationFrame(() => map.invalidateSize());
}

/* ── 탭 전환 ───────────────────────────────── */
function switchTab(name) {
  Object.entries(views).forEach(([k, el]) => el.classList.toggle('is-active', k === name));
  tabnav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.view === name));
  if (name === 'map') renderMap();
}

tabnav.addEventListener('click', e => {
  const b = e.target.closest('button[data-view]');
  if (b) switchTab(b.dataset.view);
});

/* ── 장소 하나를 하루에 추가/제거 (Explore, 추천 패널 공용) ── */
function addVenueInternal(stop, cityKr) {
  const idx = plan.findIndex(i => i.venueKey === stop.name);
  if (idx >= 0) { plan.splice(idx, 1); renderAll(); return false; }
  plan.push({
    id: uid(), label: stop.name, durMin: 90,
    lat: stop.lat, lng: stop.lng, venueKey: stop.name, venueCity: cityKr,
  });
  renderAll();
  return true;
}

/* ── 팔레트: 카테고리 클릭 → 추천 패널 토글 / 휴식·이동·직접추가는 바로 추가 ── */
paletteGrid.addEventListener('click', e => {
  const b = e.target.closest('button[data-key]');
  if (!b) return;
  const a = ACTIVITIES.find(x => x.key === b.dataset.key);
  if (!a) return;

  if (!a.category) {
    let label = a.label[lang];
    if (a.key === 'custom') {
      const val = prompt(t('customPrompt'), '');
      if (val === null) return;
      label = val.trim() || t('customDefault');
    }
    plan.push({ id: uid(), label, durMin: a.durMin, lat: null, lng: null });
    renderAll();
    return;
  }
  suggestKey = (suggestKey === a.key) ? null : a.key;
  renderSuggestPanel();
});

paletteSuggest.addEventListener('click', e => {
  const cityBtn = e.target.closest('[data-city]');
  if (cityBtn) {
    suggestCity = (typeof CITIES !== 'undefined' ? CITIES : []).find(c => c.id === cityBtn.dataset.city) || suggestCity;
    renderSuggestPanel();
    return;
  }
  if (e.target.closest('[data-close]')) { suggestKey = null; renderSuggestPanel(); return; }

  const venueBtn = e.target.closest('[data-add-venue]');
  if (venueBtn) {
    const stop = venuesFor(suggestCity, suggestKey).find(v => v.name === venueBtn.dataset.addVenue);
    if (stop) addVenueInternal(stop, suggestCity.kr);
    return;
  }
  if (e.target.closest('[data-add-generic]')) {
    const a = ACTIVITIES.find(x => x.key === suggestKey);
    plan.push({ id: uid(), label: a.label[lang], durMin: a.durMin, lat: null, lng: null });
    suggestKey = null;
    renderAll();
  }
});

/* ── 하루 목록: 시간 조절 · 순서 변경 · 삭제 ── */
dayListItems.addEventListener('click', e => {
  const li = e.target.closest('.dayItem');
  if (!li) return;
  const idx = +li.dataset.idx;

  const durBtn = e.target.closest('.dayItem__durBtn');
  if (durBtn) {
    plan[idx].durMin = Math.max(15, plan[idx].durMin + (+durBtn.dataset.d));
    renderAll();
    return;
  }
  const moveBtn = e.target.closest('[data-move]');
  if (moveBtn) {
    const dir = moveBtn.dataset.move === 'up' ? -1 : 1;
    const j = idx + dir;
    if (j < 0 || j >= plan.length) return;
    [plan[idx], plan[j]] = [plan[j], plan[idx]];
    renderAll();
    return;
  }
  if (e.target.closest('[data-remove]')) {
    plan.splice(idx, 1);
    renderAll();
  }
});

startTimeInput.addEventListener('change', () => {
  const [hh, mm] = startTimeInput.value.split(':').map(Number);
  if (!Number.isNaN(hh)) startH = hh + (mm || 0) / 60;
  renderAll();
});

/* ── 저장 / 초기화 / 지도에서 보기 ─────────── */
$('#saveDayBtn').addEventListener('click', () => {
  if (!plan.length) return;
  const name = prompt(t('savePrompt'), t('saveDefault'));
  if (name === null) return;
  const days = loadSavedDays();
  days.unshift({ id: uid(), name: name.trim() || t('saveDefault'), startH, items: plan.map(i => ({ ...i })), savedAt: Date.now() });
  persistSavedDays(days);
  renderSavedDays();
});

$('#clearDayBtn').addEventListener('click', () => {
  if (!plan.length) return;
  if (!confirm(t('clearConfirm'))) return;
  plan = [];
  renderAll();
});

$('#viewOnMapBtn').addEventListener('click', () => switchTab('map'));

savedDaysList.addEventListener('click', e => {
  const card = e.target.closest('.savedDay');
  if (!card) return;
  const act = e.target.closest('button')?.dataset.act;
  if (!act) return;
  const days = loadSavedDays();
  const day = days.find(d => d.id === card.dataset.id);
  if (!day) return;

  if (act === 'delete') {
    persistSavedDays(days.filter(d => d.id !== day.id));
    renderSavedDays();
    return;
  }
  plan = day.items.map(i => ({ ...i }));
  startH = day.startH;
  startTimeInput.value = fmtClockInput(startH);
  renderAll();
  if (act === 'map') switchTab('map');
  else switchTab('build');
});

/* ── 외부(Explore)에서 호출하는 공개 API ───── */
window.Planner = {
  addVenue: addVenueInternal,
  addRoute(city, route) {
    const n = route.stops.length;
    plan = route.stops.map((s, i) => {
      const nextH = i < n - 1 ? route.stops[i + 1].h : s.h + 1;
      const durMin = Math.max(15, Math.round((nextH - s.h) * 60));
      return { id: uid(), label: s.name, durMin, lat: s.lat, lng: s.lng, venueKey: s.name, venueCity: city.kr };
    });
    startH = route.stops[0].h;
    startTimeInput.value = fmtClockInput(startH);
    suggestCity = city;
    renderAll();
  },
  isAdded(name) { return plan.some(i => i.venueKey === name); },
  labels: { add: () => t('addVenue'), added: () => t('addVenueDone'), addRoute: () => t('addRoute'), addRouteDone: () => t('addRouteDone') },
  isExploreActive() { return views.explore.classList.contains('is-active'); },
  setContextCity(city) { suggestCity = city; renderSuggestPanel(); },
  setLang(l) { lang = l; paintStatic(); renderAll(); },
};

/* ── 시작 ──────────────────────────────────── */
paintStatic();
renderAll();

})();
