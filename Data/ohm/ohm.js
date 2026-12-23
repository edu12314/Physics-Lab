(function () {
  const NOM = { R1: 100, R2: 220 }, REAL = { R1: 98, R2: 218 };
  const res = (k, o) => k === 'Rs' ? o.R1 + o.R2 : k === 'Rp' ? o.R1 * o.R2 / (o.R1 + o.R2) : o[k];
  const KINDS = ['R1', 'R2', 'Rs', 'Rp'];
  const NAME = { R1: { ar: 'R₁ لوحدها', en: 'R₁ alone' }, R2: { ar: 'R₂ لوحدها', en: 'R₂ alone' }, Rs: { ar: 'توالي', en: 'Series' }, Rp: { ar: 'توازي', en: 'Parallel' } };
  let rows = [];
  const css = document.createElement('style'), P = '#panel.expPanel:has(.ohm)';
  css.textContent = P + '{top:auto;bottom:64px;width:min(300px,calc(100vw - 20px));max-height:calc(100dvh - 130px)}' +
    P + '.closed{width:auto}.ohm{display:grid;gap:8px;padding-top:4px}.ohm p{font-size:.82rem;line-height:1.5}' +
    '.ohm div{display:flex;gap:4px}.ohm .btn{flex:1;padding:4px 6px}.ohm .btn.sel{background:var(--ink);color:var(--paper)}' +
    '.ohm small{display:block;font-size:.68rem;line-height:1.2}.ohm output{flex:1.3;align-self:stretch;display:grid;place-items:center;font-family:var(--mono);font-weight:600;background:#b9c6a0;border:1.5px solid var(--ink)}' +
    '.ohm input{width:100%;min-width:0;padding:4px;text-align:center;border:1.5px solid var(--ink);background:var(--paper3)}' +
    '@media (pointer:coarse){' + P + '{top:auto;bottom:8px;width:min(270px,42vw);max-height:calc(100dvh - 64px)}' + P + '.closed{bottom:8px}}';
  document.head.appendChild(css);
  window.LAB_NOTEBOOK.spec.ohm = {
    need: 20, tol: 0.04,
    head: { ar: ['الدايرة', 'V (فولت)', 'I (mA)', 'R = V/I (Ω)'], en: ['Circuit', 'V (volt)', 'I (mA)', 'R = V/I (Ω)'] },
    sort: (a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || a.V - b.V,
    cells: r => [r.kind, r.V.toFixed(2), r.I, (1000 * r.V / r.I).toFixed(1)],
    graphs: [{
      name: { ar: 'الجراف (الأربع خطوط)', en: 'Graph (all four lines)' }, x: 'I (mA)', y: 'V (volt)', xmax: 165, xstep: 15, ymax: 10, ystep: 0.5,
      point: r => [r.I, r.V], series: KINDS.map((k, i) => ({ only: r => r.kind === k, tag: ['R1', 'R2', 'Rs', 'Rp'][i], col: ['#1d1d1f', '#1f4f8f', '#8c2f1b', '#2e6b34'][i] })),
      result: (f, lab) => {
        const en = lab.lang() === 'en', R = {};
        f.forEach(x => { R[x.tag] = x.m * 1000; });
        const out = [en ? 'Each circle is one table row: I to the right, V upwards. One ruler line from the origin per circuit; its slope ΔV/ΔI (I in amperes) is R.' : 'كل دايرة = صف من الجدول: التيار I يمين والجهد V فوق. لكل توصيلة خط بالمسطرة من الأصل، وميله ΔV ÷ ΔI (التيار بالأمبير) هو المقاومة.'];
        if (R.R1 && R.R2) [['Rs', R.R1 + R.R2, 'R₁+R₂'], ['Rp', R.R1 * R.R2 / (R.R1 + R.R2), 'R₁R₂/(R₁+R₂)']].forEach(t => {
          if (R[t[0]]) out.push(t[0] + ': ' + (en ? 'theory ' : 'النظري ') + t[2] + ' = ' + t[1].toFixed(1) + ' Ω ، ' + (en ? 'from graph ' : 'من الجراف ') + R[t[0]].toFixed(1) + ' Ω ، ' + (en ? 'error ' : 'الخطأ ') + (Math.abs(R[t[0]] - t[1]) / t[1] * 100).toFixed(1) + '%');
        });
        return out.join(' — ');
      }
    }],
    key: r => r.kind + Math.round(r.V),
    truth: r => ({ got: r.I, want: 1000 * r.V / res(r.kind, REAL), abs: 1.1 }),
    what: { ar: 'التيار', en: 'current' },
    label: r => r.kind + ' @ ' + r.V.toFixed(1) + ' V',
    doctor: ['Data/ohm/doctor-notebook.jpg']
  };

  window.LAB_DATA.ohm = {
    title: { ar: 'قانون أوم', en: "Ohm's law" }, formula: 'V = I · R',
    board: { ar: 'توالي: R₁+R₂   ،   توازي: R₁R₂/(R₁+R₂)', en: 'Series: R₁+R₂   ,   Parallel: R₁R₂/(R₁+R₂)' },
    table: { x: 0.05, z: 1.3, yaw: 0, pitch: -0.72 }, zoom: 16, seat: { z: 1.34, pitch: -0.48, fov: 46 },
    tut1: { ar: 'هتوصّل مقاومة (وبعدين مقاومتين توالي وتوازي) بالباور سبلاي، تغيّر الجهد 2، 4، 6، 8، 10 فولت، تقرا التيار من الشاشة وترسم V مع I.', en: 'Connect a resistor (then two in series and in parallel) to the power supply, set 2, 4, 6, 8, 10 V, read the current and plot V against I.' },
    goal: { ar: 'تحقيق قانون أوم وإيجاد المقاومة المكافئة للتوالي والتوازي.', en: "Verify Ohm's law and find the series and parallel equivalent resistance." },
    theory: { ar: ['التيار المار في موصل يتناسب طرديًا مع فرق الجهد بين طرفيه عند ثبوت درجة الحرارة: V = I·R.', 'رسم V مع I خط مستقيم يمر بنقطة الأصل وميله R. حوّل التيار من mA لأمبير.', 'التوالي: التيار له طريق واحد فالمقاومة تكبر والتيار يقل. التوازي: الجهد واحد على المقاومتين والتيار له طريقين فيزيد والمقاومة المكافئة تقل.', 'نسبة الخطأ = |العملي − النظري| ÷ النظري × 100. العملي من ميل الخط، والنظري من القانون.', 'توالي: R = R₁ + R₂. توازي: R = R₁R₂ / (R₁ + R₂).'],
      en: ['At constant temperature the current through a conductor is proportional to the voltage: V = I·R.', 'V against I is a straight line through the origin with slope R. Convert mA to A.', 'Series: one path, so resistance grows and current drops. Parallel: same voltage on both, two paths, so current grows.', 'Error % = |experimental − theory| / theory × 100. Experimental comes from the slope, theory from the formula.', 'Series: R = R₁ + R₂. Parallel: R = R₁R₂ / (R₁ + R₂).'] },

    create(E) {
      const D = this, T = E.THREE, std = E.std, TOP = 0.9;
      const guided = E.mode === 'guided', L = o => E.tr(o);
      const S = { kind: 'R1', placed: {}, red: false, black: false, on: false, set: 0, off: 0, k: 1, flick: 1 };
      try { rows = JSON.parse(localStorage.getItem('lab_rows_ohm') || '[]'); } catch (e) { rows = []; }
      const save = () => { try { localStorage.setItem('lab_rows_ohm', JSON.stringify(rows)); } catch (e) {} };
      const need = () => S.kind === 'R1' || S.kind === 'R2' ? [S.kind] : ['R1', 'R2'];
      const built = () => need().every(k => S.placed[k]);
      const volts = () => S.on && S.set ? (S.set + S.off) * (1 + (S.flick - 1) / 3) : 0;
      const amps = () => S.on && built() && S.red && S.black ? volts() / (res(S.kind, REAL) * S.k) * S.flick : 0;

      const M = (geo, mat, x, y, z, par) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (par || E.root).add(m); return m; };
      const rbox = (w, h, d, r, mat, x, y, z, par) => {
        const a = w / 2 - r, b = d / 2 - r, sh = new T.Shape();
        sh.absarc(a, b, r, 0, Math.PI / 2); sh.absarc(-a, b, r, Math.PI / 2, Math.PI); sh.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); sh.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
        const g = new T.ExtrudeGeometry(sh, { depth: h - 0.006, bevelThickness: 0.003, bevelSize: 0.003, bevelOffset: -0.003, bevelSegments: 2, curveSegments: 6 });
        g.rotateX(-Math.PI / 2); g.translate(0, -(h - 0.006) / 2, 0); return M(g, mat, x, y, z, par);
      };
      const tube = (pts, r, mat, seg) => M(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], TOP + p[1], p[2]))), seg || 60, r, 8), mat, 0, 0, 0);
      const metal = std(0xd5d8dc, { metalness: 0.85, roughness: 0.28 }), black = std(0x141518, { roughness: 0.55 }), cream = std(0xe4e1d3, { roughness: 0.5 }), rubber = std(0xc62a22, { roughness: 0.45 });
      const flat = (w, d, tw, th, draw, x, y, z) => { const tex = E.tex(tw, th, draw); tex.anisotropy = 8; const m = M(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map: tex, roughness: 0.6 }), x, y, z); m.rotation.x = -Math.PI / 2; return m; };
      const col = n => -0.12 + ((73 + n * 92) / 700 - 0.5) * 0.47, rowZ = n => 0.55 + ((120 + n * 92) / 460 - 0.5) * 0.31;

      rbox(0.505, 0.05, 0.348, 0.012, black, -0.12, TOP + 0.025, 0.55);
      flat(0.47, 0.31, 1400, 920, c => {
        c.scale(2, 2); c.fillStyle = '#f1f1ec'; c.fillRect(0, 0, 700, 460); c.fillStyle = c.strokeStyle = '#17181c'; c.textAlign = 'center'; c.lineWidth = 2.5;
        c.font = '700 16px sans-serif'; c.fillText('Plug-in Board Kit', 175, 26); c.fillText('Ability For Science & Technology', 530, 26);
        c.save(); c.translate(350, 26); c.scale(1, 0.42); c.fillStyle = '#1d2f6f'; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill(); c.restore();
        c.fillStyle = '#fff'; c.font = 'italic 700 28px serif'; c.fillText('Arabia', 350, 35); c.fillStyle = '#17181c';
        [[60, 270], [430, 640]].forEach(a => { c.beginPath(); c.moveTo(a[0], 52); c.lineTo(a[1], 52); c.stroke(); });
        c.font = '700 24px sans-serif'; c.fillText('+', 30, 60); c.fillText('−', 670, 60);
        for (let n = 0; n < 28; n++) { const x = 40 + (n % 7) * 92, y = 90 + Math.floor(n / 7) * 92; c.strokeRect(x, y, 66, 60); c.fillText(String(n + 1), x + 33, y + 39); }
      }, -0.12, TOP + 0.0515, 0.55);
      const holes = [];
      for (let n = 0; n < 28; n++) [[0, 0], [66, 0], [0, 60], [66, 60]].forEach(d => holes.push([40 + n % 7 * 92 + d[0], 90 + Math.floor(n / 7) * 92 + d[1]]));
      [0, 1, 2, 3].forEach(i => holes.push([60 + i * 70, 52], [430 + i * 70, 52]));
      [[new T.CylinderGeometry(0.0046, 0.0046, 0.002, 14), metal, 0.0522], [new T.CylinderGeometry(0.0024, 0.0024, 0.002, 10), black, 0.0528]].forEach(a => {
        const im = new T.InstancedMesh(a[0], a[1], holes.length), o = new T.Object3D();
        holes.forEach((h, i) => { o.position.set(-0.12 + (h[0] / 700 - 0.5) * 0.47, TOP + a[2], 0.55 + (h[1] / 460 - 0.5) * 0.31); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
        E.root.add(im);
      });
      [-0.362, 0.122].forEach(x => [0.388, 0.712].forEach(z => E.cyl(0.005, 0.005, 0.003, metal, x, TOP + 0.051, z)));

      const scr = document.createElement('canvas'); scr.width = 512; scr.height = 160;
      const scrTex = new T.CanvasTexture(scr); scrTex.encoding = T.sRGBEncoding;
      rbox(0.24, 0.232, 0.29, 0.014, cream, 0.34, TOP + 0.128, 0.435);
      [-0.09, 0.09].forEach(x => [0.32, 0.55].forEach(z => E.cyl(0.014, 0.016, 0.012, black, 0.34 + x, TOP + 0.006, z)));
      for (let i = 0; i < 6; i++) rbox(0.008, 0.007, 0.1, 0.003, black, 0.25 + i * 0.011, TOP + 0.243, 0.38);
      tube([[0.34, 0.245, 0.33], [0.34, 0.285, 0.36], [0.34, 0.288, 0.48], [0.34, 0.245, 0.52]], 0.011, black);
      const face = E.tex(960, 928, c => {
        c.scale(2, 2); c.fillStyle = '#d9d8d0'; c.fillRect(0, 0, 480, 464); c.fillStyle = '#2a82c4'; c.fillRect(12, 34, 456, 180);
        c.textAlign = 'center'; c.fillStyle = '#1c2230'; c.font = '700 24px sans-serif'; c.fillText('MTM   DC POWER SUPPLY', 240, 26);
        c.font = '700 20px sans-serif'; [['CURRENT', 125, 240], ['VOLTAGE', 355, 240], ['FINE', 60, 320], ['COARSE', 180, 320], ['V −', 295, 320], ['V +', 415, 320], ['ON / OFF', 90, 448], ['−', 270, 448], ['GND', 340, 448], ['+', 410, 448]].forEach(t => c.fillText(t[0], t[1], t[2]));
      });
      face.anisotropy = 8;
      M(new T.PlaneGeometry(0.232, 0.224), new T.MeshStandardMaterial({ map: face, roughness: 0.55 }), 0.34, TOP + 0.128, 0.5815);
      M(new T.PlaneGeometry(0.208, 0.065), new T.MeshBasicMaterial({ map: scrTex }), 0.34, TOP + 0.18, 0.5825);

      const pick = (mesh, ar, en, click) => E.addPickable({ mesh: mesh, name: { ar: ar, en: en }, dist: 3, click: () => { const was = JSON.stringify([S.placed, S.red, S.black, S.on]); click(); update(); if (was !== JSON.stringify([S.placed, S.red, S.black, S.on])) tell(); } });
      const knob = x => { const k = E.cyl(0.0185, 0.021, 0.022, cream, x, TOP + 0.101, 0.593); k.rotation.x = Math.PI / 2;
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; M(new T.BoxGeometry(0.0022, 0.02, 0.0022), cream, Math.cos(a) * 0.019, 0, Math.sin(a) * 0.019, k); }
        M(new T.BoxGeometry(0.0028, 0.002, 0.012), black, 0, 0.012, -0.008, k); return k; };
      const rnd = a => (Math.random() * 2 - 1) * a;
      const step = d => { S.set = Math.max(0, Math.min(12, S.set + d)); S.off = rnd(0.06); };
      knob(0.254); knob(0.312);
      E.cyl(0.004, 0.004, 0.004, new T.MeshBasicMaterial({ color: 0x39ff6a }), 0.34, TOP + 0.106, 0.584).rotation.x = Math.PI / 2;
      pick(knob(0.368), 'قلّل الجهد (−1V)', 'Voltage −1 V', () => step(-1));
      pick(knob(0.426), 'زوّد الجهد (+1V)', 'Voltage +1 V', () => step(1));
      pick(rbox(0.045, 0.024, 0.016, 0.006, std(0x1565c0), 0.265, TOP + 0.047, 0.587), 'مفتاح الباور', 'Power switch', () => { S.on = !S.on; });

      const block = (k, x) => {
        const tex = E.tex(200, 130, c => { c.fillStyle = '#e8e0c4'; c.fillRect(0, 0, 200, 130); c.strokeStyle = c.fillStyle = '#15171a'; c.lineWidth = 6;
          c.beginPath(); c.moveTo(14, 50); c.lineTo(60, 50); c.moveTo(140, 50); c.lineTo(186, 50); c.stroke(); c.strokeRect(60, 34, 80, 32);
          [14, 186].forEach(px => { c.beginPath(); c.arc(px, 50, 9, 0, 7); c.fill(); }); c.font = '700 30px sans-serif'; c.textAlign = 'center'; c.fillText(k + ' = ' + NOM[k] + 'Ω', 100, 110); });
        const m = rbox(0.064, 0.03, 0.044, 0.006, std(0xe8e0c4, { roughness: 0.45 }), x, TOP + 0.02, 0.83);
        const top = M(new T.PlaneGeometry(0.058, 0.038), new T.MeshStandardMaterial({ map: tex }), 0, 0.0153, 0, m); top.rotation.x = -Math.PI / 2;
        [-0.022, 0.022].forEach(px => E.cyl(0.0028, 0.0028, 0.016, metal, px, -0.022, 0, m));
        pick(m, 'المقاومة ' + k + ' = ' + NOM[k] + 'Ω', 'Resistor ' + k + ' = ' + NOM[k] + 'Ω', () => {
          if (S.on) return E.toast(L({ ar: 'اقفل الباور الأول.', en: 'Switch the power off first.' }), 'bad');
          if (need().indexOf(k) < 0) return E.toast(L({ ar: 'المقاومة دي مش في الدايرة اللي اخترتها.', en: 'That resistor is not in the chosen circuit.' }), 'bad');
          S.placed[k] = !S.placed[k];
        });
        return { m: m, home: x };
      };
      const blocks = { R1: block('R1', -0.1), R2: block('R2', 0.05) };

      rbox(0.4, 0.028, 0.055, 0.012, std(0xf4f4f0, { roughness: 0.4 }), -0.18, TOP + 0.014, 0.31);
      [-0.3, -0.22, -0.14, -0.06, 0.02].forEach(x => E.cyl(0.018, 0.018, 0.002, std(0xcfd0cc), x, TOP + 0.029, 0.31));
      tube([[-0.3, 0.04, 0.31], [-0.32, 0.075, 0.27], [-0.45, 0.01, 0.22], [-0.7, 0.008, 0.2]], 0.006, black);
      flat(0.3, 0.032, 900, 96, c => { c.fillStyle = '#f3efe0'; c.fillRect(0, 0, 900, 96); c.fillStyle = '#222'; c.font = '26px sans-serif'; for (let i = 0; i <= 150; i++) { c.fillRect(15 + i * 5.8, 0, 2, i % 10 ? 22 : 40); if (i % 10 === 0) c.fillText(i / 10, 8 + i * 5.8, 70); } }, -0.33, TOP + 0.005, 0.86);
      [[0.13, 0.9, 0.02], [0.1, 0.95, -0.03]].forEach(p => { const g = rbox(0.13, 0.014, 0.016, 0.006, rubber, p[0], TOP + 0.009, p[1]); g.rotation.y = p[2] * 4; E.cyl(0.0022, 0.001, 0.04, metal, 0.085, 0, 0, g).rotation.z = Math.PI / 2; });
      tube([[0.065, 0.008, 0.9], [-0.05, 0.006, 0.98], [-0.16, 0.006, 0.92], [-0.08, 0.006, 0.89], [0.0, 0.006, 0.95], [0.035, 0.009, 0.95]], 0.0035, rubber, 90);

      const wires = {};
      const plug = (g, x, y, z, mat, flatZ) => { const b = E.cyl(0.0075, 0.009, 0.034, mat, x, y, z, g); const t = E.cyl(0.0028, 0.0028, 0.016, metal, x, y, z, g);
        if (flatZ) { b.rotation.x = t.rotation.x = Math.PI / 2; t.position.z -= 0.022; } else t.position.y -= 0.024; };
      const wire = k => {
        if (wires[k]) { E.root.remove(wires[k]); wires[k] = null; }
        if (!S[k]) return;
        const red = k === 'red', mat = red ? rubber : black, g = new T.Group(), tx = red ? 0.425 : 0.34;
        const ex = S.kind === 'Rs' ? col(red ? 3 : 2) + (red ? 0.022 : -0.022) : col(3) + (red ? 0.022 : -0.022), ez = rowZ(1), ey = 0.092;
        const t = tube([[tx, 0.047, 0.63], [tx, 0.012, 0.7], [red ? 0.22 : 0.05, 0.007, red ? 0.78 : 0.82], [red ? 0.1 : -0.32, 0.03, 0.775], [red ? 0.08 : -0.29, 0.1, 0.71], [ex, ey + 0.05, ez + 0.02], [ex, ey + 0.017, ez]], 0.0042, mat, 110);
        g.add(t); plug(g, tx, TOP + 0.047, 0.615, mat, true); plug(g, ex, TOP + ey, ez, mat); E.root.add(g); wires[k] = g;
      };
      const jack = (k, x, color, ar, en) => pick((() => { const j = E.cyl(0.011, 0.011, 0.022, std(color), x, TOP + 0.047, 0.592); j.rotation.x = Math.PI / 2; return j; })(), ar, en, () => {
        if (S.on) return E.toast(L({ ar: 'اقفل الباور قبل التوصيل أو الفك.', en: 'Switch off before changing wires.' }), 'bad');
        S[k] = !S[k]; S.k = 1 + rnd(0.006); wire(k);
      });
      jack('black', 0.34, 0x222222, 'السلك الأسود (−)', 'Black lead (−)');
      jack('red', 0.425, 0xd32f2f, 'السلك الأحمر (+)', 'Red lead (+)');

      const body = document.querySelector('#panelBody'), head = document.querySelector('#panelHead');
      body.innerHTML = '<div class="ohm"><div dir="ltr">' + KINDS.map(k => '<button type="button" class="btn" data-kind="' + k + '"></button>').join('') + '</div><p data-k="hint"></p>' +
        '<div dir="ltr"><button type="button" class="btn" data-a="pw"></button><button type="button" class="btn" data-a="dn">V −</button><output data-k="set"></output><button type="button" class="btn" data-a="up">V +</button></div>' +
        '<div dir="ltr"><input data-k="v" type="number" step="0.01" placeholder="V" aria-label="V"><input data-k="i" type="number" step="0.1" placeholder="mA" aria-label="mA"><button type="button" class="btn main" data-a="rec"></button></div></div>';
      const q = k => body.querySelector('[data-k="' + k + '"]');
      const act = a => body.querySelector('[data-a="' + a + '"]');
      const panel = document.querySelector('#panel');
      const tell = () => {};
      body.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const a = b.dataset.a, kind = b.dataset.kind;
        if (kind && kind !== S.kind) { S.kind = kind; S.placed = {}; S.on = false; S.set = 0; S.red = S.black = false; wire('red'); wire('black'); q('v').value = q('i').value = ''; }
        if (a === 'pw') S.on = !S.on;
        if (a === 'up') step(1);
        if (a === 'dn') step(-1);
        if (a === 'rec') {
          const V = parseFloat(q('v').value), I = parseFloat(q('i').value);
          if (!amps()) return E.toast(L({ ar: 'كمّل الدايرة وشغّل الباور وارفع الجهد الأول.', en: 'Complete the circuit, switch on and raise the voltage first.' }), 'bad');
          if (!(V > 0 && I > 0)) return E.toast(L({ ar: 'اكتب V و mA من الشاشة.', en: 'Type V and mA from the display.' }), 'bad');
          rows = rows.filter(r => !(r.kind === S.kind && Math.round(r.V) === Math.round(V)));
          rows.push({ kind: S.kind, V: V, I: I }); save(); q('v').value = q('i').value = '';
          E.toast(L({ ar: 'اتسجلت في الكشكول.', en: 'Saved in your notebook.' }));
        }
        update();
      };

      function hint() {
        if (!built()) return { ar: 'دوس على ' + need().join(' و ') + ' (قدّام اللوحة) عشان تركبها.', en: 'Click ' + need().join(' and ') + ' (in front of the board) to plug it in.' };
        if (!S.black) return { ar: 'وصّل السلك الأسود: دوس على الطرف الأسود في الباور.', en: 'Connect the black lead: click the black terminal.' };
        if (!S.red) return { ar: 'وصّل السلك الأحمر.', en: 'Connect the red lead.' };
        if (!S.on) return { ar: 'شغّل الباور.', en: 'Switch the power on.' };
        return { ar: 'اظبط 2، 4، 6، 8، 10 فولت، واقرا الجهد (أخضر) والتيار (أحمر، بالأمبير: 0.020 A = 20 mA) وسجّلهم.', en: 'Set 2, 4, 6, 8, 10 V; read voltage (green) and current (red, in amps: 0.020 A = 20 mA) and record.' };
      }
      function drawScreen() {
        const c = scr.getContext('2d'); c.fillStyle = '#0b1210'; c.fillRect(0, 0, 512, 160);
        c.font = '700 70px monospace'; c.textAlign = 'center';
        c.fillStyle = '#ff3b30'; c.fillText(S.on ? amps().toFixed(3) : '', 128, 95);
        c.fillStyle = '#4dff88'; c.fillText(S.on ? volts().toFixed(2).padStart(5, '0') : '', 384, 95);
        c.font = '28px sans-serif'; c.fillStyle = '#ccd'; c.fillText('A', 128, 142); c.fillText('V', 384, 142);
        scrTex.needsUpdate = true;
      }
      let wait = 0;
      E.ticks.push(dt => { wait += dt; if (wait > 0.7 && S.on) { wait = 0; S.flick = 1 + rnd(0.004); drawScreen(); } });
      function update() {
        Object.keys(blocks).forEach(k => {
          const b = blocks[k];
          if (!S.placed[k]) return b.m.position.set(b.home, TOP + 0.02, 0.83);
          if (S.kind === 'Rs') b.m.position.set(col(k === 'R1' ? 2 : 3), TOP + 0.068, rowZ(1));
          else if (S.kind === 'Rp') b.m.position.set(col(3), TOP + 0.068, rowZ(k === 'R1' ? 0 : 1));
          else b.m.position.set(col(3), TOP + 0.068, rowZ(1));
        });
        drawScreen();
        q('hint').textContent = guided ? L(hint()) : '';
        q('set').textContent = S.set + ' V';
        act('pw').textContent = S.on ? L({ ar: 'اقفل', en: 'Off' }) : L({ ar: 'شغّل', en: 'On' });
        const n = k => rows.filter(r => r.kind === k).length;
        body.querySelectorAll('[data-kind]').forEach(b => { const k = b.dataset.kind; b.classList.toggle('sel', k === S.kind); b.innerHTML = (k === 'Rs' || k === 'Rp' ? L(NAME[k]) : k) + '<small>' + n(k) + '/5</small>'; });
        document.querySelector('#checkContent').innerHTML = '<ul class="clist">' + KINDS.map(k => '<li class="' + (n(k) >= 5 ? 'done' : '') + '">' + L(NAME[k]) + ' (' + n(k) + '/5)</li>').join('') + '</ul>';
        guideBar();
        E.shadowDirty = true;
      }
      const VOLTS = [2, 4, 6, 8, 10];
      const press = en => { const p = E.pickables.find(x => x.name && x.name.en === en); if (p) p.click(); };
      function guideBar() {
        if (!guided) return;
        const count = k => rows.filter(r => r.kind === k).length;
        const miss = need().find(k => !S.placed[k]), lead = !S.black ? 'black' : !S.red ? 'red' : '';
        let title, label, fn;
        if (miss) { title = L({ ar: 'ركّب المقاومة ', en: 'Plug in ' }) + miss; label = L({ ar: 'ركّب ', en: 'Plug ' }) + miss; fn = () => { S.on = false; press('Resistor ' + miss + ' = ' + NOM[miss] + 'Ω'); }; }
        else if (lead) { const red = lead === 'red'; title = L(red ? { ar: 'وصّل السلك الأحمر', en: 'Connect the red lead' } : { ar: 'وصّل السلك الأسود', en: 'Connect the black lead' }); label = L({ ar: 'وصّل السلك', en: 'Connect' }); fn = () => { S.on = false; press(red ? 'Red lead (+)' : 'Black lead (−)'); }; }
        else if (!S.on) { title = L({ ar: 'شغّل الباور', en: 'Switch the power on' }); label = L({ ar: 'شغّل', en: 'Switch on' }); fn = () => { S.on = true; update(); }; }
        else if (count(S.kind) < 5) {
          const v = VOLTS.find(x => !rows.some(r => r.kind === S.kind && Math.round(r.V) === x)) || 2;
          if (S.set !== v) { title = L({ ar: 'ارفع الجهد لـ ', en: 'Set the supply to ' }) + v + ' V'; label = L({ ar: 'اظبط ', en: 'Set ' }) + v + ' V'; fn = () => { S.set = v; S.off = rnd(0.06); update(); }; }
          else { title = L({ ar: 'اقرا الشاشة وسجّل', en: 'Read the display and record' }); label = L({ ar: 'سجّل القراءة', en: 'Record' }); fn = () => { q('v').value = volts().toFixed(2); q('i').value = (amps() * 1000).toFixed(1); act('rec').click(); }; }
        } else {
          const other = KINDS.find(k => count(k) < 5);
          title = other ? L({ ar: 'خلصت ', en: 'Done: ' }) + L(NAME[S.kind]) : L({ ar: 'خلصت التجربة', en: 'Experiment complete' });
          label = other ? L(NAME[other]) : L({ ar: 'كشكولي', en: 'Notebook' });
          fn = () => other ? body.querySelector('[data-kind="' + other + '"]').click() : window.LAB_NOTEBOOK.open();
        }
        const n = document.createElement('div');
        n.innerHTML = '<div class="sbhead"><span class="sbn">' + L(NAME[S.kind]) + ' ' + Math.min(5, count(S.kind)) + '/5</span><b class="sbtitle">' + title + '</b></div><div class="sbbtns"></div>';
        [[label, fn, 'btn main'], [L({ ar: 'اللوحة', en: 'Panel' }), () => head.click(), 'btn']].forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.className = a[2]; b.textContent = a[0]; b.onclick = a[1]; n.querySelector('.sbbtns').appendChild(b); });
        E.setStepBar(n);
      }
      function onLang() {
        head.textContent = L({ ar: 'لوحة التجربة', en: 'Experiment panel' });
        act('rec').textContent = L({ ar: 'سجّل', en: 'Record' });
        E.setMenu([{ label: { ar: 'النظري', en: 'Theory' }, fn: () => E.modal(L(D.title), '<p>' + L(D.goal) + '</p>' + L(D.theory).map(p => '<p>' + p + '</p>').join('')) }]);
        update();
      }
      E.nb = { rows: () => rows, set: next => { rows = next; save(); update(); } };
      panel.hidden = false; panel.classList.add('closed');
      onLang(); tell();
      return { onLang: onLang };
    }
  };
})();
