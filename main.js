(function () {
'use strict';

const T = window.THREE;
const $ = s => document.querySelector(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = store.get('lab_lang') || 'ar';
let mode = store.get('lab_mode') === 'exam' ? 'exam' : 'guided';
document.body.classList.toggle('guided', mode === 'guided');
const TOUCH = window.matchMedia('(pointer:coarse)').matches;
document.body.classList.toggle('touch', TOUCH);
const tr = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] || o.ar) : o;

const UI = {
  ar: {
    brand: 'معمل الفيزياء الافتراضي',
    homeT: 'ادخل المعمل واعمل التجربة بنفسك',
    homeP: 'كل تجربة في معمل ثلاثي الأبعاد، قدامك الترابيزة والجهاز، وإنت اللي بتدوّر على الأدوات وتركّبها وتاخد القراءات زي بالظبط ما هتعمل في الامتحان.',
    how: ['اختار التجربة وادخل المعمل.', 'اتمشى بين الدكك ودوّر على الأدوات المطلوبة والتقطها.', 'ركّب الجهاز خطوة خطوة، وبعدين خد القراءات واحسب النتيجة.'],
    exps: 'التجارب', go: 'ادخل المعمل', soon: 'قريبًا', exp: 'تجربة',
    back: 'الرئيسية', tasks: 'المطلوب منك', stTable: 'ترابيزتي', stL: 'دكة الشمال', stB: 'دكة السبورة',
    loading: 'جاري تجهيز المعمل...', nogl: 'المتصفح ده مش بيدعم WebGL، جرّب متصفح تاني.',
    far: 'قرّب أكتر من القطعة (اتمشى ناحيتها).',
    inv: 'الشنطة: اضغط على القطعة عشان تمسكها وبعدين استخدمها على الجهاز', invEmpty: 'الشنطة فاضية. دوّر على الأدوات في المعمل.',
    hint: 'اضغط على المشهد للتحكم بالماوس (حرّك الماوس للنظر) • WASD للمشي • الأسهم للنظر • B لفتح الشنطة • Q لإظهار المؤشر • كليك على القطع للالتقاط',
    close: 'قفل', light: 'الإضاءة', hold: 'ماسك',
    modeLabel: 'وضع التجربة', mG: 'إرشادي', mE: 'اختبار',
    mGd: 'للتعلّم: القطع المطلوبة بس ومعلّمة، وزرار يوديك ويركّب معاك، وساعة أوتوماتيك.',
    mEd: 'زي المعمل الحقيقي: أدوات تشتيت، تركيب بالسحب من الشنطة، وقياس بإيدك.',
    modeTag: 'الوضع: ', modeAsk: 'تغيير الوضع هيعيد تجهيز المعمل من الأول (قراءات الجدول بتفضل محفوظة). نكمل؟',
    tutT: 'قبل ما تبدأ', tNext: 'التالي', tPrev: 'السابق', tGo: 'يلا نبدأ',
    tut1T: 'المطلوب منك', tut1: 'هتركّب بندول بسيط، وتقيس زمن 10 ذبذبات لـ 6 أطوال مختلفة، وبعدين تطلّع عجلة الجاذبية g من ميل الخط المستقيم.',
    tut2T: 'إزاي تتحرك', tut2m: 'اضغط على المشهد وحرّك الماوس للنظر، ومفاتيح WASD للمشي، وزرار B للشنطة. أو استخدم أزرار الأماكن (ترابيزتي، دكة الشمال، دكة السبورة) عشان تروح علطول.',
    tut2t: 'اسحب بإصبعك على الشاشة للنظر، واستخدم الجويستيك اللي تحت للمشي. أو دوس على أزرار الأماكن (ترابيزتي، دكة الشمال، دكة السبورة) عشان تروح علطول.',
    tut3T: 'إزاي تشتغل', tut3g: 'الشريط اللي على الشاشة بيقولك الخطوة الحالية. دوس «خدني للقطعة»، وخد القطعة المعلّمة بالأخضر، وبعدين «ركّب القطعة». بعد التركيب هتقيس من لوحة التجربة.',
    tut3e: 'ده الوضع الصعب: فيه أدوات مش مطلوبة، والتركيب بالسحب من الشنطة على الدايرة الصفرا. تقدر ترجع للإرشادي من زرار «الوضع» فوق.'
  },
  en: {
    brand: 'Virtual Physics Lab',
    homeT: 'Walk into the lab and do the experiment yourself',
    homeP: 'Each experiment is a 3D lab: the bench and apparatus are in front of you, and you find the equipment, assemble it and take the readings, just like in the exam.',
    how: ['Pick an experiment and enter the lab.', 'Walk between the benches, find the equipment and pick it up.', 'Assemble the apparatus step by step, then take readings and compute the result.'],
    exps: 'Experiments', go: 'Enter the lab', soon: 'Coming soon', exp: 'Experiment',
    back: 'Home', tasks: 'Your tasks', stTable: 'My bench', stL: 'Left bench', stB: 'Whiteboard bench',
    loading: 'Preparing the lab...', nogl: 'This browser does not support WebGL. Try another one.',
    far: 'Get closer to it (walk towards it).',
    inv: 'Bag: tap an item to hold it, then use it on the apparatus', invEmpty: 'Your bag is empty. Look for the equipment in the lab.',
    hint: 'Click the scene to capture the mouse (move to look) • WASD to walk • arrows to look • B opens the bag • Esc to release • click items to pick up',
    close: 'Close', light: 'Brightness', hold: 'holding',
    modeLabel: 'Experiment mode', mG: 'Guided', mE: 'Exam',
    mGd: 'For learning: only the needed parts, highlighted; a button walks you there and assembles with you; auto stopwatch.',
    mEd: 'Like the real lab: distractor tools, drag-and-drop assembly from the bag, manual timing.',
    modeTag: 'Mode: ', modeAsk: 'Changing the mode restarts the lab (your table readings stay saved). Continue?',
    tutT: 'Before you start', tNext: 'Next', tPrev: 'Back', tGo: "Let's go",
    tut1T: 'Your task', tut1: 'You will assemble a simple pendulum, time 10 oscillations at 6 different lengths, then get g from the slope of the straight line.',
    tut2T: 'How to move', tut2m: 'Click the scene and move the mouse to look, WASD to walk, B for the bag. Or use the place buttons (My bench, Left bench, Whiteboard bench) to jump there.',
    tut2t: 'Drag a finger on the screen to look and use the joystick to walk. Or tap the place buttons (My bench, Left bench, Whiteboard bench) to jump there.',
    tut3T: 'How it works', tut3g: 'The bar on screen shows the current step. Tap "Take me to it", pick the part marked in green, then "Install it". After assembly you measure from the experiment panel.',
    tut3e: 'This is the hard mode: distractor tools are present and you drag parts from the bag onto the yellow ring. You can return to Guided from the "Mode" button above.'
  }
};
if (TOUCH) {
  UI.ar.tut2t = 'اسحب بإصبعك على الشاشة للنظر، واستخدم الجويستيك للمشي. للانتقال السريع افتح «المطلوب منك» ودوس على الأماكن (ترابيزتي، دكة الشمال، دكة السبورة).';
  UI.en.tut2t = 'Drag a finger to look and use the joystick to walk. For quick travel open "Your tasks" and tap a place (My bench, Left bench, Whiteboard bench).';
  UI.ar.tut3e = 'ده الوضع الصعب: فيه أدوات مش مطلوبة. دوس على القطعة الصح عشان تمسكها، وبعدين دوس على الدايرة الصفرا في الجهاز عشان تركّبها.';
  UI.en.tut3e = 'This is the hard mode: distractor tools are present. Tap the right part to hold it, then tap the yellow ring on the apparatus to install it.';
  UI.ar.mEd = 'زي المعمل الحقيقي: أدوات تشتيت، وبتمسك القطعة بالضغط عليها وتركّبها على الدايرة الصفرا، وقياس بإيدك.';
  UI.en.mEd = 'Like the real lab: distractor tools, tap a part to hold it and tap the yellow ring to install, manual timing.';
}
const U = () => UI[lang];

function renderHome() {
  const u = U();
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = u.brand;
  $('#hBrand').textContent = u.brand; $('#hTitle').textContent = u.homeT; $('#hSub').textContent = '';
  $('#hSub').textContent = u.homeP; $('#hExp').textContent = u.exps;
  $('#hLang').textContent = lang === 'ar' ? 'EN' : 'عربي';
  $('#hHow').innerHTML = u.how.map((x, i) => '<li><b>' + (i + 1) + '</b><span>' + x + '</span></li>').join('');
  $('#hMode').innerHTML = '<div class="modet">' + u.modeLabel + '</div><div class="modebox">' + ['guided', 'exam'].map(m =>
    '<button type="button" class="mopt' + (mode === m ? ' on' : '') + '" data-m="' + m + '" aria-pressed="' + (mode === m) + '"><b>' + (m === 'guided' ? u.mG : u.mE) + '</b><small>' + (m === 'guided' ? u.mGd : u.mEd) + '</small></button>').join('') + '</div>';
  $('#cards').innerHTML = window.LAB_SECTIONS.map((s, i) => {
    const inner = '<span class="no">' + u.exp + ' ' + (i + 1) + '</span><h3>' + tr(s.title) + '</h3><p>' + tr(s.desc) +
      '</p><span class="go">' + (s.ready ? u.go : u.soon) + '</span>';
    return s.ready ? '<a class="card live" href="#/' + s.id + '">' + inner + '</a>' : '<div class="card off">' + inner + '</div>';
  }).join('');
}

const E = {
  THREE: T, tr: tr, lang: () => lang,
  ticks: [], pickables: [], colliders: [], inv: [], held: null, joy: { x: 0, y: 0 }, keys: {},
  root: null, mod: null, D: null, zoom: 1
};
Object.defineProperty(E, 'mode', { get: () => mode });
Object.defineProperty(E, 'at', { value: n => { const s = STATIONS[n]; return !!s && Math.hypot(player.x - s.x, player.z - s.z) < 0.08; } });
window.LabEngine = E;
let renderer, scene, camera, cv, inited = false, running = false, last = 0, raf = 0, curSec = null;
let exposureIdx = +(store.get('lab_exp') || 1);
const EXPOSURE = [0.75, 1.05, 1.5];
const player = { x: 0.15, z: 1.8, yaw: 0, pitch: 0.1, eye: 1.62 };
let mv = null;

const TABLE0 = { x: 0.15, z: 1.8, yaw: 0, pitch: 0.12 };
const STATIONS = {
  table: Object.assign({}, TABLE0),
  benchL: { x: -2.35, z: 0.2, yaw: Math.PI / 2, pitch: -0.3 },
  benchB: { x: 0.0, z: -1.85, yaw: 0, pitch: -0.3 }
};

E.std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.8, metalness: 0 }, o || {}));
E.box = (w, h, d, mat, x, y, z, parent, cast, recv) => {
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  m.position.set(x || 0, y || 0, z || 0); m.castShadow = cast !== false; m.receiveShadow = recv !== false;
  (parent || E.root).add(m); return m;
};
E.cyl = (rt, rb, h, mat, x, y, z, parent, seg) => {
  const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 20), mat);
  m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
  (parent || E.root).add(m); return m;
};
E.sphere = (r, mat, x, y, z, parent) => {
  const m = new T.Mesh(new T.SphereGeometry(r, 28, 20), mat);
  m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
  (parent || E.root).add(m); return m;
};
E.tex = (w, h, draw, rx, ry) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); t.anisotropy = 2;
  return t;
};
E.tween = (dur, fn, done) => {
  let t = 0; E.shadowDirty = true;
  E.ticks.push(dt => {
    t += dt; const k = Math.min(1, t / dur); fn(k * k * (3 - 2 * k));
    if (k >= 1) { if (done) done(); return true; }
  });
};

let toastT;
E.toast = (msg, kind) => {
  const el = $('#toast'); el.textContent = msg; el.className = 'toast show ' + (kind || '');
  clearTimeout(toastT); toastT = setTimeout(() => { el.className = 'toast'; }, 4800);
};
E.modal = (title, content) => {
  $('#mTitle').textContent = title; const b = $('#mBody'); b.innerHTML = '';
  if (typeof content === 'string') b.innerHTML = content; else b.appendChild(content);
  $('#modal').hidden = false; if (E.releaseMouse) E.releaseMouse(); return b;
};
$('#mClose').onclick = () => { $('#modal').hidden = true; };
$('#modal').addEventListener('pointerdown', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });

const stepKey = () => 'lab_step_' + curSec.id + '_' + mode;
E.saveStep = n => store.set(stepKey(), n);
E.loadStep = () => +(store.get(stepKey()) || 0);
function restart() {
  if (!window.confirm(lang === 'ar' ? 'تبدأ التركيب من الأول؟ (قراءات الجدول هتفضل محفوظة)' : 'Restart the assembly? (table readings are kept)')) return;
  E.saveStep(0); build(curSec);
}
let undoEl = null, undoT;
function hideUndo() { clearTimeout(undoT); if (undoEl) { undoEl.remove(); undoEl = null; } }
E.undo = fn => {
  hideUndo(); const ar = lang === 'ar';
  undoEl = document.createElement('div'); undoEl.setAttribute('role', 'status');
  undoEl.style.cssText = 'position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:200;display:flex;gap:12px;align-items:center;padding:8px 14px;border-radius:10px;background:#12202a;color:#fff;white-space:nowrap';
  const t = document.createElement('span'); t.textContent = ar ? 'اتمسح' : 'Deleted';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pill'; b.textContent = ar ? 'تراجع' : 'Undo';
  b.onclick = () => { hideUndo(); fn(); };
  undoEl.append(t, b); document.body.appendChild(undoEl); undoT = setTimeout(hideUndo, 6000);
};
window.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !running) return;
  $('#modal').hidden = true; toggleSettings(false); E.toggleBag(false);
});
E.setMenu = arr => {
  E.menuItems = arr || [];
  const box = $('#menu'); box.innerHTML = '';
  const add = (txt, fn, cls, label) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = cls || 'pill'; b.textContent = txt;
    if (label) b.setAttribute('aria-label', label); b.onclick = fn; box.appendChild(b);
  };
  E.menuItems.forEach(m => add(tr(m.label), m.fn));
  add(U().modeTag + (mode === 'guided' ? U().mG : U().mE), () => setMode(mode === 'guided' ? 'exam' : 'guided'), 'pill modepill');
  add(lang === 'ar' ? 'ابدأ من جديد' : 'Restart', restart);
  add('؟', () => showTutorial(), 'pill', U().tutT);
};
E.setStepBar = node => {
  const b = $('#stepBar'); if (!b) return; b.innerHTML = '';
  if (!node) { b.hidden = true; return; }
  const tog = document.createElement('button'); tog.type = 'button'; tog.className = 'sbtog'; tog.setAttribute('aria-label', 'toggle');
  const sync = () => { tog.textContent = b.classList.contains('min') ? '▸' : '▾'; };
  tog.onclick = () => { b.classList.toggle('min'); E.sbMin = b.classList.contains('min'); sync(); };
  if (E.sbMin === undefined) E.sbMin = small();
  b.classList.toggle('min', !!E.sbMin); sync();
  b.appendChild(tog); b.appendChild(node); b.hidden = false;
};
E.setCheck = node => { const c = $('#checkContent'); c.innerHTML = ''; c.appendChild(node); };
E.setPanel = (node, title) => {
  const b = $('#panelBody'); b.innerHTML = ''; b.appendChild(node);
  $('#panelHead').textContent = title || '';
};
E.showPanel = v => { $('#panel').hidden = !v; };

E.fetchPart = (btn, pose, part) => {
  if (btn.dataset.at && part) { part.pk.click(); return; }
  E.goTo(pose);
  if (!part) return;
  if (typeof pose === 'object') E.zoom = 1.7;
  btn.dataset.at = '1';
  btn.textContent = lang === 'ar' ? '✋ خد القطعة' : '✋ Pick it up';
  E.toast(lang === 'ar' ? 'دي القطعة اللي حواليها الدايرة. دوس عليها أو على «خد القطعة».' : 'This is the ringed part. Tap it, or tap "Pick it up".', 'good');
};
E.addInv = item => {
  if (!E.inv.find(i => i.id === item.id)) { E.inv.push(item); E.bagPulse = true; }
  if (TOUCH) { E.held = item.id; if (E.mod && E.mod.onHold) E.mod.onHold(item.id); }
  renderInv();
};
E.removeInv = id => { E.inv = E.inv.filter(i => i.id !== id); if (E.held === id) E.held = null; renderInv(); };
E.getHeld = () => E.held;
E.hold = id => { E.held = id; renderInv(); };
E.bagOpen = false;
function nearestDrop(x, y) {
  const r = cv.getBoundingClientRect(), v = new T.Vector3(); let best = null, bd = 1e9;
  E.pickables.forEach(p => {
    if (!p.drop || p.on === false) return;
    p.mesh.getWorldPosition(v); const d3 = v.distanceTo(camera.position); v.project(camera); if (v.z > 1) return;
    const sx = r.left + (v.x + 1) / 2 * r.width, sy = r.top + (1 - v.y) / 2 * r.height, d = Math.hypot(sx - x, sy - y);
    if (d < 90 && d < bd) { bd = d; best = { p: p, dist: d3 }; }
  });
  return best;
}
let actx = null;
function getAudio() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function zipSound(open) {
  if (!S.sound) return; const a = getAudio(); if (!a) return;
  const t0 = a.currentTime + 0.02, dur = 0.5, n = 30, sr = a.sampleRate;
  const master = a.createGain(); master.gain.value = 0.55; master.connect(a.destination);
  const tick = a.createBuffer(1, Math.floor(sr * 0.016), sr), td = tick.getChannelData(0);
  for (let i = 0; i < td.length; i++) td[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / td.length, 2.2);
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), prog = open ? k : 1 - k;
    const t = t0 + dur * k + (Math.random() - 0.5) * 0.004;
    const src = a.createBufferSource(); src.buffer = tick;
    const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400 + prog * 3600; bp.Q.value = 5;
    const g = a.createGain(); g.gain.value = 0.55 + Math.random() * 0.45;
    src.connect(bp); bp.connect(g); g.connect(master); src.start(t);
  }
  const nb = a.createBuffer(1, Math.floor(sr * dur), sr), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const rasp = a.createBufferSource(); rasp.buffer = nb;
  const rf = a.createBiquadFilter(); rf.type = 'bandpass'; rf.Q.value = 1.2;
  rf.frequency.setValueAtTime(open ? 2600 : 6200, t0); rf.frequency.linearRampToValueAtTime(open ? 6200 : 2600, t0 + dur);
  const rg = a.createGain(); rg.gain.setValueAtTime(0.0001, t0); rg.gain.linearRampToValueAtTime(0.16, t0 + 0.05); rg.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  rasp.connect(rf); rf.connect(rg); rg.connect(master); rasp.start(t0);
  const th = a.createBuffer(1, Math.floor(sr * 0.05), sr), thd = th.getChannelData(0);
  for (let i = 0; i < thd.length; i++) thd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / thd.length, 3);
  const ts = a.createBufferSource(); ts.buffer = th; const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
  const tg = a.createGain(); tg.gain.value = 0.7; ts.connect(lp); lp.connect(tg); tg.connect(master); ts.start(t0 + dur);
}

E.toggleBag = force => {
  if (TOUCH) return;
  const want = force !== undefined ? force : !E.bagOpen;
  if (want === E.bagOpen) return;
  E.bagOpen = want;
  if (want && E.releaseMouse) E.releaseMouse();
  zipSound(want);
  renderInv();
};
function dropItem(id, x, y) {
  const ar = lang === 'ar';
  E.held = id; if (E.mod && E.mod.onHold) E.mod.onHold(id);
  const t = nearestDrop(x, y);
  if (!t) { renderInv(); E.toast(ar ? 'سيب القطعة على الدايرة الصفرا في الجهاز' : 'Drop the part onto the yellow ring on the apparatus', 'bad'); return; }
  if (t.dist > (t.p.dist || 3)) { renderInv(); E.toast(U().far, 'bad'); return; }
  t.p.click();
  if (!E.inv.length) E.toggleBag(false); else renderInv();
}
const ICON_BAG = '<svg class="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5V4a3 3 0 0 1 6 0v1"/><path d="M6 10a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M9 15h6v3H9z"/><path d="M6 11h12"/></svg>';
let drawer = null;
function renderInv() {
  const box = $('#inv'), ar = lang === 'ar'; box.innerHTML = '';
  if (TOUCH) {
    if (drawer) drawer.remove(); drawer = null;
    const it = E.held && E.inv.find(i => i.id === E.held);
    if (it) {
      const chip = document.createElement('div'); chip.className = 'heldchip';
      chip.innerHTML = '<i style="--c:' + (it.color || '#aaa') + '"></i><span>' + U().hold + ': ' + tr(it.name) + '</span>';
      const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'drop');
      x.onclick = () => { E.held = null; if (E.mod && E.mod.onHold) E.mod.onHold(null); renderInv(); };
      chip.appendChild(x); box.appendChild(chip);
    }
    return;
  }
  if (!drawer) { drawer = document.createElement('div'); drawer.id = 'bagDrawer'; drawer.className = 'bagdrawer'; $('#lab').appendChild(drawer); }
  const panel = drawer; panel.innerHTML = ''; panel.classList.toggle('open', !!E.bagOpen);
  const head = document.createElement('div'); head.className = 'baghead';
  head.innerHTML = '<b>' + ICON_BAG + ' ' + (ar ? 'الشنطة' : 'Bag') + '</b>';
  const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'close'); x.onclick = () => E.toggleBag(false); head.appendChild(x);
  panel.appendChild(head);
  const hint = document.createElement('div'); hint.className = 'baghint';
  hint.textContent = E.inv.length ? (ar ? 'اسحب القطعة وسيبها على الدايرة الصفرا في الجهاز (أو اضغط عليها عشان تمسكها)' : 'Drag a part onto the yellow ring on the apparatus (or tap it to hold it)') : (ar ? 'الشنطة فاضية. دوّر على القطع فوق الدكك والترابيزات وخدها.' : 'The bag is empty. Look for parts on the benches and tables.');
  panel.appendChild(hint);
  const grid = document.createElement('div'); grid.className = 'baggrid'; panel.appendChild(grid);
  E.inv.forEach(i => {
    const c = document.createElement('div'); c.className = 'bagitem' + (E.held === i.id ? ' held' : ''); c.dataset.id = i.id;
    c.innerHTML = '<i style="--c:' + (i.color || '#aaa') + '"></i><span>' + tr(i.name) + '</span>' + (E.held === i.id ? '<em>' + U().hold + '</em>' : '');
    let sx = 0, sy = 0, dragging = false, ghost = null, pid = null;
    c.addEventListener('pointerdown', e => { pid = e.pointerId; sx = e.clientX; sy = e.clientY; dragging = false; c.setPointerCapture(pid); e.preventDefault(); });
    c.addEventListener('pointermove', e => {
      if (e.pointerId !== pid) return;
      if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 7) {
        dragging = true; ghost = document.createElement('div'); ghost.className = 'bagghost';
        ghost.innerHTML = c.innerHTML; ghost.firstElementChild.style.setProperty('--c', i.color || '#aaa'); document.body.appendChild(ghost);
        panel.classList.add('dragging'); c.classList.add('lifted');
      }
      if (ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; }
    });
    const end = e => {
      if (e.pointerId !== pid) return; pid = null;
      if (ghost) { ghost.remove(); ghost = null; }
      panel.classList.remove('dragging'); c.classList.remove('lifted');
      if (e.type === 'pointercancel') return;
      if (!dragging) { E.held = E.held === i.id ? null : i.id; renderInv(); if (E.mod && E.mod.onHold) E.mod.onHold(E.held); return; }
      const r = panel.getBoundingClientRect();
      if (E.bagOpen && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return;
      dropItem(i.id, e.clientX, e.clientY);
    };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    grid.appendChild(c);
  });
  const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'bagBtn'; btn.className = 'bagbtn' + (E.bagOpen ? ' on' : '') + (E.bagPulse ? ' pulse' : '');
  E.bagPulse = false;
  btn.innerHTML = ICON_BAG + '<span>' + (ar ? 'الشنطة' : 'Bag') + ' <kbd>B</kbd></span><b class="bagcount">' + E.inv.length + '</b>';
  btn.onclick = () => E.toggleBag();
  box.appendChild(btn);
}

E.addPickable = p => { p.mesh.userData.pk = p; E.pickables.push(p); return p; };
E.removePickable = p => { E.pickables = E.pickables.filter(q => q !== p); };

function renderStations() {
  const u = U(), list = [['table', u.stTable], ['benchL', u.stL], ['benchB', u.stB]].concat((E.extraSt || []).map(x => [x.id, tr(x.label)]));
  [$('#labStations'), $('#navBar')].forEach(box => {
    if (!box) return; box.innerHTML = '';
    list.forEach(s => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = s[1]; b.onclick = () => E.goTo(s[0]); box.appendChild(b);
    });
  });
}
function buildDock() {
  if ($('#dock')) return;
  const d = document.createElement('div'); d.id = 'dock'; d.className = 'dock';
  d.innerHTML = '<div id="stepBar" class="stepbar" hidden></div><div id="navBar" class="navbar"></div>';
  $('.hud').appendChild(d);
}

function setMode(m) {
  if (m === mode) return;
  const inLab = running && !$('#lab').hidden && curSec;
  if (inLab && !window.confirm(U().modeAsk)) return;
  mode = m; store.set('lab_mode', m); document.body.classList.toggle('guided', mode === 'guided');
  if (inLab) build(curSec); else renderHome();
}
function showTutorial() {
  const u = U(), touch = window.matchMedia('(pointer:coarse)').matches;
  const slides = [
    [u.tut1T, E.D && E.D.tut1 ? tr(E.D.tut1) : u.tut1],
    [u.tut2T, touch ? u.tut2t : u.tut2m],
    [u.tut3T, mode === 'guided' ? u.tut3g : u.tut3e]
  ];
  let i = 0;
  const b = E.modal(u.tutT, '<div class="tut"></div>'), box = b.querySelector('.tut');
  const draw = () => {
    box.innerHTML = '<div class="tutdots">' + slides.map((_, k) => '<i class="' + (k === i ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<h3>' + slides[i][0] + '</h3><p>' + slides[i][1] + '</p><div class="row tutbtn">' +
      (i > 0 ? '<button class="btn" type="button" id="tP">' + u.tPrev + '</button>' : '') +
      '<button class="btn main" type="button" id="tN">' + (i < slides.length - 1 ? u.tNext : u.tGo) + '</button></div>';
    const p = box.querySelector('#tP'); if (p) p.onclick = () => { i--; draw(); };
    box.querySelector('#tN').onclick = () => { if (i < slides.length - 1) { i++; draw(); } else $('#modal').hidden = true; };
  };
  draw();
}
function renderHudText() {
  const u = U();
  $('#rotateTxt').textContent = lang === 'ar' ? 'لف الموبايل بالعرض عشان تكمل' : 'Rotate your phone to landscape to continue'; $('#backBtn').textContent = u.back; paintSeat(); $('#checkHead').textContent = u.tasks; $('#ctrlHint').textContent = u.hint;
  $('#mClose').setAttribute('aria-label', u.close);
  $('#labLang').textContent = lang === 'ar' ? 'EN' : 'عربي';
  if (E.D) { $('#labTitle').textContent = tr(E.D.title); document.title = u.brand + ' | ' + tr(E.D.title); }
  renderStations(); renderInv();
  if (E.mod && E.mod.onLang) E.mod.onLang();
  if (E.paintBoard) E.paintBoard();
}
$('#checkHead').onclick = () => { if (!$('#check').classList.toggle('closed') && small()) $('#panel').classList.add('closed'); };
$('#panelHead').onclick = () => { if (!$('#panel').classList.toggle('closed') && small()) $('#check').classList.add('closed'); };

const sit = { on: false, k: 0, tilt: 0, dx: 0, dz: 0, fov: 0, chair: null };
const small = () => window.matchMedia('(pointer:coarse), (max-width:860px)').matches;
const ramp = (a, b, k) => { const x = Math.max(0, Math.min(1, (k - a) / (b - a))); return x * x * (3 - 2 * x); };
function makeChair() {
  const g = new T.Group();
  const wood = new T.MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.7 }), pad = new T.MeshStandardMaterial({ color: 0x26445c, roughness: 0.9 });
  const box = (w, h, d, x, y, z, m) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); };
  box(0.44, 0.04, 0.42, 0, 0.46, 0, wood); box(0.4, 0.04, 0.38, 0, 0.5, 0, pad);
  [-0.19, 0.19].forEach(x => { box(0.045, 0.46, 0.045, x, 0.23, -0.18, wood); box(0.045, 0.98, 0.045, x, 0.49, 0.19, wood); });
  box(0.42, 0.16, 0.03, 0, 0.87, 0.19, pad);
  return g;
}
const SEAT = { z: 1.14, pitch: -0.7, fov: 50 };
function sitDown() {
  const t = STATIONS.table;
  if (sit.on || (!mv && Math.hypot(player.x - t.x, player.z - t.z) > 1)) return;
  if (!mv) E.goTo('table');
  if (sit.on) return;
  const to = mv ? { x: mv.tx, z: mv.tz, p: mv.tp } : { x: player.x, z: player.z, p: player.pitch };
  const own = E.D && (typeof E.D.seat === 'function' ? E.D.seat(E.loadStep()) : E.D.seat);
  const seat = Math.hypot(to.x - t.x, to.z - t.z) < 0.05 ? Object.assign({ x: to.x }, SEAT, own) : null;
  sit.on = true;
  sit.dx = seat ? seat.x - to.x : 0;
  sit.dz = seat ? to.z - seat.z : 0;
  sit.tilt = seat ? seat.pitch - to.p : Math.min(0, -0.35 - to.p);
  sit.fov = seat ? seat.fov : S.fov - (TOUCH ? (E.D && E.D.zoom != null ? E.D.zoom : 8) : 5);
  if (!sit.chair || sit.chair.parent !== E.root) { sit.chair = makeChair(); E.root.add(sit.chair); }
  $('#lab').classList.add('focus');
  paintSeat();
}
E.sit = sitDown;
E.stand = () => { sit.on = false; $('#lab').classList.remove('focus'); paintSeat(); };
function paintSeat() {
  const ar = lang === 'ar';
  $('#standBtn').textContent = sit.on ? (ar ? '🚶 قوم' : '🚶 Stand up') : (ar ? '🪑 اقعد' : '🪑 Sit');
  $('#zoomLbl').textContent = ar ? 'تقريب' : 'Zoom';
  $('#zoomIn').setAttribute('aria-label', ar ? 'قرّب' : 'Zoom in');
  $('#zoomOut').setAttribute('aria-label', ar ? 'ابعد' : 'Zoom out');
}
const setZoom = z => { E.zoom = Math.max(1, Math.min(2.6, z)); };
$('#zoomIn').onclick = () => setZoom(E.zoom * 1.3);
$('#zoomOut').onclick = () => setZoom(E.zoom / 1.3);
$('#gl').addEventListener('wheel', e => { e.preventDefault(); setZoom(E.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)); }, { passive: false });
$('#standBtn').onclick = () => { if (sit.on) E.stand(); else { E.goTo('table'); } };
function placeCamera(dt) {
  const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (calm) sit.k = +sit.on;
  else if (!sit.on) sit.k = Math.max(0, sit.k - dt / 1.3);
  else if (!mv) sit.k = Math.min(1, sit.k + dt / 2);
  const k = sit.k, t = STATIONS.table, fz = t.z - sit.dz, fx = t.x + sit.dx;
  const pull = ramp(0, 0.4, k), down = ramp(0.4, 0.88, k);
  const look = Math.sin(Math.PI * ramp(0, 0.55, k));
  const lean = Math.sin(Math.PI * down);
  const settle = Math.sin(Math.PI * ramp(0.88, 1, k));
  if (sit.chair) {
    const side = (1 - pull) * 0.7, c = Math.cos(t.yaw), n = Math.sin(t.yaw);
    sit.chair.visible = k > 0;
    sit.chair.position.set(fx + c * side + n * 0.14, 0, fz - n * side + c * 0.14);
    sit.chair.rotation.y = t.yaw;
    if (k > 0 && k < 1) E.shadowDirty = true;
  }
  const fwd = 0.08 * lean + 0.04 * down;
  camera.position.set(player.x - Math.sin(player.yaw) * fwd + sit.dx * down, player.eye - 0.34 * down + 0.015 * settle, player.z - Math.cos(player.yaw) * fwd - sit.dz * down);
  camera.rotation.set(player.pitch + sit.tilt * down - 0.3 * look - 0.16 * lean, player.yaw - 0.45 * look, 0, 'YXZ');
  const fov = (S.fov + ((sit.fov || S.fov) - S.fov) * down) / E.zoom;
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
}
E.goTo = (name, instant) => {
  E.zoom = 1;
  if (name !== 'table' || instant) E.stand();
  if (instant) sit.k = 0;
  vel.x = vel.z = 0;
  const s = typeof name === 'object' ? name : STATIONS[name]; if (!s) return;
  if (instant) { Object.assign(player, { x: s.x, z: s.z, yaw: s.yaw, pitch: s.pitch }); mv = null; if (name === 'table') sitDown(); return; }
  let dy = ((s.yaw - player.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  mv = { fx: player.x, fz: player.z, fy: player.yaw, fp: player.pitch, tx: s.x, tz: s.z, ty: player.yaw + dy, tp: s.pitch, t: 0, dur: 0.9 };
  if (name === 'table') sitDown();
};
function collide(p) {
  const R = 0.28;
  p.x = Math.max(-3.7, Math.min(3.7, p.x)); p.z = Math.max(-3.2, Math.min(3.2, p.z));
  E.colliders.forEach(c => {
    const x0 = c.x0 - R, x1 = c.x1 + R, z0 = c.z0 - R, z1 = c.z1 + R;
    if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) {
      const dl = p.x - x0, dr = x1 - p.x, dt = p.z - z0, db = z1 - p.z, m = Math.min(dl, dr, dt, db);
      if (m === dl) p.x = x0; else if (m === dr) p.x = x1; else if (m === dt) p.z = z0; else p.z = z1;
    }
  });
}
const vel = { x: 0, z: 0 };
function updatePlayer(dt) {
  if (mv && !(sit.k > 0 && !sit.on)) {
    vel.x = vel.z = 0;
    mv.t += dt; const k = Math.min(1, mv.t / mv.dur), e = k * k * (3 - 2 * k);
    player.x = mv.fx + (mv.tx - mv.fx) * e; player.z = mv.fz + (mv.tz - mv.fz) * e;
    player.yaw = mv.fy + (mv.ty - mv.fy) * e; player.pitch = mv.fp + (mv.tp - mv.fp) * e;
    if (k >= 1) mv = null;
  } else if (!mv) {
    const k = E.keys;
    if (k.arrowleft) player.yaw += 1.8 * dt; if (k.arrowright) player.yaw -= 1.8 * dt;
    if (k.arrowup) player.pitch = Math.min(1.2, player.pitch + 1.4 * dt); if (k.arrowdown) player.pitch = Math.max(-1.2, player.pitch - 1.4 * dt);
    let vx = sit.k > 0 ? 0 : (k.d ? 1 : 0) - (k.a ? 1 : 0) + E.joy.x;
    let vy = sit.k > 0 ? 0 : (k.w ? 1 : 0) - (k.s ? 1 : 0) + E.joy.y;
    const m = Math.hypot(vx, vy); if (m > 1) { vx /= m; vy /= m; }
    const sp = k.shift ? 2.6 : 1.5, sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
    const tx = (cos * vx - sin * vy) * sp, tz = (-sin * vx - cos * vy) * sp;
    const ease = 1 - Math.exp(-dt * (vx || vy ? 12 : 16));
    vel.x += (tx - vel.x) * ease; vel.z += (tz - vel.z) * ease;
    if (!vx && !vy && Math.hypot(vel.x, vel.z) < 0.03) vel.x = vel.z = 0;
    if (vel.x || vel.z) { player.x += vel.x * dt; player.z += vel.z * dt; collide(player); }
  }
  placeCamera(dt);
}

const ray = new T.Raycaster(), ndc = new T.Vector2();
function pickAt(cx, cy) {
  const r = cv.getBoundingClientRect();
  ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const list = E.pickables.filter(p => p.on !== false);
  const meshes = list.map(p => p.mesh);
  let hits = ray.intersectObjects(meshes, false);
  if (!hits.length && TOUCH && pickAt.fat) {
    const pad = 26;
    for (const [ox, oy] of [[pad, 0], [-pad, 0], [0, pad], [0, -pad], [pad, pad], [-pad, pad], [pad, -pad], [-pad, -pad]]) {
      ndc.set((cx + ox - r.left) / r.width * 2 - 1, -((cy + oy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      hits = ray.intersectObjects(meshes, false); if (hits.length) break;
    }
  }
  if (!hits.length) return null;
  return { p: hits[0].object.userData.pk, dist: hits[0].distance };
}
pickAt.fat = false;
const drags = new Map();
let pinch = null;
let hover = null, flushHover = () => {};
function setupPointer() {
  const SENS = 0.0022 * 1, locked = () => document.pointerLockElement === cv;
  const cross = $('#xhair');
  const clickPick = (x, y) => {
    const h = pickAt(x, y);
    if (h) { if (h.dist > (h.p.dist || 3)) E.toast(U().far, 'bad'); else { if (TOUCH && navigator.vibrate) navigator.vibrate(18); h.p.click(); } }
  };
  document.addEventListener('pointerlockchange', () => {
    hover = null;
    const hh = $('#ctrlHint'); if (hh) hh.style.display = locked() ? 'none' : '';
    if (locked()) { $('#tip').hidden = true; cv.classList.remove('hand'); }
  });
  E.releaseMouse = () => { if (locked()) document.exitPointerLock(); };
  cv.addEventListener('pointerdown', e => {
    $('#tip').hidden = true;
    if (e.pointerType === 'mouse' && cv.requestPointerLock) {
      if (locked()) { clickPick(cv.getBoundingClientRect().left + cv.clientWidth / 2, cv.getBoundingClientRect().top + cv.clientHeight / 2); }
      else { const h = pickAt(e.clientX, e.clientY); if (h) clickPick(e.clientX, e.clientY); try { cv.requestPointerLock(); } catch (er) {} }
      return;
    }
    cv.setPointerCapture(e.pointerId); drags.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: 0 });
    if (drags.size === 2) { const [a, b] = [...drags.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: E.zoom }; a.moved = b.moved = 99; }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') {
      if (locked()) {
        mv = null;
        player.yaw -= e.movementX * SENS * S.sens;
        player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch - e.movementY * SENS * S.sens * (S.invY ? -1 : 1)));
      }
      hover = { x: e.clientX, y: e.clientY };
      return;
    }
    const d = drags.get(e.pointerId);
    if (d) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; d.moved += Math.abs(dx) + Math.abs(dy);
      if (drags.size > 1) {
        const [a, b] = [...drags.values()]; d.moved = 99;
        if (pinch) E.zoom = Math.max(1, Math.min(2.6, pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d));
        return;
      }
      if (d.moved > 7) { mv = null; player.yaw -= dx * 0.0042; player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch - dy * 0.0042)); }
    }
  });
  flushHover = () => {
    if (!hover) return;
    const { x, y } = hover; hover = null;
    if (locked()) {
        const h = pickAt(cv.getBoundingClientRect().left + cv.clientWidth / 2, cv.getBoundingClientRect().top + cv.clientHeight / 2), tip = $('#tip');
        cross.classList.toggle('on', !!(h && h.dist <= (h.p.dist || 3)));
        if (h && h.p.name) { tip.hidden = false; tip.textContent = tr(h.p.name); tip.style.left = '50%'; tip.style.top = 'calc(50% + 28px)'; }
        else tip.hidden = true;
    } else {
        const h = pickAt(x, y), tip = $('#tip');
        cv.classList.toggle('hand', !!h);
        if (h && h.p.name) { tip.hidden = false; tip.textContent = tr(h.p.name); tip.style.left = x + 'px'; tip.style.top = y + 'px'; }
        else tip.hidden = true;
    }
  };
  const up = e => {
    const d = drags.get(e.pointerId); drags.delete(e.pointerId);
    if (d && d.moved <= 8 && e.type === 'pointerup') { pickAt.fat = true; clickPick(e.clientX, e.clientY); pickAt.fat = false; }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { if (!locked()) { hover = null; $('#tip').hidden = true; } });
  const keyName = e => {
    const c = e.code || '';
    if (c.startsWith('Key')) return c.slice(3).toLowerCase();
    if (c.startsWith('Arrow')) return c.toLowerCase();
    if (c === 'ShiftLeft' || c === 'ShiftRight') return 'shift';
    return (e.key || '').toLowerCase();
  };
  window.addEventListener('keydown', e => {
    if (!running || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const n = keyName(e); E.keys[n] = true;
    if (sit.on && (n === 'w' || n === 'a' || n === 's' || n === 'd')) E.stand();
    if (n.startsWith('arrow') || n === ' ') e.preventDefault();
  });
  window.addEventListener('keyup', e => { E.keys[keyName(e)] = false; });
  window.addEventListener('blur', () => { E.keys = {}; });

  const joy = $('#joy'), knob = joy.firstElementChild; let jid = null;
  const jm = e => {
    const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const m = r.width / 2 - 6, d = Math.hypot(dx, dy); if (d > m) { dx *= m / d; dy *= m / d; }
    E.joy.x = dx / m; E.joy.y = -dy / m; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
  };
  joy.addEventListener('pointerdown', e => { jid = e.pointerId; joy.setPointerCapture(jid); mv = null; jm(e); });
  joy.addEventListener('pointermove', e => { if (e.pointerId === jid) jm(e); });
  ['pointerup', 'pointercancel'].forEach(n => joy.addEventListener(n, e => {
    if (e.pointerId === jid) { jid = null; E.joy.x = E.joy.y = 0; knob.style.transform = ''; }
  }));
}

function init() {
  if (inited) return;
  cv = $('#gl');
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (running) showFail(); });
  renderer = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = EXPOSURE[exposureIdx];
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  scene = new T.Scene(); scene.background = new T.Color(0x1a2128);
  camera = new T.PerspectiveCamera(S.fov, 1, 0.03, 40); scene.add(camera); E.camera = camera;
  buildEnv();
  buildDock(); setupPointer(); buildSettingsUI();
  new ResizeObserver(resize).observe(cv); window.addEventListener('resize', resize);
  inited = true;
}
function resize() {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
function buildEnv() {
  try {
    const pm = new T.PMREMGenerator(renderer), s = new T.Scene();
    s.add(new T.Mesh(new T.BoxGeometry(26, 10, 22), new T.MeshBasicMaterial({ color: 0x8c969e, side: T.BackSide })));
    const panel = (w, h, x, y, z, rx, ry, c) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c, c, c * 0.95), side: T.DoubleSide }));
      m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m);
    };
    [-5, 0, 5].forEach(x => [-4, 4].forEach(z => panel(3, 1, x, 4.9, z, Math.PI / 2, 0, 7)));
    [-6, 0, 6].forEach(z => panel(2.5, 3, 12.9, 2, z, 0, -Math.PI / 2, 3.5));
    scene.environment = pm.fromScene(s, 0.03).texture; scene.userData.env = scene.environment; pm.dispose();
  } catch (e) {  }
}

function disposeRoot() {
  if (!E.root) return;
  E.root.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }
  });
  scene.remove(E.root);
}

function roomMat(color, o) {
  o = o || {};
  if ((o.metalness || 0) >= 0.2 || (o.roughness !== undefined && o.roughness < 0.45) || o.transparent) return E.std(color, o);
  const p = { color: color };
  if (o.map) p.map = o.map;
  if (o.emissive !== undefined) { p.emissive = o.emissive; p.emissiveIntensity = o.emissiveIntensity; }
  return new T.MeshLambertMaterial(p);
}
function buildRoom() {
  const std = roomMat, box = E.box;
  const floorTex = E.tex(256, 256, (c, w, h) => {
    c.fillStyle = '#c3c6c1'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) { c.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,' + Math.random() * 0.1 + ')' : 'rgba(70,70,70,' + Math.random() * 0.08 + ')'; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    c.strokeStyle = '#9ea19c'; c.lineWidth = 4; c.strokeRect(0, 0, w, h);
    c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
  }, 8 / 1.2, 7 / 1.2);
  const floor = new T.Mesh(new T.PlaneGeometry(8, 7), std(0xffffff, { map: floorTex, roughness: 0.55, metalness: 0.02 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; E.root.add(floor);

  const paint = std(0xe9ece7, { roughness: 0.95 }), teal = std(0x4a8588, { roughness: 0.85 });
  const wall = (w, x, z, ry) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; E.root.add(g);
    box(w, 2.1, 0.06, paint, 0, 2.15, 0, g, false, true); box(w, 1.1, 0.06, teal, 0, 0.55, 0, g, false, true);
    box(w, 0.05, 0.08, std(0xdfe3de), 0, 1.12, 0.01, g, false, true);
  };
  wall(8, 0, -3.5, 0); wall(8, 0, 3.5, Math.PI); wall(7, -4, 0, Math.PI / 2); wall(7, 4, 0, -Math.PI / 2);
  box(8, 0.05, 7, std(0xf4f4f1, { roughness: 1 }), 0, 3.2, 0, E.root, false, false);

  const lightMat = std(0xffffff, { emissive: 0xfff3dc, emissiveIntensity: 1.6 });
  [-2.2, 2.2].forEach(x => [-1.8, 0, 1.8].forEach(z => box(1.2, 0.04, 0.3, lightMat, x, 3.16, z, E.root, false, false)));
  E.root.add(new T.HemisphereLight(0xdfe9f2, 0x8d8a85, 0.35));
  [[0, -1.6], [0, 1.8]].forEach(p => {
    const l = new T.PointLight(0xfff1dc, 1.05, 11, 1.4); l.position.set(p[0], 3.0, p[1]); E.root.add(l);
  });
  const sun = new T.DirectionalLight(0xfff0d6, 1.15); sun.position.set(7, 6, -1.5); sun.target.position.set(0, 0.9, 0.5);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  E.root.add(sun); E.root.add(sun.target);

  const frame = std(0xf0f0ec, { roughness: 0.6 }), glass = new T.MeshBasicMaterial({ color: 0xcfe7ff });
  [-2, 0, 2].forEach(z => {
    box(0.06, 1.45, 1.55, frame, 3.95, 1.8, z, E.root, false, false);
    box(0.02, 1.3, 1.4, glass, 3.91, 1.8, z, E.root, false, false);
    box(0.03, 1.3, 0.04, frame, 3.9, 1.8, z, E.root, false, false); box(0.03, 0.04, 1.4, frame, 3.9, 1.8, z, E.root, false, false);
    box(0.18, 0.04, 1.65, frame, 3.9, 1.06, z, E.root, false, false);
  });
  const wood = std(0x9a6b3f, { roughness: 0.6 });
  box(1.05, 2.1, 0.07, wood, -2.6, 1.05, 3.46, E.root, false, false);
  box(0.04, 0.04, 0.12, std(0xb8bcc0, { metalness: 1, roughness: 0.3 }), -2.2, 1.05, 3.4, E.root, false, false);
  box(0.4, 0.5, 0.01, std(0xd9e8f2, { roughness: 0.2 }), -2.6, 1.6, 3.42, E.root, false, false);

  const boardCv = document.createElement('canvas'); boardCv.width = 1024; boardCv.height = 400;
  const boardTex = new T.CanvasTexture(boardCv); boardTex.encoding = T.sRGBEncoding; boardTex.anisotropy = 2;
  E.paintBoard = () => {
    const c = boardCv.getContext('2d'); c.fillStyle = '#f7f8f5'; c.fillRect(0, 0, 1024, 400);
    c.fillStyle = '#1d4e89'; c.font = '700 64px Segoe UI, Tahoma, sans-serif'; c.textAlign = 'center';
    c.direction = lang === 'ar' ? 'rtl' : 'ltr';
    c.fillText(E.D ? tr(E.D.title) : '', 512, 110);
    c.fillStyle = '#c0392b'; c.font = '600 56px Segoe UI, sans-serif'; c.direction = 'ltr';
    c.fillText(E.D && E.D.formula ? E.D.formula : '', 512, 230);
    c.fillStyle = '#3b4a56'; c.font = '34px Segoe UI, Tahoma, sans-serif';
    c.fillText(E.D && E.D.board ? tr(E.D.board) : '', 512, 320);
    boardTex.needsUpdate = true;
  };
  E.paintBoard();
  box(3.12, 1.3, 0.02, std(0xb9c0c5, { metalness: 0.8, roughness: 0.35 }), 0, 1.9, -3.48, E.root, false, false);
  box(3.0, 1.18, 0.02, new T.MeshStandardMaterial({ map: boardTex, roughness: 0.25 }), 0, 1.9, -3.465, E.root, false, false);
  box(2.4, 0.04, 0.08, std(0xb9c0c5, { metalness: 0.8, roughness: 0.35 }), 0, 1.3, -3.44, E.root, false, false);

  const epoxy = std(0x23282b, { roughness: 0.28, metalness: 0.05 }), cab = std(0xd7d5cd, { roughness: 0.7 }), door = std(0xc9c7be, { roughness: 0.7 });
  const bench = (x0, x1, z0, z1, doorsAlong) => {
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    box(w, 0.05, d, epoxy, cx, 0.875, cz); box(w - 0.04, 0.82, d - 0.04, cab, cx, 0.41, cz);
    const n = Math.round((doorsAlong === 'z' ? d : w) / 0.6);
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n - 0.5;
      if (doorsAlong === 'z') box(0.02, 0.7, d / n - 0.04, door, x1 - 0.02 + 0.015, 0.42, cz + k * d, E.root, false, false);
      else box(w / n - 0.04, 0.7, 0.02, door, cx + k * w, 0.42, z1 - 0.02 + 0.015, E.root, false, false);
    }
    E.colliders.push({ x0: x0, x1: x1, z0: z0, z1: z1 });
  };
  bench(-4, -3.25, -2.7, 2.7, 'z');
  bench(-3.2, 3.2, -3.5, -2.85, 'x');
  box(0.26, 0.04, 4.6, std(0xb78a5a, { roughness: 0.6 }), -3.86, 1.75, 0, E.root, false, true);
  const cols = [0x3f8f5a, 0x4f9bd0, 0xd9a43a, 0xb9506a, 0x7a6bb0];
  for (let i = 0; i < 12; i++) {
    const c = cols[i % cols.length], z = -2.05 + i * 0.37;
    const bot = new T.Mesh(new T.CylinderGeometry(0.045, 0.05, 0.2, 16), new T.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.55, roughness: 0.15 }));
    bot.position.set(-3.86, 1.87, z); E.root.add(bot);
    E.cyl(0.016, 0.02, 0.07, std(0x222222), -3.86, 2.0, z, E.root, 10);
  }
  box(0.6, 2.0, 0.55, std(0xaeb6bb, { roughness: 0.5, metalness: 0.3 }), 3.55, 1.0, -3.2);
  box(0.5, 1.1, 0.02, new T.MeshStandardMaterial({ color: 0xcfe3ee, transparent: true, opacity: 0.35, roughness: 0.1 }), 3.55, 1.45, -2.92, E.root, false, false);
  E.colliders.push({ x0: 3.25, x1: 3.85, z0: -3.5, z1: -2.9 });

  const woodTex = E.tex(512, 256, (c, w, h) => {
    c.fillStyle = '#c99d66'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { c.strokeStyle = 'rgba(' + (90 + Math.random() * 40) + ',60,30,' + Math.random() * 0.25 + ')'; c.lineWidth = 1 + Math.random() * 2; const y = Math.random() * h; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + Math.random() * 8 - 4, w * 0.6, y + Math.random() * 8 - 4, w, y + Math.random() * 6 - 3); c.stroke(); }
  }, 1, 1);
  box(2.0, 0.045, 0.9, std(0xffffff, { map: woodTex, roughness: 0.55 }), 0, 0.8775, 0.5);
  const leg = std(0x30363a, { roughness: 0.4, metalness: 0.5 });
  [[-0.94, 0.1], [0.94, 0.1], [-0.94, 0.9], [0.94, 0.9]].forEach(p => box(0.06, 0.855, 0.06, leg, p[0], 0.4275, p[1]));
  box(1.9, 0.08, 0.04, leg, 0, 0.78, 0.08); box(1.9, 0.08, 0.04, leg, 0, 0.78, 0.92);
  E.colliders.push({ x0: -1.0, x1: 1.0, z0: 0.05, z1: 0.95 });
  [-0.75, 0.85].forEach(x => {
    E.cyl(0.18, 0.18, 0.04, std(0x2c5f7c, { roughness: 0.6 }), x, 0.62, 1.45);
    E.cyl(0.02, 0.02, 0.6, leg, x, 0.31, 1.45, E.root, 8); E.cyl(0.2, 0.2, 0.02, leg, x, 0.01, 1.45);
    E.colliders.push({ x0: x - 0.2, x1: x + 0.2, z0: 1.25, z1: 1.65 });
  });
  if (window.LAB_DECOR) window.LAB_DECOR(E, T, std);
}

function clearAll() {
  hideUndo(); E.keepAwake(false);
  disposeRoot(); E.root = new T.Group(); scene.add(E.root);
  E.bagOpen = false; E.ticks = []; E.pickables = []; E.colliders = []; E.inv = []; E.held = null; E.mod = null; E.menuItems = [];
  $('#modal').hidden = true; $('#panel').hidden = true; $('#menu').innerHTML = '';
  $('#checkContent').innerHTML = ''; $('#panelBody').innerHTML = '';
  $('#panel').classList.toggle('closed', small());
  E.setStepBar && E.setStepBar(null);
  if (mode === 'guided' || small()) { $('#check').classList.add('closed'); } else { $('#check').classList.remove('closed'); }
}
function build(sec) {
  clearAll();
  E.D = window.LAB_DATA[sec.id]; STATIONS.table = Object.assign({}, TABLE0, E.D.table || {}); Object.keys(STATIONS).forEach(k => { if (['table', 'benchL', 'benchB'].indexOf(k) < 0) delete STATIONS[k]; });
  E.extraSt = (E.D.stations || []).concat(window.LAB_NOTEBOOK.station); E.nb = null; E.extraSt.forEach(x => { STATIONS[x.id] = x.pos; }); buildRoom();
  E.mod = E.D.create(E) || {};
  window.LAB_NOTEBOOK.build(E, sec.id);
  applyAll();
  renderHudText(); E.goTo('table', true);
  $('#loading').classList.add('off');
  if (!store.get('lab_tut')) { store.set('lab_tut', '1'); showTutorial(); }
  running = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
}
let PR_MAX = Math.min(window.devicePixelRatio || 1, 1.25), PR_MIN = 0.5;
let curPR = PR_MAX, fN = 0, accMs = 0, accN = 0, lastRender = 0;
let statEl = null, statN = 0, statT = 0, lite = false, gpuName = '';
const S = Object.assign({ q: 'auto', shadows: true, fps: 60, sens: 1, invY: false, fov: 62, sound: true }, (() => { try { return JSON.parse(store.get('lab_set') || '{}'); } catch (e) { return {}; } })());
const saveS = () => store.set('lab_set', JSON.stringify(S));
const LV = { low: { sh: 0, env: 0, tone: 0, pl: 0, pr: 1 }, mid: { sh: 1, env: 1, tone: 1, pl: 1, pr: 1.25 }, high: { sh: 1, env: 1, tone: 1, pl: 1, pr: 1.75 } };
let level = 'mid';
const baseLevel = () => S.q === 'auto' ? 'mid' : S.q;
function applyLevel(name) {
  if (!renderer || !scene) return; level = name; lite = name === 'low';
  const v = LV[name];
  PR_MAX = Math.min(window.devicePixelRatio || 1, v.pr);
  renderer.shadowMap.enabled = !!(v.sh && S.shadows);
  scene.environment = v.env ? (scene.userData.env || null) : null;
  renderer.toneMapping = v.tone ? T.ACESFilmicToneMapping : T.NoToneMapping;
  scene.traverse(o => { if (o.isPointLight) o.visible = !!v.pl; if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.needsUpdate = true; }); });
  setPR(PR_MAX);
}
function applyAll() {
  if (camera) { camera.fov = S.fov; camera.updateProjectionMatrix(); }
  applyLevel(baseLevel());
}
function liteMode(on) {
  if (lite === on) return;
  applyLevel(on ? 'low' : baseLevel());
  E.toast(on ? (lang === 'ar' ? 'تم تفعيل الوضع الخفيف لتحسين السرعة (اضغط L للتبديل)' : 'Lite mode on for speed (press L to toggle)') : (lang === 'ar' ? 'الوضع الخفيف مقفول' : 'Lite mode off'));
}
window.addEventListener('keydown', e => {
  if (!running || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.code === 'KeyL') liteMode(!lite);
  else if (e.code === 'KeyO') toggleSettings();
  else if (e.code === 'KeyB') E.toggleBag();
  else if (e.code === 'KeyR' || e.code === 'Digit1') E.goTo('table');
  else if (e.code === 'Digit2') E.goTo('benchL');
  else if (e.code === 'Digit3') E.goTo('benchB');
  else if (/^Digit[4-9]$/.test(e.code) && E.extraSt && E.extraSt[+e.code.slice(5) - 4]) E.goTo(E.extraSt[+e.code.slice(5) - 4].id);
});
let setBox = null;
function toggleSettings(force) {
  if (!setBox) return;
  const show = force !== undefined ? force : setBox.style.display === 'none';
  if (show) { E.releaseMouse && E.releaseMouse(); renderSettings(); }
  setBox.style.display = show ? 'block' : 'none';
}
function renderSettings() {
  const ar = lang === 'ar';
  const L = ar ? { t: 'الإعدادات', q: 'الجودة', auto: 'تلقائي', low: 'خفيف', mid: 'متوسط', high: 'عالي', sh: 'الظلال', fps: 'سقف الفريمات', un: 'بدون', sens: 'حساسية الماوس', inv: 'عكس الاتجاه الرأسي', fov: 'زاوية الرؤية', st: 'عدّاد الفريمات (P)', snd: 'الأصوات', k: 'اختصارات: WASD مشي • Shift جري • الأسهم نظر • 1/2/3 أماكن • L وضع خفيف • B الشنطة • O الإعدادات' }
                  : { t: 'Settings', q: 'Quality', auto: 'Auto', low: 'Low', mid: 'Medium', high: 'High', sh: 'Shadows', fps: 'FPS cap', un: 'Unlimited', sens: 'Mouse sensitivity', inv: 'Invert vertical look', fov: 'Field of view', st: 'FPS counter (P)', snd: 'Sounds', k: 'Keys: WASD walk • Shift run • arrows look • 1/2/3 stations • L lite • B bag • O settings' };
  const opt = (v, cur, txt) => '<option value="' + v + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + txt + '</option>';
  setBox.innerHTML = '<div class="sethead"><b>' + L.t + '</b><button type="button" id="setX" aria-label="close">✕</button></div>' +
    '<label>' + L.q + '<select id="sQ">' + opt('auto', S.q, L.auto) + opt('low', S.q, L.low) + opt('mid', S.q, L.mid) + opt('high', S.q, L.high) + '</select></label>' +
    '<label class="row"><span>' + L.sh + '</span><input type="checkbox" id="sSh"' + (S.shadows ? ' checked' : '') + '></label>' +
    '<label>' + L.fps + '<select id="sF">' + opt(30, S.fps, '30') + opt(60, S.fps, '60') + opt(0, S.fps, L.un) + '</select></label>' +
    '<label>' + L.sens + '<input type="range" id="sSe" min="0.4" max="2.5" step="0.1" value="' + S.sens + '"></label>' +
    '<label class="row"><span>' + L.inv + '</span><input type="checkbox" id="sIv"' + (S.invY ? ' checked' : '') + '></label>' +
    '<label>' + L.fov + ' <b id="sFo">' + S.fov + '°</b><input type="range" id="sFv" min="50" max="85" step="1" value="' + S.fov + '"></label>' +
    '<label class="row"><span>' + L.snd + '</span><input type="checkbox" id="sSn"' + (S.sound ? ' checked' : '') + '></label>' +
    '<label class="row"><span>' + L.st + '</span><input type="checkbox" id="sSt"' + (statEl ? ' checked' : '') + '></label>' +
    '<p class="setkeys">' + L.k + '</p>';
  const g = id => setBox.querySelector('#' + id);
  g('setX').onclick = () => toggleSettings(false);
  g('sQ').onchange = e => { S.q = e.target.value; saveS(); applyAll(); };
  g('sSh').onchange = e => { S.shadows = e.target.checked; saveS(); applyAll(); };
  g('sF').onchange = e => { S.fps = +e.target.value; saveS(); };
  g('sSe').oninput = e => { S.sens = +e.target.value; saveS(); };
  g('sIv').onchange = e => { S.invY = e.target.checked; saveS(); };
  g('sFv').oninput = e => { S.fov = +e.target.value; g('sFo').textContent = S.fov + '°'; saveS(); applyAll(); };
  g('sSn').onchange = e => { S.sound = e.target.checked; saveS(); };
  g('sSt').onchange = () => toggleStats();
}
function buildSettingsUI() {
  if (setBox) return;
  const lab = $('#lab');
  const gear = document.createElement('button');
  gear.type = 'button'; gear.id = 'gear'; gear.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'; gear.setAttribute('aria-label', 'settings');
  gear.style.cssText = 'display:grid;place-items:center;position:fixed;right:10px;bottom:10px;z-index:30;width:46px;height:46px;border-radius:50%;border:1px solid #5b7a90;background:rgba(8,16,22,.92);color:#fff;font-size:1.5rem;line-height:1;cursor:pointer';
  gear.onclick = () => toggleSettings();
  setBox = document.createElement('div'); setBox.id = 'setBox'; setBox.style.display = 'none';
  lab.appendChild(gear); lab.appendChild(setBox);
}
function toggleStats() {
  if (statEl) { statEl.remove(); statEl = null; return; }
  statEl = document.createElement('div');
  statEl.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99;background:rgba(0,0,0,.7);color:#7CFC9A;font:12px monospace;padding:4px 8px;border-radius:6px;direction:ltr;pointer-events:none';
  try { const g = renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); gpuName = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'GPU ?'; } catch (er) { gpuName = 'GPU ?'; }
  statEl.style.maxWidth = '92vw'; statEl.style.whiteSpace = 'normal';
  document.body.appendChild(statEl); statT = performance.now(); statN = 0;
}
window.addEventListener('keydown', e => { if (e.key === 'p' || e.key === 'P') toggleStats(); });
let tapC = 0, tapTm = 0;
window.addEventListener('pointerdown', e => { if (e.clientX < 70 && e.clientY < 70) { tapC = (performance.now() - tapTm < 600 ? tapC : 0) + 1; tapTm = performance.now(); if (tapC >= 3) { tapC = 0; toggleStats(); } } });
function setPR(v) { curPR = v; renderer.setPixelRatio(v); resize(); }
let wake = null, wakeBusy = false, wakeWant = false, wakeRetry = 0;
E.keepAwake = on => {
  wakeWant = !!on;
  if (!wakeWant) { if (wake) { wake.release().catch(() => {}); wake = null; } return; }
  if (wake || wakeBusy || !navigator.wakeLock || document.hidden || Date.now() < wakeRetry) return;
  wakeBusy = true;
  navigator.wakeLock.request('screen').then(w => {
    wakeBusy = false;
    if (!wakeWant) return w.release();
    wake = w; w.addEventListener('release', () => { if (wake === w) wake = null; });
  }).catch(() => { wakeBusy = false; wakeRetry = Date.now() + 5000; });
};
function showFail(text) {
  const ar = lang === 'ar', ld = $('#loading'), b = document.createElement('button');
  ld.className = 'loading'; ld.style.cssText = 'z-index:100;align-content:center;gap:16px;text-align:center;padding:24px';
  ld.textContent = text || (ar ? 'الرسم ثلاثي الأبعاد وقف. أعد تحميل الصفحة.' : 'The 3D view stopped. Please reload the page.');
  b.type = 'button'; b.className = 'pill'; b.textContent = ar ? 'إعادة تحميل' : 'Reload'; b.onclick = () => location.reload();
  ld.appendChild(b); if (E.releaseMouse) E.releaseMouse();
}
function frame(ts) {
  if (!running) return;
  raf = requestAnimationFrame(frame);
  try { step(ts); } catch (e) { console.error(e); running = false; cancelAnimationFrame(raf); E.keepAwake(false); showFail(); }
}
function step(ts) {
  if (ts - lastRender < (S.fps === 30 ? 31 : S.fps === 0 ? 0 : 15)) return;
  const t0 = performance.now();
  const real = Math.max(0, (ts - last) / 1000 || 0), dt = Math.min(0.05, real); last = ts;    lastRender = ts;
  updatePlayer(dt);
  for (let i = E.ticks.length - 1; i >= 0; i--) if (E.ticks[i](dt, ts / 1000, real) === true) E.ticks.splice(i, 1);
  if (fN++ % 6 === 0 || E.shadowDirty) { renderer.shadowMap.needsUpdate = true; E.shadowDirty = false; }
  renderer.render(scene, camera);
  flushHover();
  if (statEl) { statN++; if (ts - statT > 500) { const i = renderer.info.render; statEl.textContent = gpuName + ' | ' + (lite ? 'LITE | ' : '') + Math.round(statN * 1000 / (ts - statT)) + ' fps | calls ' + i.calls + ' | tris ' + i.triangles + ' | res ' + curPR.toFixed(2); statN = 0; statT = ts; } }
  const gap = ts - (renderer._prevTs || ts); renderer._prevTs = ts; if (gap < 1000) { accMs += gap; accN++; }
  if (accN >= 45) {
    const avg = accMs / accN; accMs = 0; accN = 0;
    if (avg > 45 && curPR <= PR_MIN + 0.01 && !lite && S.q === 'auto') liteMode(true);
    if (avg > 24 && curPR > PR_MIN) setPR(Math.max(PR_MIN, curPR - 0.25));
    else if (avg < 18.5 && curPR < PR_MAX) setPR(Math.min(PR_MAX, curPR + 0.25));
  }
}
const loads = {};
function loadSection(sec) {
  if (window.LAB_DATA[sec.id]) return Promise.resolve();
  return loads[sec.id] || (loads[sec.id] = new Promise((ok, bad) => {
    const sc = document.createElement('script'); sc.src = sec.file; sc.onload = () => ok();
    sc.onerror = () => { delete loads[sec.id]; sc.remove(); bad(); };
    document.body.appendChild(sc);
  }));
}
['pointerover', 'pointerdown', 'focusin'].forEach(n => $('#cards').addEventListener(n, e => {
  const a = e.target.closest('a.card'); if (!a) return;
  const sec = window.LAB_SECTIONS.find(s => '#/' + s.id === a.getAttribute('href'));
  if (sec) loadSection(sec).catch(() => {});
}, { passive: true }));
E.start = sec => {
  curSec = sec;
  const ld = $('#loading'); ld.className = 'loading'; ld.style.cssText = ''; ld.textContent = U().loading;
  if (!T) { ld.textContent = U().nogl; return; }
  try { init(); } catch (e) { showFail(U().nogl); return; }
  resize();
  const here = () => curSec === sec && !$('#lab').hidden;
  loadSection(sec).then(() => setTimeout(() => {
    if (!here()) return;
    try { build(sec); } catch (e) { console.error(e); running = false; showFail(); }
  }, 30), () => { if (here()) showFail('تعذر تحميل ' + sec.file); });
};
E.stop = () => { E.keepAwake(false); hideUndo(); if (E.releaseMouse) E.releaseMouse(); running = false; cancelAnimationFrame(raf); E.keys = {}; };

function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
function enterFull() {
  const el = document.documentElement;
  const rq = el.requestFullscreen || el.webkitRequestFullscreen;
  const done = () => {
    if (TOUCH && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
  };
  if (fsEl()) { done(); return; }
  if (!rq) { done(); return; }
  try {
    const p = rq.call(el, { navigationUI: 'hide' });
    if (p && p.then) p.then(done, () => {}); else done();
  } catch (e) {}
}
function exitFull() {
  try {
    if (TOUCH && screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  } catch (e) {}
}
$('#lab').addEventListener('pointerdown', () => { if (running && !fsEl()) enterFull(); }, { passive: true });
$('#moreBtn').onclick = e => { e.stopPropagation(); $('#more').classList.toggle('open'); };
document.addEventListener('pointerdown', e => {
  const m = $('#more'); if (m.classList.contains('open') && !e.target.closest('#more,#moreBtn')) m.classList.remove('open');
}, true);
window.addEventListener('keydown', e => {
  if (!running || e.repeat || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  // E is the door: out of the lab, back into the corridor at this lab's door
  if (e.code === 'KeyE' && $('#modal').hidden) {
    const id = (location.hash || '').replace(/^#\/?/, '');
    try { if (id) sessionStorage.setItem('plDoor', id); } catch (err) {}
    location.hash = '#/';
    setTimeout(() => { const b = document.getElementById('hDoors'); if (b) b.click(); }, 80);
    return;
  }
  if (e.code === 'KeyC') E.stand();
  if (e.code === 'KeyQ') {
    if (document.pointerLockElement) document.exitPointerLock();
    else if ($('#modal').hidden) cv.requestPointerLock();
  }
});
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement && navigator.keyboard && navigator.keyboard.lock)
    navigator.keyboard.lock(['Escape']).catch(() => {});
});
function teardownLab() {
  // nothing the lab put on the page may outlive the lab
  try { hideUndo(); } catch (e) {}
  if (typeof statEl !== 'undefined' && statEl) { statEl.remove(); statEl = null; }
  document.querySelectorAll('.bagghost').forEach(g => g.remove());
  const bag = $('#bag'); if (bag) bag.classList.remove('dragging');
  const modal = $('#modal'); if (modal) modal.hidden = true;
  document.querySelectorAll('.xov').forEach(o => { o.hidden = true; });
  document.querySelectorAll('#more').forEach(o => o.classList.remove('open'));
  const set = $('#setBox'); if (set) set.hidden = true;
  const dock = $('#dock'); if (dock) dock.classList.remove('open');
  document.querySelectorAll('.lifted').forEach(n => n.classList.remove('lifted'));
  // the bench chips belong to the lab: leave none of them behind
  const st = $('#labStations'); if (st) st.innerHTML = '';
  const nav = $('#navBar'); if (nav) nav.innerHTML = '';
}

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  const sec = window.LAB_SECTIONS.find(s => s.id === id && s.ready);
  if (sec) { $('#home').hidden = true; $('#lab').hidden = false; $('#more').classList.remove('open'); enterFull(); E.start(sec); }
  else { E.stop(); teardownLab(); exitFull(); $('#lab').hidden = true; $('#home').hidden = false; renderHome(); }
}
function toggleLang() {
  lang = lang === 'ar' ? 'en' : 'ar'; store.set('lab_lang', lang);
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  renderHome(); if (!$('#lab').hidden && E.D) renderHudText();
}
$('#hMode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) setMode(b.dataset.m); });
$('#hLang').onclick = toggleLang; $('#labLang').onclick = toggleLang;
$('#lightBtn').onclick = () => {
  exposureIdx = (exposureIdx + 1) % EXPOSURE.length; store.set('lab_exp', exposureIdx);
  if (renderer) renderer.toneMappingExposure = EXPOSURE[exposureIdx];
};
window.addEventListener('hashchange', route);
renderHome(); route();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
