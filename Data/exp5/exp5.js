/* التجربة 5: التمدد الحراري الخطي — جهاز التمدد بساعة ميكرومترية رقميّة
   الطريقة: نقيس L عند 20°C، نسخّن بالبخار لحد 85°C، نقفل السخّان،
   نصفّر الساعة عند 80°C بالظبط ونحن نازلين، وبعدين ناخد القراءات وهي بتبرد.
   α = ΔL / (L × (80 − T)) */
window.LAB_DATA = window.LAB_DATA || {};
(function () {
  const css = document.createElement('style'), P = '#panel.expPanel:has(.te)';
  css.textContent =
    P + ' .row{margin-top:6px}' + P + ' .btn{padding:4px 10px}' +
    P + '.closed{width:auto}' +
    P + ':not(.closed){top:auto;bottom:64px;width:min(300px,calc(100vw - 20px));max-height:calc(100dvh - 130px)}' +
    '@media (pointer:coarse){' + P + ':not([hidden]){display:flex !important}' + P + ':not(.closed){bottom:8px;width:min(280px,44vw);max-height:calc(100dvh - 64px)}' +
    P + ' .btn{min-height:34px}}' +
    '.te .lchips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.te .lchip{padding:3px 9px;border:1.5px solid var(--ink);background:var(--paper3);font-weight:700}' +
    '.te .lchip.cur{background:var(--ink);color:var(--paper)}.te .lchip.done::after{content:" ✓"}' +
    '.te .tebig{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}' +
    '.te .tem{display:grid;place-items:center;gap:1px;padding:4px 2px;border:1.5px solid var(--ink);background:#101a14}' +
    '.te .tem span{font-size:.62rem;color:#9fb0a8;letter-spacing:.06em}' +
    '.te .tem output{font-family:var(--mono);font-size:1.15rem;font-weight:700;line-height:1.1}' +
    '.te .tem.g output{color:#7CFC9A}.te .tem.p output{color:#d9a7ff}' +
    '.te p{font-size:.8rem;line-height:1.5;margin:6px 0 0}' +
    '.te .terec{display:grid;grid-template-columns:1fr 1fr auto;gap:4px;align-items:stretch}' +
    '.te .terec input{width:100%;min-width:0;padding:4px;text-align:center;border:1.5px solid var(--ink);background:var(--paper3);font-family:var(--mono)}' +
    '.te .zero{background:#c0392b;color:#fff;font-weight:700}' +
    '.te .zero.on{background:#1d7a3f}';
  document.head.appendChild(css);
})();

window.LAB_DATA.exp5 = {
  title: { ar: 'التمدد الحراري الخطي', en: 'Linear thermal expansion' },
  formula: 'α = ΔL / (L · (T₀ − T))',
  board: { ar: 'نصفّر الساعة عند 80°C ونحن نازلين ← α = ΔL ÷ (L × (80 − T))', en: 'Zero the gauge at 80°C on the way down → α = ΔL / (L × (80 − T))' },
  table: { x: 0.15, z: 1.34, yaw: 0, pitch: -0.58 },
  zoom: 14,
  seat: { z: 1.38, pitch: -0.44, fov: 48 },
  tut1: {
    ar: 'هتقيس طول الساق عند 20°C، تسخّنها بالبخار لحد 85°C، تقفل السخّان، وتصفّر الساعة الميكرومترية عند 80°C وإنت نازل. بعد كده تاخد القراءات وهي بتبرد، وتحسب α من الميل وتقارنه بالقيمة المقبولة للمعدن.',
    en: 'Measure the rod at 20°C, heat it with steam to 85°C, switch the heater off, then zero the dial gauge at exactly 80°C on the way down. Take the readings as it cools, get α from the slope and compare it with the accepted value for the metal.'
  },
  goal: {
    ar: 'إيجاد معامل التمدد الحراري الخطي α لمعدن الساق، ومقارنته بالقيمة المقبولة.',
    en: 'Find the coefficient of linear thermal expansion α of the rod and compare it with the accepted value.'
  },
  theory: {
    ar: [
      'الساق المعدنية بتطول لما تسخن وبتقصر لما تبرد: ΔL = α · L · ΔT ، و α هو معامل التمدد الحراري الخطي (لكل درجة مئوية).',
      'طول الساق L = 61.0 سم = 610 مم عند درجة حرارة الغرفة 20°C، وبنقيسه بالمسطرة المترية مرة واحدة في أول التجربة.',
      'بنسخّن بالبخار لحد 85°C، وبعدين بنقفل السخّان عشان ناخد القراءات والساق بترجع تقصر — كده مفيش بخار جديد بيدخل والقراءة تهدى.',
      'بنصفّر الساعة الميكرومترية عند 80°C بالظبط وإحنا نازلين. من اللحظة دي الساعة بتقرا مقدار الانكماش ΔL من 80°C، فالفرق الحراري لكل قراءة هو (80 − T) مش (T − 20).',
      'α = ΔL ÷ (L × (80 − T)) لكل قراءة. ولو رسمنا ΔL مع (80 − T) بنطلع خط مستقيم من نقطة الأصل ميله α·L، فـ α = الميل ÷ L.',
      'لازم نستنى لحد ما الساعة تهدى قبل ما نقرا، ونقرا بعيننا في مستوى الساعة.'
    ],
    en: [
      'A metal rod lengthens when heated and shortens when cooled: ΔL = α · L · ΔT, where α is the coefficient of linear expansion (per °C).',
      'The rod is L = 61.0 cm = 610 mm at room temperature, 20°C, measured once with the metre rule.',
      'Steam heats it to 85°C, then the heater is switched off so the readings are taken while the rod contracts — no fresh steam keeps moving the gauge.',
      'The dial gauge is zeroed at exactly 80°C on the way down. From then on it reads the contraction ΔL from 80°C, so each reading uses (80 − T), not (T − 20).',
      'α = ΔL / (L × (80 − T)) for every reading. Plotting ΔL against (80 − T) gives a straight line through the origin with slope α·L, so α = slope / L.',
      'Wait for the gauge to settle before reading, and keep your eye level with it.'
    ]
  },
  precautions: {
    ar: [
      'البخار سخن جدًا: مسك الخرطوم من المقبض ومتفتحش الجاكيت والسخّان شغال.',
      'اقفل السخّان قبل ما تاخد أي قراءة، عشان القراءة تثبت.',
      'صفّر الساعة عند 80°C بالظبط وإنت نازل، متأجلش ولا تقدّم.',
      'استنى الساعة تهدى قبل ما تقرا، واقرا بعينك في مستوى الساعة.',
      'سيب الساق تبرد تمامًا قبل ما تفكّها أو تغيّرها.',
      'حط الكأس تحت مخرج البخار عشان التكاثف ما يسيحش على الترابيزة.'
    ],
    en: [
      'The steam is very hot: hold the hose by its handle and never open the jacket while the boiler is on.',
      'Switch the heater off before taking any reading so the gauge stops moving.',
      'Zero the gauge at exactly 80°C on the way down; do not wait or jump ahead.',
      'Let the gauge settle before reading, with your eye level with it.',
      'Let the rod cool fully before you loosen it or change it.',
      'Keep the beaker under the outlet so the condensate does not run over the bench.'
    ]
  },
  items: {
    rod:    { needed: true, station: 'benchL', color: '#c9ced3', name: { ar: 'ساق معدنية (ألومنيوم / نحاس / صلب)', en: 'Metal rod (aluminium / copper / steel)' }, where: { ar: 'على دكة الشمال، على الحامل.', en: 'On the left bench, in the rack.' } },
    hose:   { needed: true, station: 'benchL', color: '#3b4046', name: { ar: 'خرطوم البخار', en: 'Steam hose' }, where: { ar: 'على دكة الشمال، ملفوف على الماسورة.', en: 'On the left bench, coiled by the boiler.' } },
    probe:  { needed: true, station: 'benchB', color: '#7b4fa8', name: { ar: 'حساس الترمومتر الرقمي', en: 'Digital thermometer probe' }, where: { ar: 'على الدكة اللي تحت السبورة.', en: 'On the bench under the whiteboard.' } },
    beaker: { needed: true, station: 'benchB', color: '#9ccbe3', name: { ar: 'كأس زجاجي', en: 'Glass beaker' }, where: { ar: 'على الدكة اللي تحت السبورة.', en: 'On the bench under the whiteboard.' } },
    rule:   { needed: true, station: 'benchB', color: '#d9c68b', name: { ar: 'مسطرة مترية', en: 'Metre rule' }, where: { ar: 'على الدكة اللي تحت السبورة.', en: 'On the bench under the whiteboard.' } },
    caliper: { needed: false, color: '#9aa7b2', name: { ar: 'ورنية', en: 'Vernier caliper' }, wrong: { ar: 'الورنية لقياس أطوال صغيرة، والساق 61 سم.', en: 'A caliper is for short lengths; the rod is 61 cm.' } },
    glass:  { needed: false, color: '#c0392b', name: { ar: 'ترمومتر زجاجي', en: 'Glass thermometer' }, wrong: { ar: 'الزجاجي تدريجه صغير ومش هيبان وسط البخار، استخدم الحساس الرقمي.', en: 'The glass one is hard to read through the steam; use the digital probe.' } },
    weight: { needed: false, color: '#5c6670', name: { ar: 'ثقل معدني', en: 'Metal weight' }, wrong: { ar: 'مش محتاجين ثقل في التجربة دي.', en: 'This experiment does not need a weight.' } }
  },
  steps: [
    { item: 'rod', title: { ar: 'ثبّت الساق في البلوك الأزرق', en: 'Clamp the rod in the blue block' }, text: { ar: 'الطرف الثابت في البلوك، والطرف الحر على الساعة الميكرومترية.', en: 'Fixed end in the block, free end against the dial gauge.' }, tip: { ar: 'الدايرة الصفرا عند البلوك.', en: 'The ring is at the block.' } },
    { item: 'hose', title: { ar: 'وصّل خرطوم البخار بالجاكيت', en: 'Connect the steam hose to the jacket' }, text: { ar: 'الخرطوم من ماسورة البويلر لدخل الجاكيت اللي حوالين الساق.', en: 'From the boiler spout into the jacket inlet round the rod.' }, tip: { ar: 'الدايرة على شمال الجاكيت.', en: 'The ring is left of the jacket.' } },
    { item: 'probe', title: { ar: 'حط الحساس في الجاكيت', en: 'Put the probe in the jacket' }, text: { ar: 'الحساس لازم يبقى جوه الجاكيت جنب الساق عشان يقيس درجة حرارة المعدن.', en: 'The probe goes inside the jacket next to the rod, to read the metal temperature.' }, tip: { ar: 'الدايرة فوق الجاكيت.', en: 'The ring is above the jacket.' } },
    { item: 'beaker', title: { ar: 'حط الكأس تحت مخرج البخار', en: 'Put the beaker under the outlet' }, text: { ar: 'البخار المتكاثف بينزل في الكأس مش على الترابيزة.', en: 'Condensate collects in the beaker instead of the bench.' }, tip: { ar: 'الدايرة على يمين الترابيزة.', en: 'The ring is right of the bench.' } },
    { item: 'rule', title: { ar: 'قيس طول الساق', en: 'Measure the rod length' }, text: { ar: 'المسطرة جنب الساق: من البلوك لحد الطرف الحر = 61.0 سم.', en: 'Metre rule along the rod: from the block to the free end = 61.0 cm.' }, tip: { ar: 'الدايرة على طول الساق.', en: 'The ring is along the rod.' } }
  ],
  experiment: {
    L: 610,
    t1: 20,
    tHot: 85,
    tZero: 80,
    cooling: [74, 66, 58, 50, 42],
    mats: [
      { id: 'al', tag: 'Al', alpha: 2.4e-5, col: 0x9aa4ad, name: { ar: 'ألومنيوم', en: 'Aluminium' }, hex: '#6d7780' },
      { id: 'cu', tag: 'Cu', alpha: 1.7e-5, col: 0xb87333, name: { ar: 'نحاس', en: 'Copper' }, hex: '#a5581f' },
      { id: 'fe', tag: 'Fe', alpha: 1.2e-5, col: 0x6f767d, name: { ar: 'صلب', en: 'Steel' }, hex: '#4d565e' }
    ]
  }
};

window.LAB_DATA.exp5.create = function (E) {
  const D = this, T = E.THREE, tr = E.tr, std = E.std, ex = D.experiment;
  const guided = E.mode === 'guided';
  const ar = () => E.lang() === 'ar';
  const L = (a, e) => ar() ? a : e;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const TOP = 0.9, ZR = 0.40, YR = 1.02;

  const S = { step: 0, mat: null, pick: 'al', T: ex.t1, steam: false, zeroed: false, tz: 0,
              gauge: 0, rows: [], len: 0, speed: 1, typed: { t: '', d: '' }, taught: false };
  try { S.rows = JSON.parse(localStorage.getItem('lab_rows_exp5') || '[]'); } catch (e) { S.rows = []; }
  const saveRows = () => { try { localStorage.setItem('lab_rows_exp5', JSON.stringify(S.rows)); } catch (e) {} };
  const matOf = id => ex.mats.find(m => m.id === id) || ex.mats[0];
  const alphaOf = id => matOf(id).alpha;
  const countFor = id => S.rows.filter(r => r.mat === id).length;
  const shrinkAt = t => S.zeroed && S.mat ? Math.max(0, alphaOf(S.mat) * ex.L * (S.tz - t)) : 0;
  const round2 = v => Math.round(v * 100) / 100;

  const steel = std(0xc9ced2, { metalness: 1, roughness: 0.22 });
  const chrome = std(0xe2e6e9, { metalness: 1, roughness: 0.12 });
  const dark = std(0x2a2e31, { metalness: 0.7, roughness: 0.45 });
  const blue = std(0x2f6690, { roughness: 0.45 });
  const brass = std(0xb08d3f, { metalness: 0.85, roughness: 0.32 });
  const rubber = std(0x2c3034, { roughness: 0.85 });
  const clear = (color, opacity) => new T.MeshStandardMaterial({ color: color, transparent: true, opacity: opacity, roughness: 0.05, side: T.DoubleSide, depthWrite: false });
  const put = (m, rx, ry, rz) => { m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };

  /* ---------- الجهاز على الترابيزة ---------- */
  const blockG = new T.Group(); blockG.position.set(-0.50, YR, ZR); E.root.add(blockG);
  const bx = (w, h, d, m, x, y, z) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; blockG.add(b); return b; };
  bx(0.17, 0.14, 0.14, blue, 0, 0, 0);                                // البلوك الأزرق (الطرف الثابت)
  bx(0.178, 0.012, 0.148, std(0x255a80, { roughness: 0.5 }), 0, 0.075, 0);
  bx(0.178, 0.012, 0.148, std(0x255a80, { roughness: 0.5 }), 0, -0.075, 0);
  bx(0.032, 0.05, 0.05, steel, 0.085, 0, 0);                          // فك فولاذي بيمسك الطرف
  const screw = E.cyl(0.016, 0.016, 0.045, brass, 0, 0.098, 0, blockG, 18); screw.rotation.z = 0;
  E.cyl(0.019, 0.019, 0.008, chrome, 0, 0.122, 0, blockG, 18);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const r = new T.Mesh(new T.BoxGeometry(0.004, 0.03, 0.004), brass); r.position.set(Math.cos(a) * 0.016, 0.098, Math.sin(a) * 0.016); blockG.add(r); }
  E.cyl(0.005, 0.005, 0.09, steel, 0, 0.05, 0, blockG, 10);           // عمود المسمار جوه البلوك
  [-0.34, 0.06].forEach(x => {                                        // حوامل V برونزية
    E.box(0.055, 0.008, 0.055, std(0x8d7333, { metalness: 0.9, roughness: 0.35 }), x, TOP + 0.004, ZR);
    E.cyl(0.008, 0.008, 0.03, brass, x, TOP + 0.023, ZR, E.root, 12);
    const v1 = E.box(0.008, 0.05, 0.045, brass, x - 0.013, TOP + 0.058, ZR); v1.rotation.z = 0.32;
    const v2 = E.box(0.008, 0.05, 0.045, brass, x + 0.013, TOP + 0.058, ZR); v2.rotation.z = -0.32;
  });
  const jacket = new T.Mesh(new T.CylinderGeometry(0.023, 0.023, 0.42, 26, 1, true), brass);
  put(jacket, 0, 0, Math.PI / 2); jacket.position.set(-0.05, YR, ZR); jacket.castShadow = true; E.root.add(jacket);
  [-0.26, 0.16].forEach(x => {
    const r = new T.Mesh(new T.TorusGeometry(0.024, 0.005, 8, 26), brass); r.rotation.y = Math.PI / 2; r.position.set(x, YR, ZR); E.root.add(r);
    const k = E.cyl(0.027, 0.027, 0.012, std(0x9a7c38, { metalness: 0.9, roughness: 0.4 }), x + (x < 0 ? 0.008 : -0.008), YR, ZR, E.root, 22); k.rotation.z = Math.PI / 2;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const g = new T.Mesh(new T.BoxGeometry(0.012, 0.003, 0.003), brass); g.position.set(x + (x < 0 ? 0.008 : -0.008), YR + Math.cos(a) * 0.026, ZR + Math.sin(a) * 0.026); g.rotation.x = a; E.root.add(g); }
  });
  E.cyl(0.008, 0.008, 0.05, brass, -0.275, YR, ZR).rotation.z = Math.PI / 2;   // دخل البخار
  E.cyl(0.008, 0.008, 0.05, brass, 0.175, YR, ZR).rotation.z = Math.PI / 2;    // مخرج البخار
  const outPipe = E.cyl(0.007, 0.007, 0.16, brass, 0.20, YR - 0.075, ZR + 0.02);
  put(outPipe, 0.5, 0, 0.4);

  const rodGroup = new T.Group(); rodGroup.position.set(-0.50, YR, ZR); E.root.add(rodGroup);
  const rodMesh = new T.Mesh(new T.CylinderGeometry(0.011, 0.011, 0.80, 20), std(0x9aa4ad, { metalness: 0.9, roughness: 0.3 }));
  put(rodMesh, 0, 0, Math.PI / 2); rodMesh.position.x = 0.40; rodMesh.castShadow = true; rodGroup.add(rodMesh);
  const rodTip = new T.Mesh(new T.SphereGeometry(0.011, 12, 10), rodMesh.material); rodTip.position.x = 0.80; rodGroup.add(rodTip);

  /* الساعة الميكرومترية الرقمية */
  const gaugeTex = E.tex(320, 150, c => {
    c.fillStyle = '#0b1210'; c.fillRect(0, 0, 320, 150);
    c.fillStyle = '#7CFC9A'; c.font = '700 74px monospace'; c.textAlign = 'center'; c.fillText('0.00', 150, 92);
    c.fillStyle = '#9fb0a8'; c.font = '26px sans-serif'; c.fillText('mm', 262, 92); c.fillText('0.01', 262, 128);
  });
  E.box(0.115, 0.115, 0.05, dark, 0.415, YR, ZR);
  E.box(0.10, 0.10, 0.004, std(0xe8e6dc, { roughness: 0.6 }), 0.415, YR, ZR + 0.026);
  const gaugeFace = new T.Mesh(new T.PlaneGeometry(0.085, 0.04), new T.MeshBasicMaterial({ map: gaugeTex }));
  gaugeFace.position.set(0.415, YR + 0.012, ZR + 0.0285); E.root.add(gaugeFace);
  E.cyl(0.0045, 0.0045, 0.062, chrome, 0.329, YR, ZR).rotation.z = Math.PI / 2;   // عمود الساعة اللي بيلامس الطرف الحر
  E.cyl(0.008, 0.008, 0.012, steel, 0.362, YR, ZR).rotation.z = Math.PI / 2;
  E.box(0.10, 0.012, 0.10, std(0x22262a, { metalness: 0.6, roughness: 0.45 }), 0.415, TOP + 0.006, ZR);
  E.cyl(0.0075, 0.0075, 0.10, chrome, 0.415, TOP + 0.06, ZR, E.root, 14);
  E.box(0.03, 0.026, 0.03, std(0x2f3438, { metalness: 0.7, roughness: 0.4 }), 0.415, YR - 0.055, ZR);   // رأس التثبيت
  const bez = new T.Mesh(new T.TorusGeometry(0.052, 0.004, 8, 4), chrome); bez.position.set(0.415, YR + 0.012, ZR + 0.027); bez.rotation.z = Math.PI / 4; E.root.add(bez);
  const gaugeLed = new T.Mesh(new T.SphereGeometry(0.004, 8, 6), new T.MeshBasicMaterial({ color: 0x39ff6a }));
  gaugeLed.position.set(0.365, YR - 0.052, ZR + 0.026); E.root.add(gaugeLed);

  /* الترمومتر الرقمي البنفسجي */
  const thermTex = E.tex(320, 140, c => {
    c.fillStyle = '#1a1024'; c.fillRect(0, 0, 320, 140);
    c.fillStyle = '#d9a7ff'; c.font = '700 72px monospace'; c.textAlign = 'center'; c.fillText('20.0', 150, 88);
    c.fillStyle = '#9b83b0'; c.font = '26px sans-serif'; c.fillText('°C', 262, 88);
  });
  E.box(0.07, 0.012, 0.05, std(0x241833, { roughness: 0.6 }), 0.30, TOP + 0.006, 0.63);
  E.cyl(0.006, 0.006, 0.05, std(0x3c2554), 0.30, TOP + 0.03, 0.63, E.root, 10);
  const therm = new T.Group(); therm.position.set(0.30, TOP + 0.085, 0.63); therm.rotation.x = -0.5; E.root.add(therm);
  E.box(0.10, 0.06, 0.03, std(0x6b3fa0, { roughness: 0.5 }), 0, 0, 0, therm);
  E.box(0.085, 0.042, 0.004, std(0x241833, { roughness: 0.6 }), 0, 0, 0.017, therm);
  const thermFace = new T.Mesh(new T.PlaneGeometry(0.07, 0.032), new T.MeshBasicMaterial({ map: thermTex }));
  thermFace.position.set(0, 0, 0.0195); therm.add(thermFace);
  E.box(0.02, 0.012, 0.02, std(0x3c2554), 0, -0.035, 0, therm);
  const probeCable = E.cyl(0.0022, 0.0022, 0.30, std(0x2c2036), 0.02, TOP + 0.10, 0.55);
  put(probeCable, 1.05, 0, 0.5);

  /* البويلر الأسود على السخّان */
  E.cyl(0.105, 0.105, 0.022, dark, -0.72, TOP + 0.011, 0.70, E.root, 26);
  const hotRing = new T.Mesh(new T.TorusGeometry(0.07, 0.006, 8, 30), new T.MeshBasicMaterial({ color: 0x552018 }));
  put(hotRing, Math.PI / 2, 0, 0); hotRing.position.set(-0.72, TOP + 0.024, 0.70); E.root.add(hotRing);
  const boiler = new T.Group(); boiler.position.set(-0.72, TOP + 0.03, 0.70); E.root.add(boiler);
  E.cyl(0.075, 0.08, 0.15, std(0x15181b, { metalness: 0.4, roughness: 0.5 }), 0, 0.075, 0, boiler, 24);
  E.cyl(0.078, 0.078, 0.012, std(0x22262a, { metalness: 0.6, roughness: 0.4 }), 0, 0.156, 0, boiler, 24);
  E.cyl(0.014, 0.014, 0.02, dark, 0, 0.17, 0, boiler, 12);
  const spout = E.cyl(0.008, 0.008, 0.11, brass, 0.075, 0.135, 0, boiler, 12); put(spout, 0, 0, -0.9);
  const wood = std(0x7a4f28, { roughness: 0.7 });
  const handle = new T.Mesh(new T.TorusGeometry(0.048, 0.006, 8, 22, Math.PI), std(0x1a1d20, { metalness: 0.5, roughness: 0.4 })); handle.position.set(0, 0.15, 0); boiler.add(handle);
  const grip = E.cyl(0.009, 0.009, 0.07, wood, 0, 0.198, 0, boiler, 12); grip.rotation.z = Math.PI / 2;   // مقبض خشبي
  const valve = E.cyl(0.006, 0.006, 0.022, brass, -0.03, 0.19, 0.02, boiler, 10);
  E.cyl(0.011, 0.011, 0.004, brass, -0.03, 0.203, 0.02, boiler, 12);

  /* الخرطوم من البويلر للجاكيت */
  const hoseCurve = new T.CatmullRomCurve3([V(-0.66, TOP + 0.175, 0.70), V(-0.55, TOP + 0.24, 0.62), V(-0.40, TOP + 0.22, 0.50), V(-0.30, YR + 0.02, 0.44), V(-0.28, YR, ZR)]);
  const hose = new T.Mesh(new T.TubeGeometry(hoseCurve, 60, 0.007, 8), rubber); hose.castShadow = true; E.root.add(hose);

  /* الكأس الزجاجي تحت المخرج */
  const beakerGroup = new T.Group(); beakerGroup.position.set(0.55, TOP + 0.002, 0.62); E.root.add(beakerGroup);
  const beakerGlass = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.11, 26, 1, true), clear(0xcfe6f2, 0.32));
  beakerGlass.position.y = 0.055; beakerGroup.add(beakerGlass);
  const beakerBase = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.006, 26), clear(0xcfe6f2, 0.45)); beakerBase.position.y = 0.003; beakerGroup.add(beakerBase);
  const rim = new T.Mesh(new T.TorusGeometry(0.042, 0.0022, 6, 30), clear(0xdff0f8, 0.6)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.11; beakerGroup.add(rim);
  const spoutB = E.cyl(0.008, 0.004, 0.018, clear(0xdff0f8, 0.55), 0.041, 0.104, 0, beakerGroup, 10); spoutB.rotation.z = -0.7;
  const water = new T.Mesh(new T.CylinderGeometry(0.038, 0.038, 0.02, 24), clear(0xa8d8ef, 0.5)); water.position.y = 0.012; beakerGroup.add(water);
  const dripCurve = new T.CatmullRomCurve3([V(0.20, YR - 0.15, ZR + 0.02), V(0.34, YR - 0.20, 0.46), V(0.50, TOP + 0.12, 0.60), V(0.60, TOP + 0.10, 0.66)]);
  E.root.add(new T.Mesh(new T.TubeGeometry(dripCurve, 50, 0.006, 8), brass));

  /* المسطرة المترية */
  const ruleTex = E.tex(1024, 96, c => {
    c.fillStyle = '#f0e4bd'; c.fillRect(0, 0, 1024, 96); c.fillStyle = '#22252a'; c.strokeStyle = '#22252a';
    for (let i = 0; i <= 100; i++) { const x = 8 + i * 10; c.lineWidth = i % 10 ? (i % 5 ? 1 : 1.6) : 2.4; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, i % 10 ? 18 : 34); c.stroke(); if (i % 10 === 0) { c.font = '700 20px sans-serif'; c.textAlign = 'center'; c.fillText(String(i), x, 62); } }
  });
  const rule = new T.Mesh(new T.BoxGeometry(0.62, 0.004, 0.035), std(0xf0e4bd, { roughness: 0.6 }));
  rule.position.set(-0.06, TOP + 0.003, 0.60); E.root.add(rule);
  const ruleFace = new T.Mesh(new T.PlaneGeometry(0.62, 0.035), new T.MeshStandardMaterial({ map: ruleTex, roughness: 0.7 }));
  put(ruleFace, -Math.PI / 2, 0, 0); ruleFace.position.set(-0.06, TOP + 0.0055, 0.60); E.root.add(ruleFace);

  /* بخار متصاعد */
  const puffs = [];
  for (let i = 0; i < 3; i++) {
    const p = new T.Mesh(new T.SphereGeometry(0.016, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
    p.position.set(-0.72, TOP + 0.19 + i * 0.05, 0.70); E.root.add(p); puffs.push(p);
  }

  /* ---------- القطع في المعمل ---------- */
  const makeRod = m => {
    const g = new T.Group();
    const r = new T.Mesh(new T.CylinderGeometry(0.011, 0.011, 0.80, 18), std(m.col, { metalness: 0.9, roughness: 0.3 }));
    put(r, 0, 0, Math.PI / 2); r.position.x = 0.40; g.add(r);
    const tag = new T.Mesh(new T.PlaneGeometry(0.09, 0.03), new T.MeshBasicMaterial({ map: E.tex(180, 60, c => { c.fillStyle = '#f7f4e8'; c.fillRect(0, 0, 180, 60); c.fillStyle = '#22252a'; c.font = '700 34px sans-serif'; c.textAlign = 'center'; c.fillText(m.tag, 90, 42); }) }));
    put(tag, -Math.PI / 2, 0, 0); tag.position.set(0.40, 0.014, 0); g.add(tag);
    return g;
  };
  const makeHose = () => {
    const g = new T.Group(), cv = new T.CatmullRomCurve3([V(-0.08, 0.01, 0), V(-0.02, 0.05, 0.05), V(0.06, 0.04, 0.0), V(0.12, 0.01, -0.04)]);
    const t = new T.Mesh(new T.TubeGeometry(cv, 40, 0.008, 8), rubber); g.add(t);
    E.cyl(0.012, 0.012, 0.03, brass, -0.08, 0.01, 0, g, 12).rotation.z = Math.PI / 2;
    return g;
  };
  const makeProbe = () => {
    const g = new T.Group(), b = E.box(0.05, 0.012, 0.03, std(0x6b3fa0), 0, 0.006, 0, g);
    E.cyl(0.0022, 0.0022, 0.11, std(0x2c2036), 0.07, 0.008, 0, g, 8).rotation.z = Math.PI / 2;
    E.cyl(0.003, 0.003, 0.03, steel, 0.13, 0.008, 0, g, 8).rotation.z = Math.PI / 2;
    return g;
  };
  const makeBeakerPart = () => {
    const g = new T.Group(), gl = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.11, 24, 1, true), clear(0xcfe6f2, 0.34));
    gl.position.y = 0.055; g.add(gl);
    return g;
  };
  const makeRule = () => {
    const g = new T.Group();
    const r = new T.Mesh(new T.BoxGeometry(0.62, 0.004, 0.035), std(0xf0e4bd, { roughness: 0.6 })); g.add(r);
    const f = new T.Mesh(new T.PlaneGeometry(0.62, 0.035), new T.MeshStandardMaterial({ map: ruleTex, roughness: 0.7 }));
    put(f, -Math.PI / 2, 0, 0); f.position.y = 0.0025; g.add(f);
    return g;
  };

  const loose = {};
  function reg(id, group, pos, size, click, metaId) {
    const meta = D.items[metaId || id];
    group.position.copy(pos); E.root.add(group);
    if (guided && !meta.needed) { group.visible = false; return; }
    const hit = new T.Mesh(new T.BoxGeometry(size, 0.1, size), new T.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.04; group.add(hit);
    const pk = E.addPickable({ mesh: hit, name: meta.name, dist: guided ? 8 : 3.2, click: click || function () { onPick(id); } });
    loose[id] = { group: group, pk: pk };
  }
  ex.mats.forEach((m, i) => {
    const g = makeRod(m); g.rotation.y = Math.PI / 2;
    reg('rod_' + m.id, g, V(-3.58, TOP, 0.55 - i * 0.22), 0.5, () => pickRod(m.id), 'rod');
  });
  reg('hose', makeHose(), V(-3.58, TOP, -0.55), 0.2);
  reg('probe', makeProbe(), V(0.75, TOP, -3.13), 0.16);
  reg('beaker', makeBeakerPart(), V(-1.55, TOP, -3.13), 0.12);
  reg('rule', makeRule(), V(1.85, TOP, -3.13), 0.4);
  const cal = new T.Group(); E.box(0.17, 0.006, 0.016, steel, 0, 0.004, 0, cal); E.box(0.006, 0.006, 0.05, steel, -0.08, 0.004, 0.015, cal);
  reg('caliper', cal, V(-3.58, TOP, -1.35), 0.18);
  const gl2 = new T.Group(); E.cyl(0.005, 0.005, 0.24, std(0xe8e2d4), 0, 0.12, 0, gl2, 10); E.cyl(0.008, 0.008, 0.02, std(0xc0392b), 0, 0.01, 0, gl2, 10);
  reg('glass', gl2, V(1.25, TOP, -3.13), 0.1);
  const wt = new T.Group(); E.cyl(0.028, 0.028, 0.05, std(0x5c6670, { metalness: 0.8, roughness: 0.3 }), 0, 0.025, 0, wt, 16);
  reg('weight', wt, V(-2.45, TOP, -3.13), 0.1);

  const beacons = {};
  if (guided) Object.keys(loose).forEach(id => {
    const ring = new T.Mesh(new T.TorusGeometry(0.11, 0.006, 8, 40), new T.MeshBasicMaterial({ color: 0x4cd964, transparent: true, opacity: 0.95, depthTest: false }));
    ring.renderOrder = 10; E.root.add(ring); beacons[id] = ring;
  });

  function pickRod(id) {
    const m = matOf(id);
    S.pick = id;
    const o = loose['rod_' + id];
    if (o) { o.group.visible = false; E.removePickable(o.pk); }
    E.addInv({ id: 'rod', name: { ar: 'ساق ' + m.name.ar, en: m.name.en + ' rod' }, color: m.hex });
    E.hold('rod');
    E.toast(L('مسكت: ساق ', 'Picked up: ') + tr(m.name), 'good'); refreshCheck();
  }
  function onPick(id) {
    const meta = D.items[id];
    if (!meta.needed) { E.toast(tr(meta.wrong), 'bad'); return; }
    const o = loose[id]; if (!o) return;
    o.group.visible = false; E.removePickable(o.pk);
    E.addInv({ id: id, name: meta.name, color: meta.color });
    if (D.steps[S.step] && D.steps[S.step].item === id) E.hold(id);
    E.toast(L('مسكت: ', 'Picked up: ') + tr(meta.name), 'good'); refreshCheck();
  }

  /* ---------- أماكن التركيب ---------- */
  const HOTS = [V(-0.50, YR, ZR), V(-0.30, YR, ZR + 0.05), V(-0.05, YR + 0.05, ZR), V(0.60, TOP + 0.05, 0.66), V(-0.06, TOP + 0.05, 0.60)];
  const hs = HOTS.map((p, i) => {
    const ring = new T.Mesh(new T.TorusGeometry(guided ? 0.055 : 0.032, 0.004, 8, 40), new T.MeshBasicMaterial({ color: 0xffc247, depthTest: false }));
    ring.renderOrder = 10; ring.visible = false; ring.position.copy(p); E.root.add(ring);
    const hit = new T.Mesh(new T.SphereGeometry(guided ? 0.09 : 0.06, 10, 8), new T.MeshBasicMaterial({ visible: false })); ring.add(hit);
    const pk = E.addPickable({ mesh: hit, name: null, dist: guided ? 8 : 3.4, drop: true, click: () => useStep(i) }); pk.on = false;
    return { ring: ring, pk: pk };
  });
  const updateHotspots = () => hs.forEach((h, i) => { h.ring.visible = h.pk.on = i === S.step && S.step < D.steps.length; });

  function install(i) {
    if (i === 0) {
      S.mat = S.pick; const m = matOf(S.mat);
      rodMesh.material.color.setHex(m.col); rodTip.material = rodMesh.material;
      rodGroup.visible = true; S.T = ex.t1; S.zeroed = false; S.steam = false; S.gauge = 0;
      drawGauge(); drawTherm();
    }
    if (i === 1) hose.visible = true;
    if (i === 2) { probeCable.visible = true; therm.visible = true; }
    if (i === 3) { beakerGroup.visible = true; }
    if (i === 4) { S.len = ex.L; rule.visible = true; }
    E.shadowDirty = true;
  }
  function useStep(i) {
    if (S.step !== i) return;
    const st = D.steps[i], meta = D.items[st.item];
    if (guided && E.inv.find(q => q.id === st.item)) E.hold(st.item);
    if (E.getHeld() !== st.item) { E.toast(L('محتاج «' + tr(meta.name) + '». ', 'You need the "' + tr(meta.name) + '". ') + tr(meta.where), 'bad'); return; }
    install(i); E.removeInv(st.item);
    S.step++; E.saveStep(S.step); updateHotspots(); refreshCheck();
    if (S.step >= D.steps.length) { buildPanel(); E.showPanel(true); E.sit(); }
  }

  function refreshCheck() {
    const n = document.createElement('div'), st = D.steps[S.step];
    let h = '<h4>' + L('خطوات التركيب', 'Assembly steps') + '</h4><ol class="clist" style="list-style:none">' +
      D.steps.map((s, i) => '<li class="' + (i < S.step ? 'done' : i === S.step ? 'cur' : '') + '">' + tr(s.title) + '</li>').join('') + '</ol>';
    if (st) h += '<div class="stepbox"><b>' + tr(st.title) + '</b>' + tr(st.text) + '<br><i>' + tr(D.items[st.item].where) + ' ' + tr(st.tip) + '</i></div>';
    else h += '<div class="stepbox">' + L('سخّن لحد 85°C، اقفل السخّان، صفّر الساعة عند 80°C وإنت نازل، وبعدين سجّل القراءات وهي بتبرد.',
      'Heat to 85°C, switch the heater off, zero the gauge at 80°C on the way down, then record the readings as it cools.') + '</div>' +
      '<ul class="clist">' + ex.mats.map(m => '<li class="' + (countFor(m.id) >= ex.cooling.length ? 'done' : '') + '">' + tr(m.name) + ' (' + countFor(m.id) + '/' + ex.cooling.length + ')</li>').join('') + '</ul>';
    n.innerHTML = h; E.setCheck(n); refreshStepBar();
  }
  function refreshStepBar() {
    if (!guided) { E.setStepBar(null); return; }
    if (S.step >= D.steps.length) { guideRead(); return; }
    const st = D.steps[S.step], meta = D.items[st.item], found = !!E.inv.find(q => q.id === st.item), n = document.createElement('div');
    n.innerHTML = '<div class="sbhead"><span class="sbn">' + L('خطوة ', 'Step ') + (S.step + 1) + ' / ' + D.steps.length + '</span><b class="sbtitle">' + tr(st.title) + '</b></div>' +
      '<div class="sbtxt">' + tr(st.text) + (found ? '' : '<br><i>' + tr(meta.where) + '</i>') + '</div><div class="sbbtns"></div>';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn main';
    b.textContent = found ? L('ركّب القطعة', 'Install it') : L('خدني للقطعة', 'Take me to it');
    b.onclick = () => {
      if (found) { E.goTo('table'); useStep(S.step); return; }
      if (st.item === 'rod') {
        const id = nextRod(); const o = loose['rod_' + id];
        E.fetchPart(b, { x: -3.0, z: o.group.position.z, yaw: Math.PI / 2, pitch: -0.55 }, o);
      } else {
        const o = loose[st.item]; const p = o.group.position;
        E.fetchPart(b, meta.station === 'benchB' ? { x: p.x, z: -2.0, yaw: 0, pitch: -0.55 } : { x: -2.3, z: p.z, yaw: Math.PI / 2, pitch: -0.55 }, o);
      }
    };
    n.querySelector('.sbbtns').appendChild(b); E.setStepBar(n);
  }
  const nextRod = () => (ex.mats.find(m => countFor(m.id) < ex.cooling.length) || ex.mats[0]).id;

  /* ---------- لوحة التجربة ---------- */
  let el = {};
  const num = v => parseFloat(String(v === undefined ? '' : v).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[٫,]/g, '.').replace('−', '-'));
  const q = k => document.querySelector('#panelBody [data-k="' + k + '"]');
  const act = a => document.querySelector('#panelBody [data-a="' + a + '"]');

  function drawGauge() {
    const c = gaugeTex.image.getContext('2d'), v = S.zeroed ? S.gauge : 0;
    c.fillStyle = '#0b1210'; c.fillRect(0, 0, 320, 150);
    c.fillStyle = S.zeroed ? '#7CFC9A' : '#4a5a52'; c.font = '700 74px monospace'; c.textAlign = 'center';
    c.fillText(v.toFixed(2), 150, 92);
    c.fillStyle = '#9fb0a8'; c.font = '26px sans-serif'; c.fillText('mm', 262, 92); c.fillText('0.01', 262, 128);
    gaugeTex.needsUpdate = true;
  }
  function drawTherm() {
    const c = thermTex.image.getContext('2d');
    c.fillStyle = '#1a1024'; c.fillRect(0, 0, 320, 140);
    c.fillStyle = '#d9a7ff'; c.font = '700 72px monospace'; c.textAlign = 'center'; c.fillText(S.T.toFixed(1), 150, 88);
    c.fillStyle = '#9b83b0'; c.font = '26px sans-serif'; c.fillText('°C', 262, 88);
    thermTex.needsUpdate = true;
  }
  function setSteam(on) {
    S.steam = !!on;
    if (S.steam) S.zeroed = false;
    hotRing.material.color.setHex(S.steam ? 0xff5522 : 0x552018);
    updatePanel(); refreshCheck();
  }
  function zeroGauge() {
    if (S.steam) return E.toast(L('اقفل السخّان الأول: الصفر بيتعمل وإنت نازل.', 'Switch the heater off first: you zero it on the way down.'), 'bad');
    if (S.T > ex.tZero + 1.5) return E.toast(L('لسه فوق 80°C. استنى تنزل لحد 80°C بالظبط.', 'Still above 80°C. Wait until it falls to exactly 80°C.'), 'bad');
    if (S.T < ex.tZero - 1.5) return E.toast(L('فات وقت الصفر. سخّن تاني لحد 85°C وابدأ من جديد.', 'You missed the zeroing window. Heat to 85°C again and start over.'), 'bad');
    S.zeroed = true; S.tz = S.T; S.gauge = 0;
    E.toast(L('اتصفّرت الساعة عند ', 'Gauge zeroed at ') + S.tz.toFixed(1) + ' °C', 'good');
    updatePanel(); refreshCheck();
  }
  function changeRod(id) {
    if (S.mat === id) return;
    if (S.mat && S.T - ex.t1 > 2.5) return E.toast(L('الساق لسه سخنة. اقفل السخّان واستنى تبرد قبل ما تغيّرها.', 'The rod is still hot. Switch off and let it cool before changing it.'), 'bad');
    S.mat = id; S.pick = id; const m = matOf(id);
    rodMesh.material.color.setHex(m.col); rodTip.material = rodMesh.material;
    S.T = ex.t1; S.zeroed = false; S.steam = false; S.gauge = 0; S.typed = { t: '', d: '' };
    hotRing.material.color.setHex(0x552018);
    drawGauge(); drawTherm(); updatePanel(); refreshCheck(); E.shadowDirty = true;
  }
  function record() {
    if (!S.mat) return E.toast(L('ركّب ساق الأول.', 'Fit a rod first.'), 'bad');
    if (!S.zeroed) return E.toast(L('صفّر الساعة عند 80°C وإنت نازل الأول.', 'Zero the gauge at 80°C on the way down first.'), 'bad');
    if (S.steam) return E.toast(L('اقفل السخّان عشان القراءة تثبت.', 'Switch the heater off so the reading settles.'), 'bad');
    const Tv = num(q('t').value), dv = num(q('d').value);
    if (!(Tv > 0) || !(dv >= 0)) return E.toast(L('اكتب درجة الحرارة والقراءة من الشاشات.', 'Type the temperature and the gauge reading.'), 'bad');
    if (guided && (Math.abs(Tv - S.T) > 0.8 || Math.abs(dv - S.gauge) > 0.04))
      return E.toast(L('القراءة مش مطابقة للشاشات. خد الأرقام زي ما هي مكتوبة.', 'That does not match the displays. Copy the numbers as they are.'), 'bad');
    S.rows = S.rows.filter(r => !(r.mat === S.mat && Math.abs(r.T - Tv) < 0.5));
    S.rows.push({ mat: S.mat, T: +Tv.toFixed(1), tz: +S.tz.toFixed(1), dL: +dv.toFixed(2) });
    saveRows(); S.typed = { t: '', d: '' };
    q('t').value = ''; q('d').value = '';
    E.toast(L('اتسجلت في الكشكول.', 'Saved in your notebook.'), 'good');
    updatePanel(); refreshCheck();
  }
  function buildPanel() {
    const n = document.createElement('div'); n.className = 'te';
    n.innerHTML = '<div><span data-k="matlbl"></span><div class="lchips">' +
      ex.mats.map(m => '<button type="button" class="lchip" data-m="' + m.id + '">' + m.tag + '</button>').join('') + '</div></div>' +
      '<div class="tebig"><div class="tem g"><span>ΔL (mm)</span><output data-k="dl"></output></div><div class="tem p"><span>T (°C)</span><output data-k="tp"></output></div></div>' +
      '<div class="row" dir="ltr"><button type="button" class="btn main" data-a="steam"></button><button type="button" class="btn zero" data-a="zero"></button><select data-k="sp" aria-label="speed"><option value="1">×1</option><option value="2">×2</option><option value="4">×4</option><option value="8">×8</option></select></div>' +
      '<p data-k="hint"></p>' +
      '<div class="terec" dir="ltr"><input data-k="t" type="text" inputmode="decimal" placeholder="T" aria-label="T"><input data-k="d" type="text" inputmode="decimal" placeholder="ΔL" aria-label="dL"><button type="button" class="btn main" data-a="rec"></button></div>';
    const g = k => n.querySelector('[data-' + (k === 'sp' ? 'k' : 'a') + '="' + k + '"]');
    n.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => changeRod(b.dataset.m); });
    g('steam').onclick = () => setSteam(!S.steam);
    g('zero').onclick = zeroGauge;
    g('rec').onclick = record;
    g('sp').value = String(S.speed);
    g('sp').onchange = e => { S.speed = +e.target.value; };
    E.setPanel(n, L('لوحة التجربة', 'Experiment panel'));
    updatePanel();
  }
  function hint() {
    if (!S.mat) return L('اختار الساق من الشرائح فوق (Al / Cu / Fe).', 'Pick a rod from the chips above (Al / Cu / Fe).');
    if (countFor(S.mat) >= ex.cooling.length && S.T - ex.t1 < 2.5) {
      const nx = nextRod();
      return nx === S.mat ? L('خلصت قراءات الساق دي. جرّب ساق تانية.', 'Done with this rod. Try another one.')
        : L('الساق بردت. غيّرها لساق ', 'The rod has cooled. Change it to ') + tr(matOf(nx).name) + '.';
    }
    if (!S.steam && !S.zeroed && S.T < ex.tHot - 0.5) return L('شغّل السخّان وسخّن لحد 85°C.', 'Switch the heater on and heat to 85°C.');
    if (S.steam) return L('بيسخّن... استنى لحد 85°C وبعدين هيتقفل لوحده.', 'Heating... wait for 85°C, then it switches off by itself.');
    if (!S.zeroed) return L('اقفل السخّان، واستنى تنزل لـ 80°C، وصفّر الساعة بالظبط عند 80.', 'Heater off. Wait for 80°C on the way down, then zero the gauge at exactly 80.');
    return L('الساعة بتقرا الانكماش من 80°C. سجّل عند درجات مختلفة وهي بتبرد.', 'The gauge reads the contraction from 80°C. Record at different temperatures as it cools.');
  }
  function updatePanel() {
    if (!q('hint')) return;
    q('dl').textContent = (S.zeroed ? S.gauge : 0).toFixed(2);
    q('tp').textContent = S.T.toFixed(1);
    q('matlbl').textContent = S.mat ? L('الساق: ', 'Rod: ') + tr(matOf(S.mat).name) + ' · L = 61.0 cm' : L('مفيش ساق مركّبة', 'No rod fitted');
    act('steam').textContent = S.steam ? L('اقفل السخّان', 'Heater off') : L('شغّل السخّان', 'Heater on');
    act('zero').textContent = S.zeroed ? L('متصفّرة عند ' + S.tz.toFixed(0) + '°C', 'Zeroed at ' + S.tz.toFixed(0) + '°C') : L('صفّر عند 80°C', 'Zero at 80°C');
    act('zero').classList.toggle('on', S.zeroed);
    act('rec').textContent = L('سجّل', 'Record');
    if (q('sp')) q('sp').value = String(S.speed);
    q('hint').textContent = guided ? hint() : '';
    document.querySelectorAll('#panelBody [data-m]').forEach(b => {
      b.classList.toggle('cur', b.dataset.m === S.mat);
      b.classList.toggle('done', countFor(b.dataset.m) >= ex.cooling.length);
    });
  }
  function guideRead() {
    const need = ex.mats.find(m => countFor(m.id) < ex.cooling.length);
    let title, label, fn;
    if (!S.mat) { title = L('اختار ساق وابدأ', 'Pick a rod to start'); label = L('ساق ', 'Rod ') + matOf(nextRod()).tag; fn = () => changeRod(nextRod()); }
    else if (countFor(S.mat) >= ex.cooling.length) {
      if (!need || need.id === S.mat) { title = L('خلصت قراءات الساق دي', 'Done with this rod'); label = L('الكشكول', 'Notebook'); fn = () => window.LAB_NOTEBOOK.open(); }
      else if (S.T - ex.t1 > 2.5) { title = L('سيب الساق تبرد', 'Let the rod cool'); label = L('اقفل السخّان', 'Heater off'); fn = () => setSteam(false); }
      else { title = L('غيّر الساق لـ ', 'Change the rod to ') + tr(matOf(need.id).name); label = tr(matOf(need.id).name); fn = () => changeRod(need.id); }
    }
    else if (S.steam) { title = L('استنى لحد 85°C', 'Wait for 85°C'); label = L('×8', '×8'); fn = () => { S.speed = 8; updatePanel(); }; }
    else if (!S.zeroed && S.T > ex.tZero - 1.5) { title = L('صفّر الساعة عند 80°C', 'Zero the gauge at 80°C'); label = L('صفّر', 'Zero'); fn = zeroGauge; }
    else if (!S.zeroed) { title = L('فات وقت الصفر: سخّن لحد 85°C تاني', 'You missed the zero: heat to 85°C again'); label = L('شغّل', 'On'); fn = () => setSteam(true); }
    else {
      const tgt = ex.cooling.find(x => !S.rows.some(r => r.mat === S.mat && Math.abs(r.T - x) < 1.6));
      if (tgt != null && S.T > tgt + 1.2) { title = L('استنى لحد ', 'Wait for ') + tgt + ' °C'; label = L('×8', '×8'); fn = () => { S.speed = 8; updatePanel(); }; }
      else { title = L('اقرا الشاشات وسجّل', 'Read the displays and record'); label = L('سجّل', 'Record'); fn = () => { q('t').value = S.T.toFixed(1); q('d').value = S.gauge.toFixed(2); record(); }; }
    }
    const n = document.createElement('div');
    n.innerHTML = '<div class="sbhead"><span class="sbn">' + tr(matOf(S.mat || nextRod()).name) + ' ' + Math.min(ex.cooling.length, S.mat ? countFor(S.mat) : 0) + '/' + ex.cooling.length + '</span><b class="sbtitle">' + title + '</b></div><div class="sbbtns"></div>';
    [[label, fn, 'btn main'], [L('اللوحة', 'Panel'), () => document.querySelector('#panelHead').click(), 'btn']].forEach(a => {
      const b = document.createElement('button'); b.type = 'button'; b.className = a[2]; b.textContent = a[0]; b.onclick = a[1]; n.querySelector('.sbbtns').appendChild(b);
    });
    E.setStepBar(n);
  }

  /* ---------- الحركة والقراءات ---------- */
  let lastG = -99, lastT = -99, lastRound = -99;
  E.ticks.push((dt, t, real) => {
    const step = real * S.speed;
    if (S.mat) {
      const target = S.steam ? ex.tHot : ex.t1, tau = S.steam ? 12 : 60;
      S.T += (target - S.T) * Math.min(1, step / tau);
      if (!S.steam && !S.zeroed && S.speed > 1 && S.T <= 82 && S.T > 78) { S.speed = 1; updatePanel(); }
      if (S.steam && S.T >= ex.tHot - 0.12) {
        S.T = ex.tHot; S.steam = false; hotRing.material.color.setHex(0x552018);
        E.toast(L('السخّان اتقفل لوحده عند 85°C. اقفل البخار واستنى تنزل لـ 80°C وصفّر الساعة.', 'The heater cut out at 85°C. Wait for 80°C on the way down and zero the gauge.'), 'good');
        updatePanel(); refreshCheck();
      }
      S.gauge = Math.max(0, shrinkAt(S.T) + (S.zeroed ? (Math.random() - 0.5) * 0.006 : 0));
      if (Math.abs(S.T - lastT) > 0.05) { drawTherm(); lastT = S.T; }
      if (Math.abs(S.gauge - lastG) > 0.004) { drawGauge(); lastG = S.gauge; }
      if (el.dl) { q('dl').textContent = (S.zeroed ? S.gauge : 0).toFixed(2); q('tp').textContent = S.T.toFixed(1); }
      const rT = Math.round(S.T);
      if (rT !== lastRound) { lastRound = rT; if (guided && S.step >= D.steps.length) refreshStepBar(); }
    }
    E.keepAwake(S.steam);
    puffs.forEach((p, i) => {
      const k = ((t * 0.5 + i / 3) % 1);
      p.position.y = TOP + 0.19 + k * 0.22; p.position.x = -0.72 + Math.sin(k * 6) * 0.02;
      p.material.opacity = S.steam ? 0.55 * (1 - k) : 0;
      p.scale.setScalar(0.7 + k * 1.5);
    });
    Object.keys(beacons).forEach(id => {
      const ring = beacons[id], o = loose[id]; if (!o) return;
      const on = o.group.visible && S.step < D.steps.length;
      ring.visible = on; if (!on) return;
      ring.position.copy(o.group.position); ring.position.y += 0.06;
      ring.quaternion.copy(E.camera.quaternion);
      const st = D.steps[S.step], want = st && (st.item === id || (st.item === 'rod' && id === 'rod_' + nextRod()));
      ring.material.color.setHex(want ? 0xffc247 : 0x4cd964);
    });
    hs.forEach(h => { if (h.ring.visible) { h.ring.quaternion.copy(E.camera.quaternion); h.ring.scale.setScalar(1 + 0.14 * Math.sin(t * 5)); } });
  });

  function showTheory() {
    E.modal(L('النظري', 'Theory'), '<h3>' + L('الهدف', 'Aim') + '</h3><p>' + tr(D.goal) + '</p>' +
      tr(D.theory).map(p => '<p>' + p + '</p>').join('') + '<div class="formula">' + D.formula + '</div>' +
      '<h3>' + L('احتياطات', 'Precautions') + '</h3><ul>' + tr(D.precautions).map(p => '<li>' + p + '</li>').join('') + '</ul>' +
      '<h3>' + L('القيم المقبولة لـ α (لكل °C)', 'Accepted values of α (per °C)') + '</h3><ul>' +
      ex.mats.map(m => '<li>' + tr(m.name) + ': ' + (m.alpha * 1e5).toFixed(1) + ' × 10⁻⁵</li>').join('') + '</ul>');
  }
  const menu = () => E.setMenu([{ label: { ar: 'النظري', en: 'Theory' }, fn: showTheory }]);
  E.nb = { rows: () => S.rows, set: next => { S.rows = next; saveRows(); updatePanel(); refreshCheck(); } };
  menu(); updateHotspots(); refreshCheck();

  const savedStep = Math.min(E.loadStep(), D.steps.length);
  for (let i = 0; i < savedStep; i++) {
    const it = D.steps[i].item;
    const key = it === 'rod' ? 'rod_' + S.pick : it, o = loose[key];
    if (o) { o.group.visible = false; E.removePickable(o.pk); }
    install(i);
  }
  if (savedStep) {
    S.step = savedStep; updateHotspots(); refreshCheck();
    if (S.step >= D.steps.length) { buildPanel(); E.showPanel(true); }
  }

  return {
    onLang() { menu(); refreshCheck(); if (S.step >= D.steps.length) buildPanel(); },
    onHold() {}
  };
};
