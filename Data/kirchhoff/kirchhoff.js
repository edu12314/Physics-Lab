(function () {
  const IDS = ['R1', 'R2', 'R3'], KINDS = ['kvl', 'kcl', 'par'], TOL = { R1: 0.996, R2: 1.002, R3: 1.002 };
  const STOCK = [47, 68, 100, 100, 100, 150, 220, 220, 330, 330, 470, 560, 680, 820, 1000, 1500];
  const NAME = { kvl: { ar: 'KVL توالي', en: 'KVL series' }, kcl: { ar: 'KCL مختلط', en: 'KCL mixed' }, par: { ar: '3 توازي', en: '3 parallel' } };
  const ohms = n => n >= 1000 ? n / 1000 + 'kΩ' : n + 'Ω';
  const real = n => ({ R1: n.R1 * TOL.R1, R2: n.R2 * TOL.R2, R3: n.R3 * TOL.R3 });
  const parts = k => k === 'kvl' ? IDS.concat('Vt') : IDS;
  function solve(k, E, R) {
    const p = (a, b) => a * b / (a + b), V = {}, I = {};
    if (k === 'kvl') { const i = E / (R.R1 + R.R2 + R.R3); IDS.forEach(n => { I[n] = i; V[n] = i * R[n]; }); I.Vt = i; }
    else if (k === 'kcl') { const rp = p(R.R1, R.R2), i = E / (R.R3 + rp); I.R3 = i; V.R3 = i * R.R3; V.R1 = V.R2 = i * rp; I.R1 = V.R1 / R.R1; I.R2 = V.R2 / R.R2; I.Vt = i; }
    else { IDS.forEach(n => { V[n] = E; I[n] = E / R[n]; }); I.Vt = IDS.reduce((a, n) => a + I[n], 0); }
    V.Vt = E; return { V: V, I: I };
  }
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let rows = [];
  const P = '#panel.expPanel:has(.kir)', css = document.createElement('style');
  css.textContent = P + '{top:auto;bottom:64px;width:min(320px,calc(100vw - 20px));max-height:calc(100dvh - 130px)}' + P + '.closed{width:auto}' +
    '.kir{display:grid;gap:8px;padding-top:4px}.kir p{font-size:.82rem;line-height:1.5}.kir div{display:flex;gap:4px}.kir .btn{flex:1;padding:4px 6px}.kir .btn.sel{background:var(--ink);color:var(--paper)}' +
    '.kir input{width:100%;min-width:0;padding:4px;text-align:center;border:1.5px solid var(--ink);background:var(--paper3)}' +
    '.kpick{position:fixed;inset:0;z-index:40;background:var(--paper);color:var(--ink);display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px calc(8px + env(safe-area-inset-bottom,0px))}.kpick[hidden]{display:none}' +
    '.kpick p{text-align:center;font-weight:700}.kpg{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;align-content:start}' +
    '.kpg button{min-height:84px;display:grid;place-items:center;border:2px solid var(--ink);border-radius:10px;background:var(--paper3);color:var(--ink);font:700 1.3rem sans-serif}' +
    '.kpg i{display:block;width:80px;height:26px;background:#e6dfc6;border:2px solid #555;box-shadow:-14px 0 0 -10px #888,14px 0 0 -10px #888}.kpg button.sel{background:var(--ink);color:var(--paper)}' +
    '.kpf{display:flex;gap:8px}.kpf button{flex:1;padding:10px}';
  document.head.appendChild(css);

  window.LAB_NOTEBOOK.spec.kirchhoff = {
    need: 10, tol: 0.04,
    head: { ar: ['الدايرة', 'المقاومة', 'V (فولت)', 'I (A)'], en: ['Circuit', 'Resistor', 'V (volt)', 'I (A)'] },
    sort: (a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || parts(a.kind).indexOf(a.part) - parts(b.kind).indexOf(b.part),
    cells: r => [NAME[r.kind].en, r.part === 'Vt' ? 'Supply Vt' : r.part + ' = ' + ohms(r.R[r.part]), r.V.toFixed(2), r.part === 'Vt' ? '—' : r.I.toFixed(3)],
    graphs: [],
    key: r => r.kind + r.part,
    truth: r => ({ got: r.V, want: solve(r.kind, r.E, real(r.R)).V[r.part], abs: 0.05 }),
    what: { ar: 'الجهد', en: 'voltage' },
    label: r => r.kind.toUpperCase() + ' ' + r.part,
    doctor: ['Data/kirchhoff/doctor-notebook.svg']
  };

  window.LAB_DATA.kirchhoff = {
    title: { ar: 'قانونا كيرشوف', en: "Kirchhoff's laws" }, formula: 'ΣV = 0 , ΣI = 0',
    board: { ar: 'KVL: Vt = V₁+V₂+V₃   ،   KCL: I₃ = I₁+I₂', en: 'KVL: Vt = V1+V2+V3   ,   KCL: I3 = I1+I2' },
    table: { x: 0.05, z: 1.3, yaw: 0, pitch: -0.72 }, zoom: 16, seat: { z: 1.32, pitch: -0.48, fov: 48 },
    tut1: { ar: 'هتختار 3 مقاومات من العلبة وتوصلهم توالي، وبعدين مختلط، وبعدين توازي، وتقيس V و I.', en: 'Choose three resistors from the box, connect them in series, mixed and parallel, and measure V and I.' },
    goal: { ar: 'تحقيق قانوني كيرشوف للجهد والتيار.', en: "Verify Kirchhoff's voltage and current laws." },
    theory: { ar: ['KVL: مجموع فروق الجهد في أي مسار مغلق = صفر، يعني Vt = V₁+V₂+V₃.', 'KCL: مجموع التيارات الداخلة لنقطة = مجموع الخارجة، يعني I₃ = I₁+I₂.', 'في التوازي الجهد ثابت والتيار بيتقسم. في التوالي التيار ثابت والجهد بيتقسم.', 'I = V / R'],
      en: ['KVL: voltages around a closed loop sum to zero: Vt = V1+V2+V3.', 'KCL: current into a node equals current out: I3 = I1+I2.', 'Parallel: same voltage, current splits. Series: same current, voltage splits.', 'I = V / R'] },

    create(E) {
      const D = this, T = E.THREE, std = E.std, TOP = 0.9, guided = E.mode === 'guided', L = o => E.tr(o);
      const S = { kind: 'kvl', placed: {}, red: false, black: false, on: false, set: 5, part: null, mode: 'V' };
      let VAL = get('lab_kir_R', { R1: 100, R2: 220, R3: 330 });
      rows = get('lab_rows_kirchhoff', []).filter(r => r.R);
      const save = () => put('lab_rows_kirchhoff', rows);
      const built = () => IDS.every(k => S.placed[k]) && S.red && S.black;
      const live = () => S.on && built();
      const supply = () => S.on ? S.set * 1.018 : 0;

      const M = (geo, mat, x, y, z, par) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || E.root).add(m); return m; };
      const box = (w, h, d, mat, x, y, z, par) => M(new T.BoxGeometry(w, h, d), mat, x, y, z, par);
      const V3 = p => new T.Vector3(p[0], p[1], p[2]);
      const add = (p, x, y, z) => [p[0] + x, p[1] + y, p[2] + z];
      const metal = std(0xd5d8dc, { metalness: 0.85, roughness: 0.28 }), black = std(0x141518, { roughness: 0.55 }), white = std(0xe9e9e4, { roughness: 0.5 }), cream = std(0xe6dfc6, { roughness: 0.8 }), red = std(0xc62a22, { roughness: 0.45 });
      const face = (w, h, tw, th, draw, x, y, z, flat, par) => { const t = E.tex(tw, th, draw); t.anisotropy = 8; const m = M(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: 0.6 }), x, y, z, par); if (flat) m.rotation.x = -Math.PI / 2; return m; };
      const plane = (w, h, cw, ch, x, y, z, par, flat) => { const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; t.anisotropy = 8; const m = M(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t }), x, y, z, par); if (flat) m.rotation.x = -Math.PI / 2; return draw => { draw(cv.getContext('2d')); t.needsUpdate = true; }; };
      const screen = (w, h, x, y, z, par, flat) => { const paint = plane(w, h, 512, 220, x, y, z, par, flat);
        return (a, b, bg, fg) => paint(c => { c.fillStyle = bg; c.fillRect(0, 0, 512, 220); c.textAlign = 'center'; c.font = '700 96px monospace'; c.fillStyle = fg[0]; c.fillText(a, 256, 98); c.font = '700 72px monospace'; c.fillStyle = fg[1]; c.fillText(b, 256, 196); }); };
      const pick = (mesh, ar, en, click) => { const name = { ar: ar, en: en }; E.addPickable({ mesh: mesh, name: name, dist: 3, click: () => { click(); update(); } }); return name; };
      const locked = () => { if (S.on) E.toast(L({ ar: 'اقفل الباور الأول.', en: 'Switch the power off first.' }), 'bad'); return S.on; };

      const CX = 0.02, CZ = 0.56, Y = TOP + 0.062;
      const X = u => CX + (u - 620) / 2000, Z = v => CZ + (v - 400) / 2000;
      box(0.62, 0.06, 0.4, white, CX, TOP + 0.03, CZ);
      for (let i = 0; i < 22; i++) box(0.007, 0.022, 0.002, black, CX - 0.2 + i * 0.019, TOP + 0.022, CZ + 0.2005);
      face(0.62, 0.4, 1240, 800, c => {
        c.fillStyle = '#eeeee9'; c.fillRect(0, 0, 1240, 800); c.strokeStyle = c.fillStyle = '#1d3f86'; c.lineWidth = 3;
        c.font = 'italic 700 54px serif'; c.fillText('Arabia', 30, 62); c.font = '700 26px sans-serif'; c.fillText('PLUG-IN & INSTRUMENTS TRAINING KIT', 240, 56);
        [[20, 90, 300, 200, 'DC POWER SUPPLY'], [20, 305, 300, 160, 'FIXED DC VOLTAGE'], [20, 480, 300, 300, 'FUNCTION GENERATOR']].forEach(b => { c.strokeRect(b[0], b[1], b[2], b[3]); c.font = '700 18px sans-serif'; c.fillText(b[4], b[0] + 14, b[1] + b[3] - 10); });
        c.fillStyle = c.strokeStyle = '#17181c'; c.textAlign = 'center'; c.font = '700 30px sans-serif';
        for (let n = 0; n < 42; n++) { const u = 361 + n % 7 * 118, v = 110 + Math.floor(n / 7) * 110; c.strokeRect(u, v, 94, 66); c.fillText(n + 1, u + 47, v + 44); [[0, 0], [94, 0], [0, 66], [94, 66]].forEach(d => { c.beginPath(); c.arc(u + d[0], v + d[1], 9, 0, 7); c.fill(); }); }
      }, CX, TOP + 0.0605, CZ, true);

      const psu = screen(0.075, 0.034, X(100), Y, Z(140), null, true);
      const jackAt = (u, v, mat) => { E.cyl(0.009, 0.011, 0.012, mat, X(u), TOP + 0.066, Z(v)); return [X(u), TOP + 0.072, Z(v)]; };
      const plus = jackAt(90, 230, red), minus = jackAt(215, 230, black);
      [[80, 370, red], [160, 370, black], [240, 370, red], [90, 420, red], [170, 420, black], [120, 735, red], [220, 735, black]].forEach(a => jackAt(a[0], a[1], a[2]));
      [[80, 530], [240, 530]].forEach(a => E.cyl(0.011, 0.012, 0.022, red, X(a[0]), TOP + 0.071, Z(a[1])));
      const knob = (u, d) => { const k = E.cyl(0.022, 0.025, 0.028, black, X(u), TOP + 0.074, Z(645)); box(0.003, 0.002, 0.018, white, 0, 0.015, -0.01, k); E.cyl(0.014, 0.014, 0.003, metal, 0, 0.0145, 0, k);
        pick(k, d > 0 ? 'زوّد الجهد' : 'قلّل الجهد', d > 0 ? 'Voltage up' : 'Voltage down', () => { S.set = Math.max(0, Math.min(12, S.set + d)); }); };
      knob(90, -1); knob(230, 1);
      pick(box(0.026, 0.016, 0.016, std(0x1f5fa8), X(260), TOP + 0.067, Z(140)), 'مفتاح الباور', 'Power switch', () => { S.on = !S.on; });
      pick(E.cyl(0.015, 0.016, 0.02, red, X(90), TOP + 0.074, Z(230)), 'السلك الأحمر (+)', 'Red lead (+)', () => { if (!locked()) S.red = !S.red; });
      pick(E.cyl(0.015, 0.016, 0.02, black, X(215), TOP + 0.074, Z(230)), 'السلك الأسود (−)', 'Black lead (−)', () => { if (!locked()) S.black = !S.black; });

      const blocks = {};
      IDS.forEach((k, i) => {
        const home = [-0.22 + i * 0.1, TOP + 0.02, 0.84], g = box(0.056, 0.032, 0.03, cream, home[0], home[1], home[2]);
        [-0.022, 0.022].forEach(x => { box(0.01, 0.002, 0.03, white, x, 0.017, 0, g); E.cyl(0.0028, 0.0028, 0.022, metal, x, -0.022, 0, g); });
        const label = plane(0.046, 0.026, 230, 130, 0, 0.0172, 0, g, true);
        blocks[k] = { m: g, home: home, label: label };
        blocks[k].name = pick(g, k + ' = 100Ω', 'Resistor ' + k + ' = 100Ω', () => { if (S.on) { S.part = k; return; } S.placed[k] = !S.placed[k]; S.part = null; });
      });
      const relabel = () => IDS.forEach(k => {
        const b = blocks[k], v = ohms(VAL[k]);
        b.label(c => { c.fillStyle = '#e6dfc6'; c.fillRect(0, 0, 230, 130); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '700 34px sans-serif'; c.fillText(k, 115, 40); c.font = '700 62px sans-serif'; c.fillText(v, 115, 108); });
        b.name.ar = 'المقاومة ' + k + ' = ' + v; b.name.en = 'Resistor ' + k + ' = ' + v;
      });
      relabel();

      box(0.2, 0.03, 0.3, std(0x2f4f7a), -0.47, TOP + 0.015, 0.55);
      const tray = [];
      for (let i = 0; i < 16; i++) tray.push(box(0.036, 0.022, 0.022, cream, -0.53 + (i % 3) * 0.058, TOP + 0.042, 0.44 + Math.floor(i / 3) * 0.044));
      face(0.19, 0.05, 380, 100, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 380, 100); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '700 52px sans-serif'; c.fillText('المقاومات', 190, 68); }, -0.47, TOP + 0.032, 0.675, true);

      document.querySelectorAll('.kpick,[data-a="choose"]').forEach(n => n.remove());
      const ov = document.createElement('div'); ov.className = 'kpick'; ov.hidden = true; ov.dir = 'rtl';
      ov.innerHTML = '<p></p><div class="kpg">' + STOCK.map((v, i) => '<button type="button" data-i="' + i + '"><i></i>' + ohms(v) + '</button>').join('') + '</div><div class="kpf"><button type="button" class="btn main" data-a="ok">ركّبهم</button><button type="button" class="btn" data-a="x">رجوع</button></div>';
      document.body.appendChild(ov);
      let chosen = [];
      const mark = () => {
        ov.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('sel', chosen.indexOf(+b.dataset.i) >= 0));
        ov.querySelector('p').textContent = 'اختار 3 مقاومات: ' + IDS.map((k, i) => k + ' = ' + (i < chosen.length ? ohms(STOCK[chosen[i]]) : '؟')).join('  ،  ') + (rows.length ? ' (تغييرهم بيمسح القراءات)' : '');
      };
      const choose = () => { if (locked()) return; chosen = []; mark(); ov.hidden = false; };
      ov.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.i) { const i = +b.dataset.i, at = chosen.indexOf(i); if (at >= 0) chosen.splice(at, 1); else if (chosen.length < 3) chosen.push(i); return mark(); }
        if (b.dataset.a === 'ok') {
          if (chosen.length < 3) return mark();
          const next = { R1: STOCK[chosen[0]], R2: STOCK[chosen[1]], R3: STOCK[chosen[2]] };
          if (IDS.some(k => next[k] !== VAL[k])) { rows = []; save(); }
          VAL = next; put('lab_kir_R', VAL); relabel();
          IDS.forEach(k => { S.placed[k] = true; });
          update();
        }
        ov.hidden = true;
      };
      window.addEventListener('hashchange', () => { ov.hidden = true; });
      tray.forEach(m => pick(m, 'علبة المقاومات', 'Resistor box', choose));
      const bar = document.querySelector('.kgb div');
      if (bar) { const b = document.createElement('button'); b.type = 'button'; b.dataset.a = 'choose'; b.textContent = 'المقاومات'; b.addEventListener('click', choose); bar.prepend(b); }

      const POS = { kvl: { R1: [0, 2], R2: [1, 2], R3: [2, 2] }, kcl: { R3: [0, 2], R1: [1, 2], R2: [1, 3] }, par: { R1: [1, 2], R2: [1, 3], R3: [1, 4] } };
      const ENDS = { kvl: ['R1a', 'R3b'], kcl: ['R3a', 'R1b'], par: ['R1a', 'R1b'] };
      const NET = { kvl: [], kcl: [['R1a', 'R2a'], ['R1b', 'R2b']], par: [['R1a', 'R2a'], ['R2a', 'R3a'], ['R1b', 'R2b'], ['R2b', 'R3b']] };
      const node = id => { const p = POS[S.kind][id.slice(0, 2)]; return [X(349 + (p[0] + (id[2] === 'b' ? 1 : 0)) * 118), Y + 0.012, Z(143 + p[1] * 110)]; };

      const mm = new T.Group(); mm.position.set(0.45, TOP, 0.52); mm.rotation.y = -0.35; E.root.add(mm);
      const holster = box(0.13, 0.24, 0.045, red, 0, 0.122, 0, mm);
      box(0.11, 0.22, 0.008, black, 0, 0.122, 0.022, mm);
      const meter = screen(0.092, 0.058, 0, 0.19, 0.0265, mm);
      box(0.022, 0.012, 0.006, std(0xe8b21c), -0.025, 0.147, 0.028, mm); box(0.022, 0.012, 0.006, std(0x2a82c4), 0.025, 0.147, 0.028, mm);
      const dial = E.cyl(0.033, 0.035, 0.014, std(0x2b2d31), 0, 0.093, 0.032, mm); dial.rotation.x = Math.PI / 2; dial.rotation.y = 0.7; box(0.007, 0.005, 0.046, white, 0, 0.009, 0, dial);
      face(0.1, 0.1, 300, 300, c => { c.fillStyle = '#141518'; c.fillRect(0, 0, 300, 300); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 26px sans-serif'; [['OFF', 45, 90], ['V', 70, 40], ['mV', 150, 25], ['Ω', 230, 40], ['A', 260, 100], ['mA', 262, 190], ['Hz', 40, 190]].forEach(t => c.fillText(t[0], t[1], t[2])); }, 0, 0.093, 0.0265, false, mm);
      [[-0.032, red], [0, black], [0.032, red]].forEach(a => { E.cyl(0.008, 0.008, 0.008, a[1], a[0], 0.032, 0.029, mm).rotation.x = Math.PI / 2; });
      [[0, black], [0.032, red]].forEach(a => { E.cyl(0.0065, 0.0075, 0.032, a[1], a[0], 0.032, 0.047, mm).rotation.x = Math.PI / 2; });
      const swap = () => { S.mode = S.mode === 'V' ? 'A' : 'V'; dial.rotation.y = S.mode === 'V' ? 0.7 : -0.7; };
      pick(dial, 'مفتاح الملتيميتر (V / A)', 'Multimeter dial (V / A)', swap);
      pick(holster, 'الملتيميتر (V / A)', 'Multimeter (V / A)', swap);

      const wiring = new T.Group(); E.root.add(wiring);
      const wire = (a, c1, c2, b, mat) => M(new T.TubeGeometry(new T.CubicBezierCurve3(V3(a), V3(c1), V3(c2), V3(b)), 80, 0.0036, 10), mat, 0, 0, 0, wiring);
      const banana = (p, lift, mat) => { E.cyl(0.0075, 0.0085, 0.03, mat, p[0], p[1] + lift + 0.017, p[2], wiring); E.cyl(0.0028, 0.0028, 0.014, metal, p[0], p[1] + lift - 0.004, p[2], wiring); return [p[0], p[1] + lift + 0.031, p[2]]; };
      function rewire() {
        while (wiring.children.length) { const m = wiring.children.pop(); m.geometry.dispose(); wiring.remove(m); }
        const ends = ENDS[S.kind], placed = id => S.placed[id.slice(0, 2)];
        NET[S.kind].forEach(w => {
          if (!w.every(placed)) return;
          const left = w[0][2] === 'a', mat = left ? red : black, dx = left ? -0.035 : 0.035, a = banana(node(w[0]), 0, mat), b = banana(node(w[1]), 0, mat);
          wire(a, add(a, dx, 0.04, 0), add(b, dx, 0.04, 0), b, mat);
        });
        if (S.red) { const a = banana(plus, 0, red), b = banana(node(ends[0]), 0, red); wire(a, add(a, -0.14, 0.09, 0.02), [-0.31, TOP + 0.17, 0.71], b, red); }
        if (S.black) { const a = banana(minus, 0, black), b = banana(node(ends[1]), 0, black); wire(a, [a[0], TOP + 0.42, a[2] - 0.06], [b[0], TOP + 0.42, b[2] - 0.06], b, black); }
        const two = !S.part ? null : S.part === 'Vt' ? ends : [S.part + 'a', S.part + 'b'];
        const on = two && two.every(placed);
        [[black, 0], [red, 0.032]].forEach((p, i) => {
          const m = [0.429 + 0.94 * p[1], TOP + 0.032, 0.578 + 0.343 * p[1]];
          if (!on) { const rest = [0.33 + i * 0.07, TOP + 0.002, 0.8], a = banana(rest, 0, p[0]); return wire(a, add(a, 0, 0.05, 0.03), add(m, -0.04, -0.01, 0.12), m, p[0]); }
          const id = two[i], taken = (S.red && id === ends[0]) || (S.black && id === ends[1]), a = banana(node(id), taken ? 0.031 : 0, p[0]);
          wire(a, i ? add(a, 0.09, 0.14, 0.03) : add(a, 0.01, 0.08, 0.18), [m[0] - 0.05, TOP + 0.05, m[2] + 0.14 + i * 0.02], m, p[0]);
        });
      }

      const body = document.querySelector('#panelBody'), head = document.querySelector('#panelHead'), panel = document.querySelector('#panel');
      body.innerHTML = '<div class="kir"><div dir="ltr">' + KINDS.map(k => '<button type="button" class="btn" data-kind="' + k + '"></button>').join('') + '</div><p data-k="hint"></p><div dir="ltr">' + IDS.concat('Vt').map(k => '<button type="button" class="btn" data-part="' + k + '">' + (k === 'Vt' ? 'Vt (الكل)' : k) + '</button>').join('') +
        '</div><div dir="ltr"><input data-k="v" inputmode="decimal" placeholder="V" aria-label="V"><input data-k="i" inputmode="decimal" placeholder="I (A)" aria-label="I"><button type="button" class="btn main" data-a="rec"></button></div><p data-k="sum" dir="ltr"></p></div>';
      const q = k => body.querySelector('[data-k="' + k + '"]'), rec = body.querySelector('[data-a="rec"]');
      const row = p => rows.find(r => r.kind === S.kind && r.part === p);
      body.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.kind && b.dataset.kind !== S.kind) { Object.assign(S, { kind: b.dataset.kind, placed: {}, red: false, black: false, on: false, part: null }); q('v').value = q('i').value = ''; }
        if (b.dataset.part) S.part = b.dataset.part;
        if (b.dataset.a === 'rec') {
          const num = k => parseFloat(q(k).value.replace(',', '.')), V = num('v'), I = num('i');
          if (!live() || !S.part) return E.toast(L({ ar: 'كمّل الدايرة وشغّل الباور واختار هتقيس إيه.', en: 'Complete the circuit, switch on and choose what to measure.' }), 'bad');
          if (!(V > 0) || (S.part !== 'Vt' && !(I > 0))) return E.toast(L({ ar: 'اكتب القراءة (V و A).', en: 'Type the readings (V and A).' }), 'bad');
          rows = rows.filter(r => !(r.kind === S.kind && r.part === S.part));
          rows.push({ kind: S.kind, part: S.part, V: V, I: I || 0, E: supply(), R: VAL }); save(); q('v').value = q('i').value = '';
          E.toast(L({ ar: 'اتسجلت في الكشكول.', en: 'Saved in your notebook.' }));
        }
        update();
      };
      function hint() {
        if (!IDS.every(k => S.placed[k])) return { ar: 'اختار 3 مقاومات من العلبة، أو دوس على اللي على الترابيزة.', en: 'Choose three resistors from the box, or click the ones on the table.' };
        if (!S.black || !S.red) return { ar: 'دوس على الطرف الأحمر والأسود بتوع الباور عشان توصل السلكين.', en: 'Click the red and black supply terminals to connect the leads.' };
        if (!S.on) return { ar: 'اظبط 5 فولت وشغّل الباور.', en: 'Set 5 V and switch on.' };
        return { ar: 'دوس على مقاومة تقيسها لوحدها، أو Vt تقيس الكل. دوس على الملتيميتر يبدّل V و A.', en: 'Click a resistor to measure it alone, or Vt for all. Click the multimeter to switch V / A.' };
      }
      function sums() {
        const v = p => row(p) && row(p).V, i = p => row(p) && row(p).I, f = (x, n) => x.toFixed(n);
        if (S.kind === 'kvl') return IDS.every(v) && v('Vt') ? 'V1+V2+V3 = ' + f(v('R1') + v('R2') + v('R3'), 2) + ' V  |  Vt = ' + f(v('Vt'), 2) + ' V' : '';
        if (!IDS.every(i)) return '';
        if (S.kind === 'kcl') return 'I1+I2 = ' + f(i('R1') + i('R2'), 3) + ' A  |  I3 = ' + f(i('R3'), 3) + ' A';
        return 'It = I1+I2+I3 = ' + f(i('R1') + i('R2') + i('R3'), 3) + ' A';
      }
      function update() {
        IDS.forEach(k => { const b = blocks[k], p = POS[S.kind][k]; if (S.placed[k]) b.m.position.set(X(408 + p[0] * 118), TOP + 0.078, Z(143 + p[1] * 110)); else b.m.position.set(b.home[0], b.home[1], b.home[2]); });
        if (built() && !S.part) S.part = 'R1';
        if (S.kind !== 'kvl' && S.part === 'Vt') S.part = 'R1';
        rewire();
        const s = solve(S.kind, supply(), real(VAL)), on = live() && S.part;
        psu(S.on ? supply().toFixed(2) + 'V' : '', S.on ? (live() ? s.I.Vt.toFixed(3) : '0.000') + 'A' : '', '#0b1210', ['#ff4a3d', '#4aa8ff']);
        meter(on ? s[S.mode][S.part].toFixed(S.mode === 'V' ? 2 : 3) : (S.mode === 'V' ? '0.00' : '0.000'), 'DC ' + S.mode, '#9fb59a', ['#111', '#111']);
        q('hint').textContent = guided ? L(hint()) : '';
        q('sum').textContent = sums();
        body.querySelectorAll('[data-kind]').forEach(b => { const k = b.dataset.kind; b.classList.toggle('sel', k === S.kind); b.textContent = L(NAME[k]); });
        body.querySelectorAll('[data-part]').forEach(b => { b.classList.toggle('sel', b.dataset.part === S.part); b.hidden = b.dataset.part === 'Vt' && S.kind !== 'kvl'; });
        document.querySelector('#checkContent').innerHTML = '<ul class="clist">' + KINDS.map(k => { const n = rows.filter(r => r.kind === k).length, m = parts(k).length; return '<li class="' + (n >= m ? 'done' : '') + '">' + L(NAME[k]) + ' (' + n + '/' + m + ')</li>'; }).join('') + '</ul>';
        E.shadowDirty = true;
      }
      function onLang() {
        head.textContent = L({ ar: 'لوحة التجربة', en: 'Experiment panel' });
        rec.textContent = L({ ar: 'سجّل', en: 'Record' });
        E.setMenu([{ label: { ar: 'النظري', en: 'Theory' }, fn: () => E.modal(L(D.title), '<p>' + L(D.goal) + '</p>' + L(D.theory).map(p => '<p>' + p + '</p>').join('')) }]);
        update();
      }
      E.nb = { rows: () => rows, set: next => { rows = next; save(); update(); } };
      panel.hidden = false; panel.classList.add('closed');
      onLang();
      if (guided) E.toast(L(hint()));
      return { onLang: onLang };
    }
  };
})();
