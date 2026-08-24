/* ══════════════════════════════════════════════
   If You Had 24 Hours — scroll = time engine
   스크롤 위치 → 그 순간의 시각 → 하늘색 / 해·달 위치 / 글자색
   도시(city) 안에 코스(route)가 하나 이상 있고, 코스마다 정거장(stop)이 있다.
   ══════════════════════════════════════════════ */
(() => {
'use strict';

const $  = (s, r = document) => r.querySelector(s);
const root = document.documentElement;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp  = (a, b, t) => a + (b - a) * t;
const esc   = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ── 언어 ──────────────────────────────────── */
let lang = localStorage.getItem('lang')
  || (navigator.language && navigator.language.toLowerCase().startsWith('en') ? 'en' : 'ko');

/* 데이터의 {ko,en} 필드에서 현재 언어 값을 꺼낸다. 순수 문자열/배열이면 그대로 통과. */
const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.ko ?? v.en) : v;

const UI = {
  ko: {
    lead: '오늘 하루를 보낼 도시를 고르세요.<br>스크롤을 내리는 만큼 시간이 흐르고, <br class="br-mobile">하늘도 같이 바뀝니다.',
    scroll: 'SCROLL',
    routeQ: city => `오늘, ${city.kr}에서는 어떤 하루를 보내볼까요?`,
    outroTitle: '하루가 끝났어요.',
    outroMulti: (city, r) => `${esc(city.kr)}의 ${esc(t(r.label))} 코스가 끝났습니다.<br>내일 또 만나요.`,
    outroSingle: city => `${esc(city.kr)}에서의 하루가 끝났습니다.<br>내일 또 만나요.`,
    again: '↑ 처음부터 다시',
    other: '다른 도시 고르기',
  },
  en: {
    lead: 'Pick a city for today.<br>Scroll down, and time moves with you — <br class="br-mobile">the sky shifts right along with it.',
    scroll: 'SCROLL',
    routeQ: city => `What kind of day in ${city.name}?`,
    outroTitle: 'The day is over.',
    outroMulti: (city, r) => `Your ${esc(t(r.label))} day in ${esc(city.name)} is done.<br>See you tomorrow.`,
    outroSingle: city => `Your day in ${esc(city.name)} is done.<br>See you tomorrow.`,
    again: '↑ Start Over',
    other: 'Choose Another City',
  },
};

/* ── 색 유틸 ───────────────────────────────── */
const hex2rgb = h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const css = c => c.length > 3
  ? `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${c[3].toFixed(3)})`
  : `rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;

/* ── 시간대별 하늘 키프레임 ─────────────────
   c: [상단, 중단, 지평선]  n: 밤 정도(0=한낮, 1=한밤) */
const SKY = [
  { h: 0,    c: ['#080c1e','#0e1430','#161c3c'], n: 1   },
  { h: 4,    c: ['#0d152e','#1a2148','#282a52'], n: 1   },
  { h: 5.5,  c: ['#26306a','#584a7c','#ad718c'], n: .85 },
  { h: 6.5,  c: ['#5c80b8','#e59b7d','#f4c390'], n: .26 },
  { h: 8,    c: ['#7fb2e0','#bcd8f0','#f2e6d4'], n: 0   },
  { h: 11,   c: ['#4a9be0','#8fc6ef','#dcedfa'], n: 0   },
  { h: 14,   c: ['#2f8ad8','#77bdec','#d2e9f8'], n: 0   },
  { h: 16.5, c: ['#3f92cf','#8fb9d8','#f1d7b4'], n: .06 },
  { h: 18.5, c: ['#3a4e8c','#c4627c','#f19b5e'], n: .42 },
  { h: 19.5, c: ['#232a5c','#7c4072','#d26860'], n: .78 },
  { h: 21,   c: ['#101636','#28224e','#4a2f52'], n: .96 },
  { h: 23,   c: ['#080d20','#101634','#181d3c'], n: 1   },
  { h: 24,   c: ['#080c1e','#0e1430','#161c3c'], n: 1   },
].map(k => ({ ...k, c: k.c.map(hex2rgb) }));

function skyAt(t) {
  let i = 0;
  while (i < SKY.length - 2 && t > SKY[i + 1].h) i++;
  const a = SKY[i], b = SKY[i + 1];
  const p = clamp((t - a.h) / (b.h - a.h), 0, 1);
  return { c: a.c.map((col, j) => mix(col, b.c[j], p)), n: lerp(a.n, b.n, p) };
}

/* 낮 ↔ 밤 두 세트를 밤 정도로 섞어 쓴다 */
const PAL = {
  ink:      [[ 18, 22, 32,1  ], [238,243,255,1  ]],
  inkDim:   [[ 20, 24, 32, .62], [226,233,252, .66]],
  inkFaint: [[ 20, 24, 32, .34], [220,230,255, .40]],
  cardBg:   [[255,255,255, .50], [ 14, 19, 42, .50]],
  cardBr:   [[255,255,255, .72], [255,255,255, .15]],
  chipBg:   [[255,255,255, .42], [255,255,255, .09]],
  chipBr:   [[255,255,255, .60], [255,255,255, .16]],
  silBack:  [[157,185,210     ], [ 16, 23, 51     ]],
  silFront: [[106,138,168     ], [  7, 11, 24     ]],
};

/* ── 해 / 달 궤도 ──────────────────────────── */
const SUN  = { disc: '#fff3cf', glow: 'rgba(255,226,150,.50)' };
const MOON = { disc: '#eef2ff', glow: 'rgba(186,206,255,.30)' };

function celestial(t) {
  const tt = ((t % 24) + 24) % 24;
  let sun, p;
  if (tt >= 5 && tt <= 19.5) {           // 해: 05:00 → 19:30
    sun = true;  p = (tt - 5) / 14.5;
  } else {                                // 달: 19:30 → 05:00
    sun = false; p = ((tt < 5 ? tt + 24 : tt) - 19.5) / 9.5;
  }
  p = clamp(p, 0, 1);
  return {
    sun,
    x: 8 + p * 84,                        // 좌 → 우
    y: 84 - Math.sin(p * Math.PI) * 68,   // 지평선 → 정점 → 지평선
    op: clamp(Math.sin(p * Math.PI) * 4.5, 0, 1),
  };
}

/* ── 시드 난수 (도시마다 다른 스카이라인) ──── */
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng  = seed => { let s = seed >>> 0; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; };

const W = 1600, H = 300;

function buildings(rand, cls, [loH, hiH], [loW, hiW], windows) {
  let out = '', x = -30;
  while (x < W + 20) {
    const w = loW + rand() * (hiW - loW);
    const h = loH + rand() * (hiH - loH);
    const y = H - h;
    out += `<rect class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`;

    const r = rand();
    if (r < .2) {                                     // 옥탑
      const tw = w * .42;
      out += `<rect class="${cls}" x="${(x + (w - tw) / 2).toFixed(1)}" y="${(y - 18).toFixed(1)}" width="${tw.toFixed(1)}" height="18"/>`;
    } else if (r < .32) {                             // 안테나
      out += `<rect class="${cls}" x="${(x + w / 2 - 1.2).toFixed(1)}" y="${(y - 30).toFixed(1)}" width="2.4" height="30"/>`;
    }

    if (windows) {
      for (let wy = y + 12; wy < H - 10; wy += 15)
        for (let wx = x + 8; wx < x + w - 10; wx += 13)
          if (rand() < .46) out += `<rect class="win" x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="4.5" height="6"/>`;
    }
    x += w + rand() * 12 - 3;
  }
  return out;
}

function skylineFor(id) {
  const rand = rng(hash(id));
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">`
       + `<g>${buildings(rand, 'back',  [110, 235], [46, 118], false)}</g>`
       + `<g>${buildings(rand, 'front', [ 55, 155], [52, 130], true )}</g>`
       + `</svg>`;
}

/* ── 별 · 구름 ─────────────────────────────── */
function scatter() {
  const stars = [];
  const r = rng(20240824);
  for (let i = 0; i < 170; i++) {
    const s = (.9 + r() * 1.6).toFixed(2);
    stars.push(`<i style="left:${(r()*100).toFixed(2)}%;top:${(r()*76).toFixed(2)}%;width:${s}px;height:${s}px;--dur:${(2.5+r()*4).toFixed(1)}s;--del:-${(r()*6).toFixed(1)}s"></i>`);
  }
  $('#stars').innerHTML = stars.join('');

  const clouds = [];
  for (let i = 0; i < 6; i++) {
    const w = 180 + r() * 280, h = 46 + r() * 70;
    clouds.push(`<i style="width:${w|0}px;height:${h|0}px;top:${(4+r()*44).toFixed(1)}%;left:0;--dur:${(120+r()*160)|0}s;--del:-${(r()*260)|0}s"></i>`);
  }
  $('#clouds').innerHTML = clouds.join('');
}

/* ── 렌더 ──────────────────────────────────── */
const fmt = h => {
  const t = ((h % 24) + 24) % 24;
  const hh = Math.floor(t + 1e-9), mm = Math.round((t - hh) * 60);
  return `${String(mm === 60 ? hh + 1 : hh).padStart(2,'0')}:${String(mm === 60 ? 0 : mm).padStart(2,'0')}`;
};

const timeline    = $('#timeline');
const picker      = $('#picker');
const routewrap   = $('#routewrap');
const routePicker = $('#routePicker');
const main        = $('#main');

let city = CITIES[0], route = city.routes[0], stops = [], centers = [], io = null;

function buildPicker() {
  picker.innerHTML = CITIES.map(c =>
    `<button type="button" data-id="${c.id}" aria-current="${c.id === city.id}"><b>${esc(c.name)}</b><i>${esc(c.kr)}</i></button>`
  ).join('');
}

function buildRoutePicker() {
  const multi = city.routes.length > 1;
  routewrap.classList.toggle('is-hidden', !multi);
  if (!multi) { routePicker.innerHTML = ''; return; }

  $('#routewrapLabel').textContent = UI[lang].routeQ(city);
  routePicker.innerHTML = city.routes.map(r =>
    `<button type="button" data-id="${r.id}" aria-current="${r.id === route.id}">${esc(t(r.label))}</button>`
  ).join('');
}

function renderContent() {
  const multi = city.routes.length > 1;

  $('#tcName').textContent  = city.name.toUpperCase();
  $('#tcKr').textContent    = lang === 'ko' ? `${city.kr} · ${t(city.country)}` : `${city.name} · ${t(city.country)}`;
  $('#tcRoute').textContent = multi ? `${t(route.label)} · ${t(route.hint)}` : '';
  $('#tcTag').textContent   = t(route.tagline);
  $('#barCity').textContent = city.name;
  $('#barKr').textContent   = city.kr;
  $('#barRoute').textContent = multi ? t(route.label) : '';
  $('#outroLead').innerHTML = multi ? UI[lang].outroMulti(city, route) : UI[lang].outroSingle(city);

  const n = route.stops.length;
  const P = window.Planner;
  timeline.innerHTML = route.stops.map((s, i) => {
    const added = P?.isAdded(s.name);
    const addTxt = P ? (added ? P.labels.added() : P.labels.add()) : '';
    return `
    <article class="stop${i % 2 ? ' stop--r' : ''}">
      <div class="stop__card">
        <div class="stop__head">
          <p class="stop__time">${fmt(s.h)}</p>
          <p class="stop__idx">STOP ${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}</p>
        </div>
        <h3 class="stop__name">${esc(s.name)}</h3>
        <p class="stop__kr">${esc(s.kr)}</p>
        <p class="stop__desc">${esc(t(s.desc))}</p>
        <div class="stop__tags">${t(s.tags).map(tag => `<span>${esc(tag)}</span>`).join('')}</div>
        <p class="stop__tip">${esc(t(s.tip))}</p>
        <button class="stop__add${added ? ' is-added' : ''}" type="button" data-idx="${i}">${esc(addTxt)}</button>
      </div>
      <div class="stop__node" aria-hidden="true">${String(i+1).padStart(2,'0')}</div>
    </article>`;
  }).join('');

  const addRouteBtn = $('#addRouteBtn');
  if (addRouteBtn && P) addRouteBtn.textContent = P.labels.addRoute();

  $('#skyline').innerHTML = skylineFor(city.id);

  stops = [...timeline.querySelectorAll('.stop')];
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('is-in')),
                                { rootMargin: '-12% 0px -12% 0px' });
  stops.forEach(el => io.observe(el));

  measure();
}

/* 언어와 무관한 정적 UI 문구 + 언어에 따라 달라지는 콘텐츠를 함께 갱신 */
const langToggle = $('#langToggle');
function applyLang() {
  document.documentElement.lang = lang;
  langToggle.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.lang === lang));
  $('#heroLead').innerHTML = UI[lang].lead;
  $('#scrollLabel').textContent = UI[lang].scroll;
  $('#outroTitle').textContent = UI[lang].outroTitle;
  $('#again').textContent = UI[lang].again;
  $('#other').textContent = UI[lang].other;
  window.Planner?.setLang(lang); // renderContent()가 P.labels.*()를 읽으므로 먼저 갱신해야 한다
  buildRoutePicker();
  renderContent();
}

function setLang(l) {
  if (l === lang) return;
  lang = l;
  localStorage.setItem('lang', l);
  applyLang();
}

langToggle.addEventListener('click', e => {
  const b = e.target.closest('button[data-lang]');
  if (b) setLang(b.dataset.lang);
});

/* city만 바꾸고(기본 코스로) 화면은 아직 갱신하지 않는 내부 헬퍼 */
function selectCity(id) {
  city  = CITIES.find(c => c.id === id) || CITIES[0];
  route = city.routes[0];
  picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.id === city.id));
  buildRoutePicker();
  renderContent();
  window.Planner?.setContextCity(city);
}

function selectRoute(id) {
  route = city.routes.find(r => r.id === id) || city.routes[0];
  routePicker.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.id === route.id));
  renderContent();
}

function measure() {
  const y = window.scrollY;
  centers = stops.map(el => { const r = el.getBoundingClientRect(); return r.top + y + r.height / 2; });
}

/* ── 스크롤 → 시각 ─────────────────────────── */
function timeAt(focus) {
  const T = route.stops.map(s => s.h);
  if (!centers.length) return T[0] ?? 8;

  if (focus <= centers[0])
    return lerp(T[0] - 2.2, T[0], clamp(focus / Math.max(centers[0], 1), 0, 1));

  for (let i = 0; i < centers.length - 1; i++)
    if (focus <= centers[i + 1])
      return lerp(T[i], T[i + 1], (focus - centers[i]) / (centers[i + 1] - centers[i]));

  const end = document.body.scrollHeight - innerHeight * .5;
  const last = centers[centers.length - 1];
  return lerp(T[T.length - 1], 25.6, clamp((focus - last) / Math.max(end - last, 1), 0, 1));
}

/* ── 페인트 ────────────────────────────────── */
const bar = $('#bar'), clockEl = $('#clock'), progEl = $('#progress'), cel = $('#celestial');
let lastY = -1;

function paint() {
  const y = scrollY;
  const t = timeAt(y + innerHeight * .5);
  const s = skyAt(((t % 24) + 24) % 24);
  const n = s.n;
  const S = root.style;

  S.setProperty('--sky-1', css(s.c[0]));
  S.setProperty('--sky-2', css(s.c[1]));
  S.setProperty('--sky-3', css(s.c[2]));
  S.setProperty('--night', n.toFixed(3));
  S.setProperty('--win',   (Math.pow(n, 1.6) * .92).toFixed(3));

  for (const k in PAL) {
    const v = css(mix(PAL[k][0], PAL[k][1], n));
    S.setProperty('--' + k.replace(/[A-Z]/g, m => '-' + m.toLowerCase()), v);
  }

  const c = celestial(t);
  cel.style.left = c.x + '%';
  cel.style.top  = c.y + '%';
  cel.style.opacity = c.op;
  cel.style.setProperty('--disc',     c.sun ? SUN.disc : MOON.disc);
  cel.style.setProperty('--discGlow', c.sun ? SUN.glow : MOON.glow);

  clockEl.textContent = fmt(t);
  progEl.style.width = (clamp(y / Math.max(document.body.scrollHeight - innerHeight, 1), 0, 1) * 100) + '%';
  bar.classList.toggle('is-on', y > innerHeight * .55);
}

function tick() {
  const exploreActive = window.Planner ? window.Planner.isExploreActive() : true;
  if (exploreActive && scrollY !== lastY) { lastY = scrollY; paint(); }
  requestAnimationFrame(tick);
}

/* ── 조작 ──────────────────────────────────── */
const goto = el => window.scrollTo({ top: Math.max(el.offsetTop - 30, 0), behavior: 'smooth' });

function jumpTo(fn) {
  main.classList.add('swap');
  setTimeout(() => {
    fn();
    window.scrollTo({ top: Math.max($('#titlecard').offsetTop - 30, 0), behavior: 'auto' });
    measure(); lastY = -1; paint();
    main.classList.remove('swap');
  }, 340);
}

picker.addEventListener('click', e => {
  const b = e.target.closest('button[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  const target = CITIES.find(c => c.id === id);
  const multi = target && target.routes.length > 1;

  if (id === city.id) return multi ? goto(routewrap) : goto($('#titlecard'));

  if (multi) { selectCity(id); goto(routewrap); }
  else jumpTo(() => selectCity(id));
});

routePicker.addEventListener('click', e => {
  const b = e.target.closest('button[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  if (id === route.id) return goto($('#titlecard'));
  jumpTo(() => selectRoute(id));
});

$('#home').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
$('#again').addEventListener('click', () => goto($('#titlecard')));
$('#other').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── "+ 내 하루에 추가" (Explore → Build로 실제 장소를 실어 나른다) ── */
timeline.addEventListener('click', e => {
  const b = e.target.closest('.stop__add');
  if (!b || !window.Planner) return;
  const stop = route.stops[+b.dataset.idx];
  const added = window.Planner.addVenue(stop, city.kr);
  b.classList.toggle('is-added', added);
  b.textContent = added ? window.Planner.labels.added() : window.Planner.labels.add();
});

$('#addRouteBtn').addEventListener('click', () => {
  if (!window.Planner) return;
  window.Planner.addRoute(city, route);
  const btn = $('#addRouteBtn');
  btn.classList.add('is-added');
  btn.textContent = window.Planner.labels.addRouteDone();
  renderContent(); // stop__add 버튼들의 is-added 상태도 함께 갱신
});

let rt;
addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { measure(); lastY = -1; }, 120); });
addEventListener('load', () => { measure(); lastY = -1; });

/* ── 네온 타이틀 ────────────────────────────
   Bebas Neue(구글 폰트)가 실제로 교체 적용된 뒤에 깜빡임을 시작해야
   깜빡이는 도중 폰트가 바뀌며 어색해지는 걸 막는다. 폰트 로딩이 오래
   걸리거나 Font Loading API가 없는 경우를 대비해 안전장치 타이머도 둔다. */
function armNeon() {
  const el = $('.hero__title span');
  if (!el) return;
  const fire = () => el.classList.add('flicker');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fire, fire);
  else fire();
  setTimeout(fire, 1800);
}

/* ── 시작 ──────────────────────────────────── */
scatter();
armNeon();
buildPicker();
applyLang();
paint();
tick();

})();
