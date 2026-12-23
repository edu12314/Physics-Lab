(function () {
  const NOM = { R1: 100, R2: 220 }, REAL = { R1: 98, R2: 218 };
  const res = (k, o) => k === 'Rs' ? o.R1 + o.R2 : k === 'Rp' ? o.R1 * o.R2 / (o.R1 + o.R2) : o[k];
  const KINDS = ['R1', 'R2', 'Rs', 'Rp'];
  const NAME = { R1: { ar: 'R₁ لوحدها', en: 'R₁ alone' }, R2: { ar: 'R₂ لوحدها', en: 'R₂ alone' }, Rs: { ar: 'توالي', en: 'Series' }, Rp: { ar: 'توازي', en: 'Parallel' } };
  const slopeR = pts => { const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
    const d = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0); return d ? 1000 * pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / d : 0; };
  let rows = [];
  const measured = k => { const p = rows.filter(r => r.kind === k).map(r => [r.I, r.V]); return p.length > 1 ? slopeR(p) : 0; };

  const graph = (k, xmax, xstep) => ({
    name: { ar: 'جراف ' + NAME[k].ar, en: 'Graph ' + NAME[k].en }, x: 'I (mA)', y: 'V (volt)', xmax: xmax, xstep: xstep, ymax: 11, ystep: 1,
    only: r => r.kind === k, point: r => [r.I, r.V],
    result: (f, lab) => {
      const en = lab.lang() === 'en', R = f.m * 1000;
      let t = (en ? 'Slope: R = ' : 'من الميل: R = ') + R.toFixed(1) + ' Ω';
      if (k === 'Rs' || k === 'Rp') {
        const o = { R1: measured('R1') || NOM.R1, R2: measured('R2') || NOM.R2 }, th = res(k, o);
        t += (en ? '  |  theory ' : '  |  النظرية ') + (k === 'Rs' ? 'R₁+R₂' : 'R₁R₂/(R₁+R₂)') + ' = ' + th.toFixed(1) + ' Ω  |  ' + (en ? 'error ' : 'الخطأ ') + (Math.abs(R - th) / th * 100).toFixed(1) + '%';
      }
      return t;
    }
  });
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
    graphs: [graph('R1', 120, 10), graph('R2', 50, 5), graph('Rs', 35, 5), graph('Rp', 165, 15)],
    key: r => r.kind + Math.round(r.V),
    truth: r => ({ got: r.I, want: 1000 * r.V / res(r.kind, REAL), abs: 1.1 }),
    what: { ar: 'التيار', en: 'current' },
    label: r => r.kind + ' @ ' + r.V.toFixed(1) + ' V',
    doctor: ['Data/ohm/doctor-notebook.jpg']
  };

  window.LAB_DATA.ohm = {
    title: { ar: 'قانون أوم', en: "Ohm's law" }, formula: 'V = I · R',
    board: { ar: 'توالي: R₁+R₂   ،   توازي: R₁R₂/(R₁+R₂)', en: 'Series: R₁+R₂   ,   Parallel: R₁R₂/(R₁+R₂)' },
    table: { x: 0.05, z: 1.3, yaw: 0, pitch: -0.72 }, zoom: 16,
    tut1: { ar: 'هتوصّل مقاومة (وبعدين مقاومتين توالي وتوازي) بالباور سبلاي، تغيّر الجهد 2، 4، 6، 8، 10 فولت، تقرا التيار من الشاشة وترسم V مع I.', en: 'Connect a resistor (then two in series and in parallel) to the power supply, set 2, 4, 6, 8, 10 V, read the current and plot V against I.' },
    goal: { ar: 'تحقيق قانون أوم وإيجاد المقاومة المكافئة للتوالي والتوازي.', en: "Verify Ohm's law and find the series and parallel equivalent resistance." },
    theory: { ar: ['التيار المار في موصل يتناسب طرديًا مع فرق الجهد بين طرفيه عند ثبوت درجة الحرارة: V = I·R.', 'رسم V مع I خط مستقيم يمر بنقطة الأصل وميله R. حوّل التيار من mA لأمبير.', 'توالي: R = R₁ + R₂. توازي: R = R₁R₂ / (R₁ + R₂).'],
      en: ['At constant temperature the current through a conductor is proportional to the voltage: V = I·R.', 'V against I is a straight line through the origin with slope R. Convert mA to A.', 'Series: R = R₁ + R₂. Parallel: R = R₁R₂ / (R₁ + R₂).'] },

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

      const boardTex = E.tex(700, 400, () => {});
      const drawBoard = () => {
        const c = boardTex.image.getContext('2d'), line = pts => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
        c.fillStyle = '#e9e4d4'; c.fillRect(0, 0, 700, 400);
        c.strokeStyle = '#8a5a32'; c.lineWidth = 14; c.strokeRect(7, 7, 686, 386);
        c.strokeStyle = '#b87333'; c.lineWidth = 9; c.lineJoin = 'round';
        if (S.kind === 'Rp') { line([[46, 200], [220, 200], [220, 148], [480, 148], [480, 200], [654, 200]]); line([[220, 200], [220, 252], [480, 252], [480, 200]]); }
        else line([[46, 200], [654, 200]]);
        const slots = S.kind === 'Rs' ? [[289, 200], [411, 200]] : S.kind === 'Rp' ? [[350, 148], [350, 252]] : [[350, 200]];
        c.setLineDash([12, 8]); c.lineWidth = 4; c.strokeStyle = '#1c2230';
        slots.forEach(p => { c.fillStyle = '#e9e4d4'; c.fillRect(p[0] - 59, p[1] - 33, 118, 66); c.strokeRect(p[0] - 59, p[1] - 33, 118, 66); });
        c.setLineDash([]); c.fillStyle = '#1c2230'; c.textAlign = 'center'; c.font = '700 34px sans-serif';
        c.fillText(L(NAME[S.kind]), 350, 66); c.fillText('−', 46, 168); c.fillText('+', 654, 168);
        boardTex.needsUpdate = true;
      };
      E.box(0.56, 0.05, 0.34, std(0x6e4526), -0.12, TOP + 0.025, 0.55);
      E.box(0.53, 0.004, 0.31, new T.MeshStandardMaterial({ map: boardTex, roughness: 0.7 }), -0.12, TOP + 0.052, 0.55);
      const brass = std(0xc9a44c, { metalness: 0.8, roughness: 0.35 });
      [-0.35, 0.11].forEach(x => E.cyl(0.011, 0.011, 0.028, brass, x, TOP + 0.066, 0.55));

      const scr = document.createElement('canvas'); scr.width = 512; scr.height = 160;
      const scrTex = new T.CanvasTexture(scr); scrTex.encoding = T.sRGBEncoding;
      E.box(0.24, 0.24, 0.26, std(0x33464f), 0.34, TOP + 0.12, 0.45);
      const face = E.tex(480, 480, c => {
        c.fillStyle = '#dfe1dc'; c.fillRect(0, 0, 480, 480);
        c.fillStyle = '#1c2230'; c.fillRect(22, 52, 436, 154);
        c.textAlign = 'center'; c.font = '700 28px sans-serif'; c.fillText('DC POWER SUPPLY', 240, 36);
        c.font = '700 30px sans-serif';
        [['V −', 90, 372], ['V +', 210, 372], ['ON', 370, 345], ['−', 280, 462], ['+', 370, 462]].forEach(t => c.fillText(t[0], t[1], t[2]));
      });
      E.box(0.236, 0.236, 0.002, new T.MeshStandardMaterial({ map: face }), 0.34, TOP + 0.12, 0.581);
      E.box(0.14, 0.02, 0.03, std(0x15171a), 0.34, TOP + 0.26, 0.45);
      E.box(0.21, 0.066, 0.004, new T.MeshBasicMaterial({ map: scrTex }), 0.34, TOP + 0.175, 0.584);

      const pick = (mesh, ar, en, click) => E.addPickable({ mesh: mesh, name: { ar: ar, en: en }, dist: 3, click: () => { const was = JSON.stringify([S.placed, S.red, S.black, S.on]); click(); update(); if (was !== JSON.stringify([S.placed, S.red, S.black, S.on])) tell(); } });
      const knob = (x, color) => { const k = E.cyl(0.022, 0.022, 0.028, std(color), x, TOP + 0.09, 0.59); k.rotation.x = Math.PI / 2; return k; };
      const rnd = a => (Math.random() * 2 - 1) * a;
      const step = d => { S.set = Math.max(0, Math.min(12, S.set + d)); S.off = rnd(0.06); };
      pick(knob(0.265, 0x555b60), 'قلّل الجهد (−1V)', 'Voltage −1 V', () => step(-1));
      pick(knob(0.325, 0xb8bcc0), 'زوّد الجهد (+1V)', 'Voltage +1 V', () => step(1));
      pick(E.box(0.04, 0.028, 0.02, std(0x1565c0), 0.405, TOP + 0.09, 0.59), 'مفتاح الباور', 'Power switch', () => { S.on = !S.on; });

      const block = (k, x) => {
        const tex = E.tex(180, 100, c => { c.fillStyle = '#23303a'; c.fillRect(0, 0, 180, 100); c.fillStyle = '#fff'; c.font = '700 30px sans-serif'; c.textAlign = 'center'; c.fillText(k + '  ' + NOM[k] + 'Ω', 90, 88); });
        const side = std(0x23303a), m = E.box(0.09, 0.035, 0.05, [side, side, new T.MeshStandardMaterial({ map: tex }), side, side, side], x, TOP + 0.02, 0.83);
        const part = (r, len, color, px) => { const p = E.cyl(r, r, len, std(color), px, 0.027, -0.008, m); p.rotation.z = Math.PI / 2; };
        part(0.0025, 0.086, 0xb8bcc0, 0); part(0.011, 0.046, 0xd8b98a, 0);
        (k === 'R1' ? [0x6b3a1e, 0x111111, 0x6b3a1e, 0xc9a44c] : [0xc0301b, 0xc0301b, 0x6b3a1e, 0xc9a44c]).forEach((col, i) => part(0.0115, 0.004, col, [-0.015, -0.007, 0.001, 0.015][i]));
        pick(m, 'المقاومة ' + k + ' = ' + NOM[k] + 'Ω', 'Resistor ' + k + ' = ' + NOM[k] + 'Ω', () => {
          if (S.on) return E.toast(L({ ar: 'اقفل الباور الأول.', en: 'Switch the power off first.' }), 'bad');
          if (need().indexOf(k) < 0) return E.toast(L({ ar: 'المقاومة دي مش في الدايرة اللي اخترتها.', en: 'That resistor is not in the chosen circuit.' }), 'bad');
          S.placed[k] = !S.placed[k];
        });
        return { m: m, home: x };
      };
      const blocks = { R1: block('R1', -0.1), R2: block('R2', 0.05) };

      const wires = {};
      const wire = k => {
        if (wires[k]) { E.root.remove(wires[k]); wires[k].geometry.dispose(); delete wires[k]; }
        if (!S[k]) return;
        const red = k === 'red';
        const pts = (red ? [[0.405, 0.035, 0.6], [0.36, 0.015, 0.68], [0.2, 0.1, 0.66], [0.11, 0.075, 0.55]]
          : [[0.36, 0.035, 0.6], [0.3, 0.015, 0.77], [-0.1, 0.03, 0.74], [-0.38, 0.05, 0.68], [-0.35, 0.075, 0.55]]).map(p => new T.Vector3(p[0], TOP + p[1], p[2]));
        wires[k] = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.005, 8), std(red ? 0xd32f2f : 0x1b1b1b));
        E.root.add(wires[k]);
      };
      const jack = (k, x, color, ar, en) => pick(E.cyl(0.016, 0.016, 0.03, std(color), x, TOP + 0.035, 0.595), ar, en, () => {
        if (S.on) return E.toast(L({ ar: 'اقفل الباور قبل التوصيل أو الفك.', en: 'Switch off before changing wires.' }), 'bad');
        S[k] = !S[k]; S.k = 1 + rnd(0.006); wire(k);
      });
      jack('black', 0.36, 0x222222, 'السلك الأسود (−)', 'Black lead (−)');
      jack('red', 0.405, 0xd32f2f, 'السلك الأحمر (+)', 'Red lead (+)');

      const body = document.querySelector('#panelBody'), head = document.querySelector('#panelHead');
      body.innerHTML = '<div class="ohm"><div dir="ltr">' + KINDS.map(k => '<button type="button" class="btn" data-kind="' + k + '"></button>').join('') + '</div><p data-k="hint"></p>' +
        '<div dir="ltr"><button type="button" class="btn" data-a="pw"></button><button type="button" class="btn" data-a="dn">V −</button><output data-k="set"></output><button type="button" class="btn" data-a="up">V +</button></div>' +
        '<div dir="ltr"><input data-k="v" type="number" step="0.01" placeholder="V" aria-label="V"><input data-k="i" type="number" step="0.1" placeholder="mA" aria-label="mA"><button type="button" class="btn main" data-a="rec"></button></div></div>';
      const q = k => body.querySelector('[data-k="' + k + '"]');
      const act = a => body.querySelector('[data-a="' + a + '"]');
      const panel = document.querySelector('#panel');
      const tell = () => { if (guided && panel.classList.contains('closed')) E.toast(L(hint())); };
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
        return { ar: 'اظبط 2، 4، 6، 8، 10 فولت، واقرا الجهد (أخضر) والتيار (برتقالي) وسجّلهم.', en: 'Set 2, 4, 6, 8, 10 V; read voltage (green) and current (orange) and record.' };
      }
      function drawScreen() {
        const c = scr.getContext('2d'); c.fillStyle = '#0b1210'; c.fillRect(0, 0, 512, 160);
        c.font = '700 70px monospace'; c.textAlign = 'center';
        c.fillStyle = '#4dff88'; c.fillText(S.on ? volts().toFixed(2) : '', 128, 95);
        c.fillStyle = '#ffb02e'; c.fillText(S.on ? (amps() * 1000).toFixed(1) : '', 384, 95);
        c.font = '28px sans-serif'; c.fillStyle = '#ccd'; c.fillText('V', 128, 142); c.fillText('mA', 384, 142);
        scrTex.needsUpdate = true;
      }
      let wait = 0;
      E.ticks.push(dt => { wait += dt; if (wait > 0.7 && S.on) { wait = 0; S.flick = 1 + rnd(0.004); drawScreen(); } });
      function update() {
        Object.keys(blocks).forEach(k => {
          const b = blocks[k];
          if (!S.placed[k]) return b.m.position.set(b.home, TOP + 0.02, 0.83);
          if (S.kind === 'Rs') b.m.position.set(k === 'R1' ? -0.166 : -0.074, TOP + 0.072, 0.55);
          else if (S.kind === 'Rp') b.m.position.set(-0.12, TOP + 0.072, k === 'R1' ? 0.51 : 0.59);
          else b.m.position.set(-0.12, TOP + 0.072, 0.55);
        });
        drawScreen(); drawBoard();
        q('hint').textContent = guided ? L(hint()) : '';
        q('set').textContent = S.set + ' V';
        act('pw').textContent = S.on ? L({ ar: 'اقفل', en: 'Off' }) : L({ ar: 'شغّل', en: 'On' });
        const n = k => rows.filter(r => r.kind === k).length;
        body.querySelectorAll('[data-kind]').forEach(b => { const k = b.dataset.kind; b.classList.toggle('sel', k === S.kind); b.innerHTML = (k === 'Rs' || k === 'Rp' ? L(NAME[k]) : k) + '<small>' + n(k) + '/5</small>'; });
        document.querySelector('#checkContent').innerHTML = '<ul class="clist">' + KINDS.map(k => '<li class="' + (n(k) >= 5 ? 'done' : '') + '">' + L(NAME[k]) + ' (' + n(k) + '/5)</li>').join('') + '</ul>';
        E.shadowDirty = true;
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
