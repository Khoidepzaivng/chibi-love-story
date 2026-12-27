// Generates index.html + STORYBOARD.md for the Chibi Love Story.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHARS, TIMING, STORY, CAMERA, COLORS, BACKGROUND, KEYFRAMES, EDUCATIONAL, MOOD } from './data.mjs';
import { circle, pointyEar, catEar, foxEar, nose, whiskers, sparklingEyes, blush, mouth_happy, mouth_surprised, mouth_embarrassed, heartShape, flowerPin, hanbokCollar, buildStreet, buildBlossomTree, nightSky, softLighting, fullMoon, kawaiiStars, cherryPetal, toiletSign } from './parts.mjs';
import { readFile as readCss } from 'node:fs/promises';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r3 = (n) => Math.round(n * 1000) / 1000;
const pad = (n) => String(n).padStart(2, '0');

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20261227);

// ================= world =================
const LAMP_COLORS = ['#FFE9A6', '#FF8FB3', '#6FE0C2', '#FFD21F', '#A98BFF', '#7CC6F2'];
const FLAG_COLORS = ['#FF7A45', '#FFD21F', '#6FE0C2', '#FF8FB3', '#A98BFF', '#7CC6F2', '#D9364F'];

function quad(p0, c, p2, t) {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]];
}

function swagPoints(x0, y0, x1, y1, sag) {
  const c = [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 2];
  return { c, p0: [x0, y0], p2: [x1, y1] };
}

function buildStars() {
  let html = '';
  for (let i = 0; i < 60; i++) { // 60 stars for 60s
    const x = Math.round(rnd() * 1080);
    const y = Math.round(rnd() * 1240);
    const s = r3(1.5 + rnd() * 3);
    const op = r3(0.5 + rnd() * 0.5);
    const cls = ['sw-a', 'sw-b', 'sw-c'][i % 3];
    html += `<i class="star ${cls}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${op}"></i>`;
  }
  return html;
}

function buildBunting() {
  const wires = [
    swagPoints(-40, 92, 540, 152, 96),
    swagPoints(540, 152, 1120, 82, 92),
    swagPoints(-40, 296, 540, 356, 78),
    swagPoints(540, 356, 1120, 316, 76),
  ];
  let paths = '';
  let flags = '';
  let ci = 0;
  wires.forEach((w, wi) => {
    paths += `<path d="M ${w.p0[0]} ${w.p0[1]} Q ${w.c[0]} ${w.c[1]} ${w.p2[0]} ${w.p2[1]}" fill="none" stroke="#0A1138" stroke-width="5" stroke-linecap="round"/>`;
    const n = wi < 2 ? 7 : 8;
    const drop = wi < 2 ? 82 : 68;
    for (let k = 0; k < n; k++) {
      const t0 = 0.04 + (k / n) * 0.94;
      const t1 = t0 + (0.94 / n) * 0.86;
      const tm = (t0 + t1) / 2;
      const a = quad(w.p0, w.c, w.p2, t0);
      const b = quad(w.p0, w.c, w.p2, t1);
      const m = quad(w.p0, w.c, w.p2, tm);
      const col = FLAG_COLORS[ci++ % FLAG_COLORS.length];
      flags += `<polygon points="${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} ${m[0].toFixed(1)},${(m[1] + drop).toFixed(1)}" fill="${col}" stroke="rgba(6,8,14,.55)" stroke-width="3"/>`;
    }
  });
  return `<svg class="bunting" viewBox="0 0 1080 520" aria-hidden="true" data-layout-allow-overflow>${paths}${flags}</svg>`;
}

function buildSkyline() {
  // Simple skyline for Seoul street
  let html = '';
  // Buildings
  const buildingWidths = [60, 80, 50, 90, 70, 85, 65, 95, 55, 75];
  const buildingHeights = [200, 280, 180, 320, 220, 290, 190, 350, 170, 260];
  const winCols = ['#FFD21F', '#FFD21F', '#FFE9A6', '#6FE0C2', '#FF8FB3', '#7CC6F2'];
  buildingWidths.forEach((w, bi) => {
    const h = buildingHeights[bi];
    const cols = Math.floor((w - 12) / 20);
    const rows = Math.floor((h - 20) / 34);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (rnd() < 0.35) continue;
        const col = winCols[Math.floor(rnd() * winCols.length)];
        const left = 8 + c * 20 + (w - 12 - cols * 20) / 2;
        html += `<div class="bld" style="width:${w}px;height:${h}px"><i class="win" style="left:${left.toFixed(1)}px;top:${18 + r * 34}px;width:15px;height:26px;--wc:${col}"></i></div>`;
      }
    }
    html += `<div class="bld" style="width:${w}px;height:${h}px"></div>`;
  });
  return html;
}

const worldHtml = `
<div class="world" aria-hidden="true">
  ${nightSky()}
  ${buildStreet()}
  ${buildSkyline()}
  ${buildBlossomTree(400, 500)}
  ${buildBlossomTree(800, 450)}
  ${buildBlossomTree(200, 480)}
  ${fullMoon(950, 120, 50)}
  ${softLighting()}
  ${kawaiiStars()}
  ${cherryPetal(300, 300)}
  ${cherryPetal(700, 350)}
  ${cherryPetal(500, 400)}
  <div class="bunting" data-layout-allow-overflow aria-hidden="true"></div>
</div>`;

// ================= schedule =================
const scenes = [];
let t = 0;

// Segment 1: Haneul walks (0-5s)
scenes.push({ kind: 'intro', id: 'intro', start: 0, dur: TIMING.walk, character: 'haneul', action: 'walk', title: 'Haneul walks happily' });
t += TIMING.walk;

// Segment 2: Fox approaches (5-18s)
scenes.push({ kind: 'bill', id: 'bill-fox', start: t, dur: TIMING.fox_approach, title: 'Fox boy approaches in slow motion' });
t += TIMING.fox_approach;

// Segment 3: Hand reach and confusion (18-30s)
scenes.push({ kind: 'card', id: 'card-hand', start: t, dur: TIMING.hand_reach, title: 'Hand reach and confused fox' });
t += TIMING.hand_reach;

// Segment 4: Grandma enters (30-42s)
scenes.push({ kind: 'bill', id: 'bill-grandma', start: t, dur: TIMING.grandma_entrance, title: 'Grandma enters and laughs' });
t += TIMING.grandma_entrance;

// Segment 5: Recovery and education (42-55s)
scenes.push({ kind: 'card', id: 'card-recovery', start: t, dur: TIMING.recovery, title: 'Haneul recovers and educates' });
t += TIMING.recovery;

// Segment 6: Ending (55-60s)
scenes.push({ kind: 'cta', id: 'ending', start: t, dur: TIMING.ending, title: 'Close-up ending' });
t += TIMING.ending;

const TOTAL = r3(t);

// ================= helpers =================
const BALLOON_COLORS = ['#FF8FB3', '#FFD21F', '#6FE0C2', '#A98BFF', '#FF7A45', '#7CC6F2'];
const CHARS_CYCLE = ['haneul', 'fox', 'grandma'];
let cardCounter = 0;

// Intro scene HTML
function introHtml(sc) {
  const { character, action } = sc;
  const haneulHtml = `
    <div class="scene scene-intro" id="s-${sc.id}" data-kind="intro" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
      <div class="stage">
        <div class="intro-logo"><img src="assets/logo.jpg" alt="Chibi Love Story" /></div>
        <div class="ch-slot left">${circle(60, 60, 30, '#FFD1DC')}</div>
        <div class="ch-slot right">${circle(60, 60, 30, '#FFD1DC')}</div>
        <h2 class="bill-title">Haneul walks happily</h2>
        <p class="bill-sub">Seoul street, cherry blossoms, pastel colors</p>
      </div>
      <div class="caps">${introCaps().join('')}</div>
    </div>`;
  return haneulHtml;
}

// Card scene HTML
function cardHtml(sc) {
  const { group: g, item: it, idx, n } = sc;
  const k = cardCounter++;
  const tilt = k % 2 === 0 ? 'l' : 'r';
  const side = tilt === 'l' ? 'right' : 'left';
  const who = CHARS_CYCLE[k % CHARS_CYCLE.length];
  return `<section class="clip scene scene-card tilt-${tilt}" id="s-${sc.id}" data-kind="card" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1"${tilt === 'r' ? ' data-flip="1"' : ''}>
  <div class="stage">
    <div class="cat-pill"><span class="cat-no">MỤC ${g.no}</span><span class="cat-name">${esc(g.billTitle.replace('\n', ' '))}</span><span class="cat-count">${pad(idx + 1)}/${pad(n)}</span></div>
    <div class="ch-slot ch-slot-${side}">${circle(30, 30, 20, '#FFD1DC')}</div>
    <div class="balloon-slot" style="left:14px;top:262px">${blush(30, 20, 15, '#FF69B4')}</div>
    <div class="card-wrap"><div class="card-pop">${circle(40, 50, 25, '#FFD1DC')}</div></div>
  </div>
  <div class="caps">${cardCaps({ at: 0.44, text: it.cap })}</div>
</section>`;
}

// CTA scene HTML
function ctaHtml(sc) {
  return `<section class="clip scene scene-cta" id="s-${sc.id}" data-kind="cta" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="balloon-slot cta-b1">${blush('#FF8FB3', 0, 0, 112, 4)}</div>
    <div class="balloon-slot cta-b2">${blush('#FFD21F', 0, 0, 92, 5)}</div>
    <div class="balloon-slot cta-b3">${blush('#6FE0C2', 0, 0, 104, 6)}</div>
    <div class="balloon-slot cta-b4">${blush('#A98BFF', 0, 0, 88, 7)}</div>
    <div class="cta-chars">${['haneul', 'fox', 'grandma'].map(w => circle(20, 20, 15, '#FFD1DC')).join('')}</div>
    <div class="confetti-field" data-at="1.02" style="top:62%"></div>
    <div class="confetti-field" data-at="4.3" style="top:62%"></div>
    <div class="cta-logo"><img src="assets/logo.jpg" alt="Chibi Love Story" /></div>
    <div class="cta-channel">Haneul</div>
    <div class="cta-shop">Chibi Love Story</div>
    <div class="cta-btn-wrap"><div class="cta-btn">Aww</div></div>
    <div class="cta-sub">Cute classroom moments</div>
  </div>
  <div class="caps">${['Aww'].map(capHtml).join('')}</div>
</section>`;
}

const sceneHtml = scenes.map((sc) => {
  if (sc.kind === 'intro') return introHtml(sc);
  if (sc.kind === 'bill') return billHtml(sc);
  if (sc.kind === 'card') return cardHtml(sc);
  return ctaHtml(sc);
}).join('\n');

// ================= assemble index.html =================
await mkdir(join(ROOT, 'assets', 'vendor'), { recursive: true });
const gsapPath = join(ROOT, 'assets', 'vendor', 'gsap.min.js');
if (!existsSync(gsapPath)) {
  const r = await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js');
  if (!r.ok) throw new Error('gsap download failed: ' + r.status);
  await writeFile(gsapPath, Buffer.from(await r.arrayBuffer()));
  console.log('downloaded gsap.min.js');
}

// Fonts CSS - inline basic font face
const fontsCss = `
@font-face {
  font-family: 'Baloo 2';
  font-style: normal;
  font-weight: 400;
  src: local('Baloo 2'), url('./assets/fonts/Baloo2-Regular.woff2') format('woff2');
}
@font-face {
  font-family: 'Baloo 2';
  font-style: normal;
  font-weight: 700;
  src: local('Baloo 2 Bold'), url('./assets/fonts/Baloo2-Bold.woff2') format('woff2');
}
`;

// Read style.css
const styleCss = await readCss(join(ROOT, 'src', 'style.css'));

// Runtime JS
const runtimeJs = await readFile(join(ROOT, 'src', 'runtime.js'), 'utf8');

// Variables for composition
const variables = [
  { id: 'title', type: 'string', label: 'Video title', default: 'Chibi Love Story' },
  { id: 'bgm', type: 'string', label: 'Background music', default: 'assets/music.wav' },
];

const html = `<!doctype html>
<html lang="vi" data-composition-variables='${JSON.stringify(variables)}'>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${esc(CHARS.haneul.name)} — ${esc(MOOD)}</title>
    <style>
${fontsCss}
${styleCss}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${worldHtml}
${sceneHtml}
      <audio id="bgm" src="${esc(variables[1].default)}" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="0.9"></audio>
    </div>
    <script src="assets/vendor/gsap.min.js"></script>
    <script>${runtimeJs}</script>
  </body>
</html>`;
await writeFile(join(ROOT, 'index.html'), html, 'utf8');
console.log('index.html written:', html.length, 'bytes; duration', TOTAL, 's; scenes', scenes.length);

// ================= STORYBOARD.md =================
const rows = [];
let fi = 0;
const f = (sc, extra) => {
  fi++;
  const id = `F${pad(fi)}`;
  rows.push({ id, start: r3(sc.start), end: r3(sc.start + sc.dur), ...extra });
};
rows.push({ meta: true, id: 'F00', start: 0, end: 0, kind: 'world', title: 'Persistent world + characters', src: 'index.html#root', blueprint: 'sine-wave-loop, ambient-glow-bloom', rules: 'soft-lighting, pastel-palette, continuous-camera', beat: 'Seoul evening, cherry blossoms, soft lighting, pastel palette; characters: Haneul cat girl, fox boy, rabbit grandma; mood: sweet-romantic-comedy' });

scenes.forEach((sc) => {
  if (sc.kind === 'intro') f(sc, { kind: 'intro', title: sc.title, src: `index.html#s-${sc.id}`, blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, kinetic-beat-slam, particle-burst', beat: `${sc.title}.` });
  else if (sc.kind === 'bill') f(sc, { kind: 'bill', title: sc.title, src: `index.html#s-${sc.id}`, blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, waterfall-entry', beat: `Mô tả:${sc.title}.` });
  else if (sc.kind === 'card') f(sc, { kind: 'card', title: sc.title, src: `index.html#s-${sc.id}`, blueprint: 'grid-card-assemble', rules: 'spring-pop-entrance, sine-wave-loop', beat: `${sc.title}.` });
  else if (sc.kind === 'combo') f(sc, { kind: 'combo', title: sc.title, src: `index.html#s-combo`, blueprint: 'dataviz-countup', rules: 'spring-pop-entrance, particle-burst, sine-wave-loop', beat: 'Thẻ đen combo: tag COMBO, tiêu đề COMBO TIẾT KIỆM, 5 dòng quyền lợi tick xanh bật so le, tem giá 250.000₫ slam cực to, ribbon TIẾT KIỆM NHẤT; confetti 2 đợt; 2 nhân vật + bóng bay.' });
  else if (sc.kind === 'advice') f(sc, { kind: 'advice', title: sc.title, src: `index.html#s-advice`, blueprint: 'grid-card-assemble', rules: 'spring-pop-entrance, waterfall-entry', beat: 'Billboard LỜI KHUYÊN: NGƯỜI MỚI? NGÂN SÁCH HẠN CHẾ?; 3 thẻ gợi ý bật so le: Lấy Good 20.000₫, Beli 10M 5.000₫, Combo 250.000₫; nhân vật Luna.' });
  else if (sc.kind === 'cta') f(sc, { kind: 'cta', title: sc.title, src: `index.html#s-cta`, blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, particle-burst, press-release-spring, sine-wave-loop', beat: 'Logo Royal Gaming to, chữ ROYAL GAMING vàng + Tờ Nhân Gear 5 Shop, nút vàng INBOX NGAY nhịp nhấn, 4 nhân vật vẫy tay, bóng bay, 2 đợt confetti; phụ đề CTA.' });
});

const sb = `---
workflow: general-video
flow: automation
storyboard: no
mode: autonomous
message: "${EDUCATIONAL.title}: ${EDUCATIONAL.message}"
aspect: 1080x1920
duration: ${TOTAL}s
fps: 30
style: frame.md (Pixar Chibi 3D)
---

# STORYBOARD — Chibi Love Story (${TOTAL}s)

Một file compositions duy nhất: \`index.html\` (root \`main\`, 1080×1920, 60s). Mỗi scene là một \`.clip\` với id \`#s-<id>\`, thời gian trong bảng dưới. Nhân vật và bối cảnh đều được tạo bằng CSS/SVG blocky ký tự approximations (không dùng asset có bản quyền Roblox/Blox Fruits).

| Frame | Thời gian | Loại | Nội dung | src |
|---|---|---|---|---|
${rows.map((r) => `| ${r.id} | ${r.start.toFixed(2)}–${r.end.toFixed(2)}s | ${r.kind} | ${String(r.title).replace(/\|/g, '/')} | \`${r.src}\` |`).join('\n')}

${rows.map((r) => `## Frame ${r.id.slice(1)} — ${r.title}

- status: built
- src: \`${r.src}\`
- kind: ${r.kind}
- time: ${r.start.toFixed(2)}–${r.end.toFixed(2)}s
- blueprint: \`${r.blueprint}\`
- rules: ${r.rules}
- beat: ${r.beat}
`).join('\n')}`;

await writeFile(join(ROOT, 'STORYBOARD.md'), sb, 'utf8');
console.log('STORYBOARD.md written:', fi, 'frames');