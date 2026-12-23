(function () {
  const REAL = { R1: 99.6, R2: 100.2, R3: 100.2 }, IDS = ['R1', 'R2', 'R3'];
  const KINDS = ['kvl', 'kcl', 'par'];
  const NAME = { kvl: { ar: 'KVL توالي', en: 'KVL series' }, kcl: { ar: 'KCL مختلط', en: 'KCL mixed' }, par: { ar: '3 توازي', en: '3 parallel' } };
  const parts = k => k === 'kvl' ? IDS.concat('Vt') : IDS;
  function solve(k, E, R) {
    const p = (a, b) => a * b / (a + b), V = {}, I = {};
    if (k === 'kvl') { const i = E / (R.R1 + R.R2 + R.R3); IDS.forEach(n => { I[n] = i; V[n] = i * R[n]; }); I.Vt = i; }
    else if (k === 'kcl') { const rp = p(R.R1, R.R2), i = E / (R.R3 + rp); I.R3 = i; V.R3 = i * R.R3; V.R1 = V.R2 = i * rp; I.R1 = V.R1 / R.R1; I.R2 = V.R2 / R.R2; I.Vt = i; }
    else { IDS.forEach(n => { V[n] = E; I[n] = E / R[n]; }); I.Vt = IDS.reduce((a, n) => a + I[n], 0); }
    V.Vt = E; return { V: V, I: I };
  }
  let rows = [];
  const P = '#panel.expPanel:has(.kir)', css = document.createElement('style');
  css.textContent = P + '{top:auto;bottom:64px;width:min(320px,calc(100vw - 20px));max-height:calc(100dvh - 130px)}' + P + '.closed{width:auto}' +
    '.kir{display:grid;gap:8px;padding-top:4px}.kir p{font-size:.82rem;line-height:1.5}.kir div{display:flex;gap:4px}.kir .btn{flex:1;padding:4px 6px}.kir .btn.sel{background:var(--ink);color:var(--paper)}' +
    '.kir input{width:100%;min-width:0;padding:4px;text-align:center;border:1.5px solid var(--ink);background:var(--paper3)}' +
    '@media (pointer:coarse){' + P + '{bottom:8px;width:min(280px,44vw);max-height:calc(100dvh - 64px)}}';
  document.head.appendChild(css);

  window.LAB_NOTEBOOK.spec.kirchhoff = {
    need: 10, tol: 0.04,
    head: { ar: ['الدايرة', 'المقاومة', 'V (فولت)', 'I (A)'], en: ['Circuit', 'Resistor', 'V (volt)', 'I (A)'] },
    sort: (a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || parts(a.kind).indexOf(a.part) - parts(b.kind).indexOf(b.part),
    cells: r => [NAME[r.kind].en, r.part === 'Vt' ? 'Supply Vt' : r.part + ' = 100Ω', r.V.toFixed(2), r.part === 'Vt' ? '—' : r.I.toFixed(3)],
    graphs: [],
    key: r => r.kind + r.part,
    truth: r => ({ got: r.V, want: solve(r.kind, r.E, REAL).V[r.part], abs: 0.05 }),
    what: { ar: 'الجهد', en: 'voltage' },
    label: r => r.kind.toUpperCase() + ' ' + r.part,
    doctor: []
  };

  window.LAB_DATA.kirchhoff = {
    title: { ar: 'قانونا كيرشوف', en: "Kirchhoff's laws" }, formula: 'ΣV = 0 , ΣI = 0',
    board: { ar: 'KVL: Vt = V₁+V₂+V₃   ،   KCL: I₃ = I₁+I₂', en: 'KVL: Vt = V1+V2+V3   ,   KCL: I3 = I1+I2' },
    table: { x: 0.05, z: 1.3, yaw: 0, pitch: -0.72 }, zoom: 16,
    tut1: { ar: 'هتركب 3 مقاومات 100Ω على اللوحة: توالي، وبعدين اتنين توازي مع واحدة توالي، وبعدين التلاتة توازي، وتقيس V و I.', en: 'Plug three 100Ω resistors in series, then two in parallel with one in series, then all parallel, and measure V and I.' },
    goal: { ar: 'تحقيق قانوني كيرشوف للجهد والتيار.', en: "Verify Kirchhoff's voltage and current laws." },
    theory: { ar: ['KVL: مجموع فروق الجهد في أي مسار مغلق = صفر، يعني Vt = V₁+V₂+V₃.', 'KCL: مجموع التيارات الداخلة لنقطة = مجموع الخارجة، يعني I₃ = I₁+I₂.', 'في التوازي الجهد ثابت (V₁ = V₂) والتيار بيتقسم. في التوالي التيار ثابت والجهد بيتقسم.', 'I = V / R'],
      en: ['KVL: the voltages around a closed loop sum to zero: Vt = V1+V2+V3.', 'KCL: current into a node equals current out: I3 = I1+I2.', 'Parallel: same voltage, current splits. Series: same current, voltage splits.', 'I = V / R'] },

    create(E) {
      const D = this, T = E.THREE, std = E.std, TOP = 0.9, guided = E.mode === 'guided', L = o => E.tr(o);
      const S = { kind: 'kvl', placed: {}, red: false, black: false, on: false, set: 5, part: null, mode: 'V' };
      try { rows = JSON.parse(localStorage.getItem('lab_rows_kirchhoff') || '[]'); } catch (e) { rows = []; }
      const save = () => { try { localStorage.setItem('lab_rows_kirchhoff', JSON.stringify(rows)); } catch (e) {} };
      const built = () => IDS.every(k => S.placed[k]) && S.red && S.black;
      const live = () => S.on && built();
      const supply = () => S.on ? S.set * 1.018 : 0;
      const sol = () => solve(S.kind, supply(), REAL);

      const M = (geo, mat, x, y, z, par) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || E.root).add(m); return m; };
      const box = (w, h, d, mat, x, y, z, par) => M(new T.BoxGeometry(w, h, d), mat, x, y, z, par);
      const tube = (pts, r, mat, par) => M(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))), 48, r, 8), mat, 0, 0, 0, par);
      const metal = std(0xd5d8dc, { metalness: 0.85, roughness: 0.28 }), black = std(0x141518, { roughness: 0.55 }), cream = std(0xe4e1d3), red = std(0xc62a22, { roughness: 0.45 }), blue = std(0x1f5fa8), yellow = std(0xe8b21c);
      const face = (w, h, tw, th, draw, x, y, z, flat, par) => { const t = E.tex(tw, th, draw); t.anisotropy = 8; const m = M(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: 0.6 }), x, y, z, par); if (flat) m.rotation.x = -Math.PI / 2; return m; };
      const screen = (w, h, x, y, z, par) => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 180; const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; M(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t }), x, y, z, par);
        return (a, b, col) => { const c = cv.getContext('2d'); c.fillStyle = '#0b1210'; c.fillRect(0, 0, 512, 180); c.fillStyle = col; c.textAlign = 'center'; c.font = '700 80px monospace'; c.fillText(a, 256, 100); c.font = '34px sans-serif'; c.fillText(b, 256, 158); t.needsUpdate = true; }; };
      const pick = (mesh, ar, en, click) => E.addPickable({ mesh: mesh, name: { ar: ar, en: en }, dist: 3, click: () => { click(); update(); } });
      const locked = () => { if (S.on) E.toast(L({ ar: 'اقفل الباور الأول.', en: 'Switch the power off first.' }), 'bad'); return S.on; };

      box(0.5, 0.05, 0.35, black, -0.12, TOP + 0.025, 0.55);
      face(0.47, 0.31, 940, 620, c => { c.fillStyle = '#f1f1ec'; c.fillRect(0, 0, 940, 620); c.fillStyle = c.strokeStyle = '#17181c'; c.textAlign = 'center'; c.lineWidth = 3; c.font = '700 30px sans-serif'; c.fillText('Plug-in Board Kit', 230, 44); c.fillText('Arabia', 720, 44); c.fillText('+', 30, 80); c.fillText('−', 910, 80);
        for (let n = 0; n < 28; n++) { const x = 55 + n % 7 * 122, y = 120 + Math.floor(n / 7) * 122; c.strokeRect(x, y, 90, 82); c.fillText(n + 1, x + 45, y + 52); [[0, 0], [90, 0], [0, 82], [90, 82]].forEach(d => { c.beginPath(); c.arc(x + d[0], y + d[1], 8, 0, 7); c.fill(); }); } }, -0.12, TOP + 0.0515, 0.55, true);

      const Y = TOP + 0.075, plus = [-0.34, Y, 0.43], minus = [0.1, Y, 0.43];
      [[plus, red], [minus, black]].forEach(a => E.cyl(0.008, 0.01, 0.028, a[1], a[0][0], TOP + 0.062, a[0][2]));

      const blocks = {};
      IDS.forEach((k, i) => {
        const home = -0.25 + i * 0.12, g = box(0.07, 0.022, 0.042, cream, home, TOP + 0.022, 0.82);
        const body = E.cyl(0.0085, 0.0085, 0.038, std(0xd9b98a), 0, 0.022, 0, g); body.rotation.z = Math.PI / 2;
        [[-0.012, 0x6b3b1a], [-0.004, 0x111111], [0.004, 0x6b3b1a], [0.013, 0xc9a227]].forEach(b => { E.cyl(0.0089, 0.0089, 0.0035, std(b[1]), b[0], 0.022, 0, g).rotation.z = Math.PI / 2; });
        [-0.028, 0.028].forEach(x => { E.cyl(0.004, 0.004, 0.022, metal, x, 0.019, 0, g); E.cyl(0.0028, 0.0028, 0.018, metal, x, -0.018, 0, g); });
        box(0.056, 0.0025, 0.0025, metal, 0, 0.022, 0, g);
        face(0.045, 0.013, 180, 52, c => { c.fillStyle = '#e4e1d3'; c.fillRect(0, 0, 180, 52); c.fillStyle = '#111'; c.font = '700 30px sans-serif'; c.textAlign = 'center'; c.fillText(k + '  100Ω', 90, 37); }, 0, 0.0118, 0.012, true, g);
        blocks[k] = { m: g, home: home };
        pick(g, 'المقاومة ' + k + ' = 100Ω', 'Resistor ' + k + ' = 100Ω', () => {
          if (S.on) { S.part = k; return; }
          S.placed[k] = !S.placed[k]; S.part = null;
        });
      });
      const POS = { kvl: { R1: [-0.25, 0.55], R2: [-0.12, 0.55], R3: [0.01, 0.55] }, kcl: { R3: [-0.23, 0.5], R1: [-0.04, 0.54], R2: [-0.04, 0.64] }, par: { R1: [-0.12, 0.49], R2: [-0.12, 0.57], R3: [-0.12, 0.65] } };
      const NET = { kvl: [['+', 'R1a'], ['R1b', 'R2a'], ['R2b', 'R3a'], ['R3b', '-']], kcl: [['+', 'R3a'], ['R3b', 'R1a'], ['R1a', 'R2a'], ['R1b', '-'], ['R2b', 'R1b']], par: [['+', 'R1a'], ['R1a', 'R2a'], ['R2a', 'R3a'], ['-', 'R1b'], ['R1b', 'R2b'], ['R2b', 'R3b']] };
      const end = id => id === '+' ? plus : id === '-' ? minus : [POS[S.kind][id.slice(0, 2)][0] + (id[2] === 'a' ? -0.028 : 0.028), Y, POS[S.kind][id.slice(0, 2)][1]];

      box(0.24, 0.23, 0.28, cream, 0.34, TOP + 0.125, 0.43);
      face(0.232, 0.222, 480, 460, c => { c.fillStyle = '#d9d8d0'; c.fillRect(0, 0, 480, 460); c.fillStyle = '#2a82c4'; c.fillRect(12, 34, 456, 180); c.fillStyle = '#1c2230'; c.textAlign = 'center'; c.font = '700 22px sans-serif'; c.fillText('MTM   DC POWER SUPPLY', 240, 26); [['V −', 130, 250], ['V +', 350, 250], ['ON / OFF', 90, 445], ['−', 290, 445], ['+', 410, 445]].forEach(t => c.fillText(t[0], t[1], t[2])); }, 0.34, TOP + 0.125, 0.5715);
      const psu = screen(0.205, 0.072, 0.34, TOP + 0.178, 0.573);
      const knob = (x, d) => { const k = E.cyl(0.019, 0.021, 0.024, black, x, TOP + 0.093, 0.583); k.rotation.x = Math.PI / 2; box(0.003, 0.002, 0.014, cream, 0, 0.013, -0.008, k); pick(k, d > 0 ? 'زوّد الجهد' : 'قلّل الجهد', d > 0 ? 'Voltage up' : 'Voltage down', () => { S.set = Math.max(0, Math.min(12, S.set + d)); }); };
      knob(0.29, -1); knob(0.39, 1);
      pick(box(0.04, 0.024, 0.016, blue, 0.265, TOP + 0.045, 0.578), 'مفتاح الباور', 'Power switch', () => { S.on = !S.on; });
      const lead = {};
      [['black', 0.36, black, minus, 'السلك الأسود (−)', 'Black lead (−)'], ['red', 0.425, red, plus, 'السلك الأحمر (+)', 'Red lead (+)']].forEach(a => {
        const j = E.cyl(0.011, 0.011, 0.022, a[2], a[1], TOP + 0.045, 0.582); j.rotation.x = Math.PI / 2;
        const g = new T.Group(), p = a[3], far = a[0] === 'red' ? 0.3 : 0.36; E.root.add(g); lead[a[0]] = g;
        tube([[a[1], TOP + 0.045, 0.59], [a[1], TOP + 0.015, 0.68], [0.18, TOP + 0.02, far], [p[0], TOP + 0.13, p[2] - 0.04], [p[0], Y + 0.012, p[2]]], 0.004, a[2], g);
        pick(j, a[4], a[5], () => { if (!locked()) S[a[0]] = !S[a[0]]; });
      });

      const mm = new T.Group(); mm.position.set(0.21, TOP, 0.77); mm.rotation.y = -0.2; E.root.add(mm);
      const holster = box(0.115, 0.19, 0.04, yellow, 0, 0.097, 0, mm);
      box(0.099, 0.174, 0.008, black, 0, 0.097, 0.019, mm);
      const meter = screen(0.085, 0.036, 0, 0.152, 0.0235, mm);
      const dial = E.cyl(0.026, 0.028, 0.012, std(0x55585e), 0, 0.085, 0.028, mm); dial.rotation.x = Math.PI / 2;
      box(0.006, 0.004, 0.036, cream, 0, 0.008, 0, dial);
      [['V', -0.038, 0.11], ['A', 0.038, 0.11]].forEach(a => face(0.014, 0.014, 40, 40, c => { c.fillStyle = '#141518'; c.fillRect(0, 0, 40, 40); c.fillStyle = '#fff'; c.font = '700 30px sans-serif'; c.textAlign = 'center'; c.fillText(a[0], 20, 31); }, a[1], a[2], 0.024, false, mm));
      [[-0.03, black], [0, black], [0.03, red]].forEach(a => { E.cyl(0.007, 0.007, 0.008, a[1], a[0], 0.032, 0.026, mm).rotation.x = Math.PI / 2; });
      const swap = () => { S.mode = S.mode === 'V' ? 'A' : 'V'; dial.rotation.y = S.mode === 'V' ? 0.7 : -0.7; };
      dial.rotation.y = 0.7;
      pick(dial, 'مفتاح الملتيميتر (V / A)', 'Multimeter dial (V / A)', swap);
      pick(holster, 'الملتيميتر (V / A)', 'Multimeter (V / A)', swap);

      const wiring = new T.Group(); E.root.add(wiring);
      function rewire() {
        while (wiring.children.length) { const m = wiring.children.pop(); m.geometry.dispose(); wiring.remove(m); }
        NET[S.kind].forEach((w, i) => {
          if (w.some(id => id.length > 1 && !S.placed[id.slice(0, 2)])) return;
          const a = end(w[0]), b = end(w[1]), h = Y + 0.03 + i * 0.004;
          tube([a, [a[0] * 0.75 + b[0] * 0.25, h, a[2] * 0.75 + b[2] * 0.25], [a[0] * 0.25 + b[0] * 0.75, h, a[2] * 0.25 + b[2] * 0.75], b], 0.0032, w.indexOf('-') >= 0 ? black : i % 2 ? blue : red, wiring);
        });
        if (!S.part || !S.placed[S.part]) return;
        [['a', red, 0.24], ['b', black, 0.18]].forEach(p => {
          const e = end(S.part + p[0]);
          E.cyl(0.004, 0.001, 0.03, metal, e[0], e[1] + 0.022, e[2] + 0.006, wiring);
          E.cyl(0.006, 0.006, 0.045, p[1], e[0], e[1] + 0.058, e[2] + 0.006, wiring);
          tube([[e[0], e[1] + 0.08, e[2] + 0.006], [e[0], Y + 0.11, 0.73], [p[2], TOP + 0.01, 0.84], [p[2], TOP + 0.032, 0.8]], 0.0025, p[1], wiring);
        });
      }

      const body = document.querySelector('#panelBody'), head = document.querySelector('#panelHead'), panel = document.querySelector('#panel');
      body.innerHTML = '<div class="kir"><div dir="ltr">' + KINDS.map(k => '<button type="button" class="btn" data-kind="' + k + '"></button>').join('') + '</div><p data-k="hint"></p><div dir="ltr">' + IDS.concat('Vt').map(k => '<button type="button" class="btn" data-part="' + k + '">' + k + '</button>').join('') +
        '</div><div dir="ltr"><input data-k="v" inputmode="decimal" placeholder="V" aria-label="V"><input data-k="i" inputmode="decimal" placeholder="I (A)" aria-label="I"><button type="button" class="btn main" data-a="rec"></button></div><p data-k="sum" dir="ltr"></p></div>';
      const q = k => body.querySelector('[data-k="' + k + '"]'), rec = body.querySelector('[data-a="rec"]');
      const get = p => rows.find(r => r.kind === S.kind && r.part === p);
      body.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.kind && b.dataset.kind !== S.kind) { Object.assign(S, { kind: b.dataset.kind, placed: {}, red: false, black: false, on: false, part: null }); q('v').value = q('i').value = ''; }
        if (b.dataset.part) S.part = b.dataset.part;
        if (b.dataset.a === 'rec') {
          const num = k => parseFloat(q(k).value.replace(',', '.')), V = num('v'), I = num('i');
          if (!live() || !S.part) return E.toast(L({ ar: 'كمّل الدايرة وشغّل الباور واختار هتقيس إيه.', en: 'Complete the circuit, switch on and choose what to measure.' }), 'bad');
          if (!(V > 0) || (S.part !== 'Vt' && !(I > 0))) return E.toast(L({ ar: 'اكتب القراءة (V و A).', en: 'Type the readings (V and A).' }), 'bad');
          rows = rows.filter(r => !(r.kind === S.kind && r.part === S.part));
          rows.push({ kind: S.kind, part: S.part, V: V, I: I || 0, E: supply() }); save(); q('v').value = q('i').value = '';
          E.toast(L({ ar: 'اتسجلت في الكشكول.', en: 'Saved in your notebook.' }));
        }
        update();
      };
      function hint() {
        if (!IDS.every(k => S.placed[k])) return { ar: 'دوس على R1 و R2 و R3 اللي قدّام اللوحة عشان تركبهم.', en: 'Click R1, R2 and R3 in front of the board to plug them in.' };
        if (!S.black || !S.red) return { ar: 'وصّل السلك الأسود والأحمر من أطراف الباور.', en: 'Connect the black and red leads at the power supply.' };
        if (!S.on) return { ar: 'اظبط 5 فولت وشغّل الباور.', en: 'Set 5 V and switch on.' };
        return { ar: 'دوس على مقاومة عشان تحط أطراف الملتيميتر عليها، ودوس على الملتيميتر يبدّل V و A.', en: 'Click a resistor to probe it; click the multimeter to switch V / A.' };
      }
      function sums() {
        const v = p => get(p) && get(p).V, i = p => get(p) && get(p).I, f = (x, n) => x.toFixed(n);
        if (S.kind === 'kvl') return IDS.every(v) && v('Vt') ? 'V1+V2+V3 = ' + f(v('R1') + v('R2') + v('R3'), 2) + ' V  |  Vt = ' + f(v('Vt'), 2) + ' V' : '';
        if (!IDS.every(i)) return '';
        if (S.kind === 'kcl') return 'I1+I2 = ' + f(i('R1') + i('R2'), 3) + ' A  |  I3 = ' + f(i('R3'), 3) + ' A';
        return 'It = I1+I2+I3 = ' + f(i('R1') + i('R2') + i('R3'), 3) + ' A';
      }
      function update() {
        IDS.forEach(k => { const b = blocks[k], p = POS[S.kind][k]; if (S.placed[k]) b.m.position.set(p[0], TOP + 0.078, p[1]); else b.m.position.set(b.home, TOP + 0.022, 0.82); });
        lead.red.visible = S.red; lead.black.visible = S.black;
        rewire();
        const s = sol(), on = live() && S.part;
        psu(S.on ? supply().toFixed(2) + ' V' : '', S.on ? (live() ? s.I.Vt.toFixed(3) : '0.000') + ' A' : 'set ' + S.set + ' V', '#4dff88');
        meter(on ? s[S.mode][S.part].toFixed(S.mode === 'V' ? 2 : 3) : (S.mode === 'V' ? '0.00' : '0.000'), (S.mode === 'V' ? 'DC V  ' : 'DC A  ') + (S.part || ''), '#d8f0c0');
        q('hint').textContent = guided ? L(hint()) : '';
        q('sum').textContent = sums();
        body.querySelectorAll('[data-kind]').forEach(b => { const k = b.dataset.kind; b.classList.toggle('sel', k === S.kind); b.textContent = L(NAME[k]); });
        body.querySelectorAll('[data-part]').forEach(b => { b.classList.toggle('sel', b.dataset.part === S.part); b.hidden = b.dataset.part === 'Vt' && S.kind !== 'kvl'; });
        if (S.kind !== 'kvl' && S.part === 'Vt') S.part = null;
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
