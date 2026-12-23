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
      const S = { kind: 'R1', placed: {}, red: false, black: false, on: false, set: 0, v: '', i: '' };
      try { rows = JSON.parse(localStorage.getItem('lab_rows_ohm') || '[]'); } catch (e) { rows = []; }
      const save = () => { try { localStorage.setItem('lab_rows_ohm', JSON.stringify(rows)); } catch (e) {} };
      const need = () => S.kind === 'R1' || S.kind === 'R2' ? [S.kind] : ['R1', 'R2'];
      const built = () => need().every(k => S.placed[k]);
      const volts = () => S.on ? S.set * 1.01 : 0;
      const amps = () => S.on && built() && S.red && S.black ? volts() / res(S.kind, REAL) : 0;

      const boardTex = E.tex(700, 400, (c, w, h) => {
        c.fillStyle = '#f4f4ef'; c.fillRect(0, 0, w, h);
        c.strokeStyle = c.fillStyle = '#222'; c.lineWidth = 3; c.font = '700 24px sans-serif'; c.textAlign = 'center';
        for (let n = 0; n < 28; n++) {
          const x = (n % 7) * 100 + 50, y = Math.floor(n / 7) * 100 + 50;
          c.strokeRect(x - 34, y - 34, 68, 68); c.fillText(n + 1, x, y + 8);
          [[-34, -34], [34, -34], [-34, 34], [34, 34]].forEach(p => { c.beginPath(); c.arc(x + p[0], y + p[1], 6, 0, 7); c.fill(); });
        }
      });
      E.box(0.56, 0.05, 0.34, std(0x1a1c1e), -0.12, TOP + 0.025, 0.55);
      E.box(0.53, 0.004, 0.31, new T.MeshStandardMaterial({ map: boardTex, roughness: 0.7 }), -0.12, TOP + 0.052, 0.55);

      const scr = document.createElement('canvas'); scr.width = 512; scr.height = 160;
      const scrTex = new T.CanvasTexture(scr); scrTex.encoding = T.sRGBEncoding;
      E.box(0.24, 0.24, 0.26, std(0xd9d8cc), 0.34, TOP + 0.12, 0.45);
      E.box(0.14, 0.02, 0.03, std(0x15171a), 0.34, TOP + 0.26, 0.45);
      E.box(0.21, 0.066, 0.004, new T.MeshBasicMaterial({ map: scrTex }), 0.34, TOP + 0.175, 0.582);

      const pick = (mesh, ar, en, click) => E.addPickable({ mesh: mesh, name: { ar: ar, en: en }, dist: 3, click: () => { click(); update(); } });
      const knob = (x, color) => { const k = E.cyl(0.022, 0.022, 0.028, std(color), x, TOP + 0.09, 0.59); k.rotation.x = Math.PI / 2; return k; };
      const step = d => { S.set = Math.max(0, Math.min(12, S.set + d)); };
      pick(knob(0.265, 0x555b60), 'قلّل الجهد (−1V)', 'Voltage −1 V', () => step(-1));
      pick(knob(0.325, 0xb8bcc0), 'زوّد الجهد (+1V)', 'Voltage +1 V', () => step(1));
      pick(E.box(0.04, 0.028, 0.02, std(0x1565c0), 0.405, TOP + 0.09, 0.59), 'مفتاح الباور', 'Power switch', () => { S.on = !S.on; });

      const block = (k, x) => {
        const tex = E.tex(128, 64, c => { c.fillStyle = '#e8e2c8'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#111'; c.font = '700 26px sans-serif'; c.textAlign = 'center'; c.fillText(k, 64, 27); c.fillText(NOM[k] + ' Ω', 64, 55); });
        const m = E.box(0.09, 0.035, 0.05, new T.MeshStandardMaterial({ map: tex }), x, TOP + 0.02, 0.83);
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
        const red = k === 'red', x0 = red ? 0.4 : 0.36, x1 = red ? -0.2 : -0.04;
        const pts = [[x0, TOP + 0.04, 0.6], [x0 - 0.04, TOP + 0.015, 0.78], [(x0 + x1) / 2, TOP + 0.1, red ? 0.74 : 0.7], [x1, TOP + 0.075, 0.55]].map(p => new T.Vector3(p[0], p[1], p[2]));
        wires[k] = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.005, 8), std(red ? 0xd32f2f : 0x1b1b1b));
        E.root.add(wires[k]);
      };
      const jack = (k, x, color, ar, en) => pick(E.cyl(0.016, 0.016, 0.03, std(color), x, TOP + 0.035, 0.595), ar, en, () => {
        if (S.on) return E.toast(L({ ar: 'اقفل الباور قبل التوصيل أو الفك.', en: 'Switch off before changing wires.' }), 'bad');
        S[k] = !S[k]; wire(k);
      });
      jack('black', 0.36, 0x222222, 'السلك الأسود (−)', 'Black lead (−)');
      jack('red', 0.405, 0xd32f2f, 'السلك الأحمر (+)', 'Red lead (+)');

      const body = document.querySelector('#panelBody'), head = document.querySelector('#panelHead');
      body.innerHTML = '<select data-k="kind" class="nbrun"></select><p data-k="hint"></p>' +
        '<p dir="ltr"><button class="btn" data-a="pw">⏻</button> <button class="btn" data-a="dn">V −</button> <button class="btn" data-a="up">V +</button></p>' +
        '<p><label>V <input data-k="v" type="number" step="0.01" style="width:5.5em"></label> <label>I (mA) <input data-k="i" type="number" step="1" style="width:5.5em"></label></p>' +
        '<button class="btn main" data-a="rec"></button><p data-k="count"></p>';
      const q = k => body.querySelector('[data-k="' + k + '"]');
      q('kind').onchange = e => { S.kind = e.target.value; S.placed = {}; S.on = false; S.set = 0; S.red = S.black = false; wire('red'); wire('black'); update(); };
      body.onclick = e => {
        const a = e.target.dataset.a; if (!a) return;
        if (a === 'pw') S.on = !S.on;
        if (a === 'up') step(1);
        if (a === 'dn') step(-1);
        if (a === 'rec') {
          const V = parseFloat(q('v').value), I = parseFloat(q('i').value);
          if (!amps()) return E.toast(L({ ar: 'كمّل الدايرة وشغّل الباور وارفع الجهد الأول.', en: 'Complete the circuit, switch on and raise the voltage first.' }), 'bad');
          if (!(V > 0 && I > 0)) return E.toast(L({ ar: 'اكتب V و I من الشاشة.', en: 'Type V and I from the display.' }), 'bad');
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
        return { ar: 'اظبط 2، 4، 6، 8، 10 فولت، واقرا التيار (أحمر) والجهد (أخضر) وسجّلهم.', en: 'Set 2, 4, 6, 8, 10 V; read current (red) and voltage (green) and record.' };
      }
      function update() {
        Object.keys(blocks).forEach(k => {
          const b = blocks[k];
          if (!S.placed[k]) return b.m.position.set(b.home, TOP + 0.02, 0.83);
          if (S.kind === 'Rs') b.m.position.set(k === 'R1' ? -0.166 : -0.074, TOP + 0.072, 0.55);
          else if (S.kind === 'Rp') b.m.position.set(-0.12, TOP + 0.072, k === 'R1' ? 0.51 : 0.59);
          else b.m.position.set(-0.12, TOP + 0.072, 0.55);
        });
        const c = scr.getContext('2d'); c.fillStyle = '#0b1210'; c.fillRect(0, 0, 512, 160);
        c.font = '700 76px monospace'; c.textAlign = 'center';
        c.fillStyle = '#ff4b3e'; c.fillText(S.on ? amps().toFixed(3) : '', 128, 100);
        c.fillStyle = '#4dff88'; c.fillText(S.on ? volts().toFixed(2).padStart(5, '0') : '', 384, 100);
        c.font = '28px sans-serif'; c.fillStyle = '#ccd'; c.fillText('A', 128, 145); c.fillText('V', 384, 145);
        scrTex.needsUpdate = true;
        q('hint').textContent = guided ? L(hint()) : '';
        const n = k => rows.filter(r => r.kind === k).length;
        q('count').textContent = KINDS.map(k => k + ': ' + n(k) + '/5').join('  ·  ');
        document.querySelector('#checkContent').innerHTML = KINDS.map(k => '<p>' + (n(k) >= 5 ? '✅ ' : '⬜ ') + L(NAME[k]) + ' (' + n(k) + '/5)</p>').join('');
        E.shadowDirty = true;
      }
      function onLang() {
        head.textContent = L({ ar: 'لوحة التجربة', en: 'Experiment panel' });
        q('kind').innerHTML = KINDS.map(k => '<option value="' + k + '">' + L(NAME[k]) + '</option>').join(''); q('kind').value = S.kind;
        body.querySelector('[data-a="rec"]').textContent = L({ ar: 'سجّل في الجدول', en: 'Record' });
        E.setMenu([{ label: { ar: 'النظري', en: 'Theory' }, fn: () => E.modal(L(D.title), '<p>' + L(D.goal) + '</p>' + L(D.theory).map(p => '<p>' + p + '</p>').join('')) }]);
        update();
      }
      E.nb = { rows: () => rows, set: next => { rows = next; save(); update(); } };
      document.querySelector('#panel').hidden = false;
      onLang();
      return { onLang: onLang };
    }
  };
})();
