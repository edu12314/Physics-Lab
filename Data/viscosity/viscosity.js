window.LAB_DATA = window.LAB_DATA || {};
(function () {
  const css = document.createElement('style'), P = '#panel.expPanel:has(.visc)';
  css.textContent = P + ' .ctl{margin:4px 0}' + P + ' .row{margin-top:4px}' + P + ' .btn{padding:4px 10px}' + P + ' .sw{margin-top:4px;padding:4px}' +
    P + ' .swd{font-size:1.3rem;margin:0}' + P + ' .chk{margin:0}' +
    P + ':not(.closed){top:auto;bottom:64px;width:min(290px,calc(100vw - 20px));max-height:calc(100dvh - 130px)}' +
    '@media (pointer:coarse){' + P + ':not([hidden]){display:flex !important}' + P + ':not(.closed){bottom:8px;width:min(270px,42vw);max-height:calc(100dvh - 64px)}' +
    P + ' .btn{min-height:34px}}';
  document.head.appendChild(css);
})();
window.LAB_DATA.viscosity = {
  title: { ar: 'اللزوجة (قانون ستوكس)', en: "Viscosity (Stokes' law)" },
  formula: 'η = (2g / 9) (ρ₁ − ρ₂) · r² / w',
  board: { ar: 'r² (رأسي) مع w (أفقي)', en: 'r² (y axis) against w (x axis)' },
  table: { x: 0.15, z: 1.55, yaw: 0, pitch: -0.3 },
  zoom: 4,
  tut1: {
    ar: 'هتقيس قطر 3 كور بالمايكروميتر، وترمي كل كورة في أنبوبة الجلسرين، وتقيس زمن نزولها بين العلامتين (30 سم)، وبعدين ترسم r² مع w وتحسب اللزوجة η.',
    en: 'Measure 3 balls with the micrometer, drop each into the glycerin tube, time its fall between the two marks (30 cm), then plot r² against w and find the viscosity η.'
  },
  goal: {
    ar: 'إيجاد معامل لزوجة الجلسرين من السرعة الحدّية لكور بأقطار مختلفة.',
    en: 'Find the viscosity of glycerin from the terminal velocity of balls of different sizes.'
  },
  theory: {
    ar: [
      'لما كورة تقع في سائل بيأثر عليها وزنها لتحت، وقوة الطفو وقوة اللزوجة (قانون ستوكس F = 6πηrw) لفوق.',
      'لما القوى تتزن بتنزل الكورة بسرعة ثابتة اسمها السرعة الحدّية w.',
      'ومنها: η = (2g / 9) (ρ₁ − ρ₂) · r² / w ، حيث g = 980 cm/s² و ρ₁ = 7.8 g/cm³ للكورة و ρ₂ = 1.26 g/cm³ للجلسرين.',
      'العلاقة بين r² و w خط مستقيم ميله r² / w.',
      'لزوجة الجلسرين بتتغير مع الحرارة: كل ما الجو يبرد اللزوجة تزيد والكورة تاخد وقت أطول.'
    ],
    en: [
      "A falling ball feels its weight downwards, and buoyancy and viscous drag (Stokes' law F = 6πηrw) upwards.",
      'When the forces balance it falls at a constant terminal velocity w.',
      'So η = (2g / 9) (ρ₁ − ρ₂) · r² / w, with g = 980 cm/s², ρ₁ = 7.8 g/cm³ (ball) and ρ₂ = 1.26 g/cm³ (glycerin).',
      'r² against w is a straight line with slope r² / w.',
      'The viscosity of glycerin depends on temperature: the colder it is, the higher η and the longer the fall.'
    ]
  },
  precautions: {
    ar: [
      'اقسم القطر على 2 الأول وبعدين ربّع.',
      'حوّل من ملّي لسنتي (اقسم على 10) قبل ما تربّع.',
      'ارمي الكورة في نص الأنبوبة من غير ما تديها سرعة.',
      'شغّل الساعة عند العلامة العليا ووقّفها عند العلامة السفلى، وعينك في مستوى العلامة.'
    ],
    en: [
      'Halve the diameter first, then square.',
      'Convert mm to cm (divide by 10) before squaring.',
      'Release the ball in the middle of the tube without pushing it.',
      'Start the stopwatch at the upper mark and stop it at the lower mark, with your eye level with the mark.'
    ]
  },
  items: {
    micrometer: { needed: true, station: 'benchB', color: '#2f6690', name: { ar: 'مايكروميتر', en: 'Micrometer' }, where: { ar: 'على الدكة اللي تحت السبورة.', en: 'On the bench under the whiteboard.' } },
    balls:      { needed: true, station: 'benchL', color: '#cfd3d6', name: { ar: 'علبة الكور (3 كور)', en: 'Box of 3 balls' }, where: { ar: 'على دكة الشمال، في علبة.', en: 'On the left bench, in a box.' } },
    stopwatch:  { needed: true, station: 'benchL', color: '#c0392b', name: { ar: 'ساعة إيقاف', en: 'Stopwatch' }, where: { ar: 'على دكة الشمال.', en: 'On the left bench.' } },
    beaker:     { needed: false, color: '#9ccbe3', name: { ar: 'كأس زجاجي', en: 'Beaker' }, wrong: { ar: 'الكأس قصير، مش هيكفي لقياس السرعة الحدّية.', en: 'A beaker is too short for this.' } },
    caliper:    { needed: false, color: '#9aa7b2', name: { ar: 'ورنية', en: 'Vernier caliper' }, wrong: { ar: 'الكور صغيرة، محتاجين دقة المايكروميتر.', en: 'The balls are small; use the micrometer.' } }
  },
  steps: [
    { item: 'micrometer', title: { ar: 'حط المايكروميتر على الترابيزة', en: 'Put the micrometer on the bench' }, text: { ar: 'هتقيس بيه قطر كل كورة.', en: 'You will measure each ball with it.' }, tip: { ar: 'الدايرة الصفرا على شمال الأنبوبة.', en: 'The ring is left of the tube.' } },
    { item: 'balls', title: { ar: 'حط علبة الكور على الترابيزة', en: 'Put the box of balls on the bench' }, text: { ar: 'فيها 3 كور بأقطار مختلفة.', en: 'It holds 3 balls of different sizes.' }, tip: { ar: 'الدايرة قدامك على الشمال.', en: 'The ring is in front, to the left.' } },
    { item: 'stopwatch', title: { ar: 'حط ساعة الإيقاف على الترابيزة', en: 'Put the stopwatch on the bench' }, text: { ar: 'هتقيس بيها زمن النزول بين العلامتين.', en: 'You will time the fall between the marks.' }, tip: { ar: 'الدايرة على يمين الأنبوبة.', en: 'The ring is right of the tube.' } }
  ],
  experiment: { balls: [2.38, 3.17, 3.97], eta: 13.7, rho1: 7.8, rho2: 1.26, g: 980, dist: 30 },

  create(E) {
    const D = this, T = E.THREE, tr = E.tr, std = E.std, ex = D.experiment;
    const guided = E.mode === 'guided';
    const ar = () => E.lang() === 'ar';
    const L = (a, e) => ar() ? a : e;
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const speedOf = d => 2 * Math.pow(d / 20, 2) * ex.g * (ex.rho1 - ex.rho2) / (9 * ex.eta);
    const S = { step: 0, ball: 0, seen: [false, false, false], typed: ['', '', ''], y: null, time: 0, on: false, auto: guided, speed: 1, rows: [] };
    try { S.rows = JSON.parse(localStorage.getItem('lab_rows_viscosity') || '[]'); } catch (e) { S.rows = []; }
    const saveRows = () => { try { localStorage.setItem('lab_rows_viscosity', JSON.stringify(S.rows)); } catch (e) {} };

    const steel = std(0xc9ced2, { metalness: 1, roughness: 0.22 });
    const chrome = std(0xe2e6e9, { metalness: 1, roughness: 0.12 });
    const dark = std(0x2a2e31, { metalness: 0.7, roughness: 0.45 });
    const blue = std(0x2f6690, { roughness: 0.45 });
    const clear = (color, opacity) => new T.MeshStandardMaterial({ color: color, transparent: true, opacity: opacity, roughness: 0.05, side: T.DoubleSide, depthWrite: false });

    const X0 = 0.15, Z0 = 0.5, TOPY = 1.55, BOT = 0.945, M1 = 1.42, M2 = 1.12;
    E.box(0.2, 0.025, 0.16, dark, X0, 0.912, Z0);
    const tube = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, TOPY - 0.92, 28, 1, true), clear(0xdff2fb, 0.25));
    tube.position.set(X0, (TOPY + 0.92) / 2, Z0); E.root.add(tube);
    const liquid = new T.Mesh(new T.CylinderGeometry(0.032, 0.032, 0.57, 28), clear(0xe8b840, 0.42));
    liquid.position.set(X0, 0.925 + 0.285, Z0); E.root.add(liquid);
    E.box(0.13, 0.62, 0.006, std(0x34424f, { roughness: 0.9 }), X0, 1.23, Z0 - 0.065);
    for (let k = 0; k <= 30; k++) E.box(k % 5 ? 0.014 : 0.028, 0.0016, 0.002, std(0xf4f4f0), X0 - 0.05, M2 + k * (M1 - M2) / 30, Z0 - 0.061);
    [M1, M2].forEach(y => {
      const ring = new T.Mesh(new T.TorusGeometry(0.037, 0.0035, 8, 40), std(0xc0392b));
      ring.rotation.x = Math.PI / 2; ring.position.set(X0, y, Z0); E.root.add(ring);
    });
    E.cyl(0.005, 0.005, 0.66, chrome, X0 - 0.06, 1.25, Z0 - 0.04);
    E.cyl(0.003, 0.003, M1 - M2, std(0xf1d98a), X0 + 0.055, (M1 + M2) / 2, Z0);
    const ball = E.sphere(1, std(0x23272b, { metalness: 0.6, roughness: 0.35 }), X0, 1.5, Z0); ball.visible = false;

    function makeMicrometer() {
      const g = new T.Group();
      const u = new T.Mesh(new T.TorusGeometry(0.028, 0.007, 8, 24, Math.PI), blue); u.rotation.x = Math.PI / 2; u.position.set(-0.03, 0.01, 0); g.add(u);
      const barrel = E.cyl(0.008, 0.008, 0.06, chrome, 0.03, 0.01, 0, g); barrel.rotation.z = Math.PI / 2;
      const thimble = E.cyl(0.012, 0.012, 0.045, dark, 0.08, 0.01, 0, g); thimble.rotation.z = Math.PI / 2;
      return g;
    }
    function makeBalls() {
      const g = new T.Group();
      E.box(0.11, 0.012, 0.06, std(0x6a4a2e), 0, 0.006, 0, g);
      ex.balls.forEach((d, i) => E.sphere(d / 1000 * 2.4, steel, -0.033 + i * 0.033, 0.012 + d / 1000 * 2.4, 0, g));
      return g;
    }
    function makeStopwatch() {
      const g = new T.Group();
      E.cyl(0.03, 0.03, 0.014, chrome, 0, 0.007, 0, g, 32);
      E.cyl(0.024, 0.024, 0.002, std(0xf5f5f0), 0, 0.015, 0, g, 32);
      E.box(0.002, 0.001, 0.02, std(0xc0392b), 0, 0.017, -0.008, g);
      E.cyl(0.006, 0.006, 0.012, chrome, 0, 0.007, -0.034, g, 12);
      return g;
    }
    const spots = [V(-0.12, 0.902, 0.66), V(0.02, 0.902, 0.74), V(0.4, 0.902, 0.68)];
    const placed = [makeMicrometer(), makeBalls(), makeStopwatch()];
    placed.forEach((g, i) => { g.position.copy(spots[i]); g.visible = false; E.root.add(g); });

    const loose = {};
    function reg(id, group, pos, size) {
      group.position.copy(pos); E.root.add(group);
      if (guided && !D.items[id].needed) { group.visible = false; return; }
      const hit = new T.Mesh(new T.BoxGeometry(size, 0.1, size), new T.MeshBasicMaterial({ visible: false }));
      hit.position.y = 0.04; group.add(hit);
      const pk = E.addPickable({ mesh: hit, name: D.items[id].name, dist: guided ? 8 : 3.2, click() { onPick(id); } });
      loose[id] = { group: group, pk: pk };
    }
    reg('micrometer', makeMicrometer(), V(-0.2, 0.9, -3.13), 0.2);
    reg('balls', makeBalls(), V(-3.62, 0.9, 0.3), 0.14);
    reg('stopwatch', makeStopwatch(), V(-3.62, 0.9, -0.6), 0.1);
    const cup = new T.Group(), glass = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.1, 28, 1, true), clear(0xcfe6f2, 0.3));
    glass.position.y = 0.05; cup.add(glass); reg('beaker', cup, V(-3.6, 0.9, -1.4), 0.1);
    const cal = new T.Group(); E.box(0.17, 0.006, 0.016, steel, 0, 0.004, 0, cal); E.box(0.006, 0.006, 0.05, steel, -0.08, 0.004, 0.015, cal);
    reg('caliper', cal, V(0.9, 0.9, -3.13), 0.18);

    const beacons = {};
    if (guided) Object.keys(loose).forEach(id => {
      const ring = new T.Mesh(new T.TorusGeometry(0.11, 0.006, 8, 40), new T.MeshBasicMaterial({ color: 0x4cd964, transparent: true, opacity: 0.95, depthTest: false }));
      ring.renderOrder = 10; E.root.add(ring); beacons[id] = ring;
    });

    function onPick(id) {
      const meta = D.items[id];
      if (!meta.needed) { E.toast(tr(meta.wrong), 'bad'); return; }
      const o = loose[id]; o.group.visible = false; E.removePickable(o.pk);
      E.addInv({ id: id, name: meta.name, color: meta.color });
      if (D.steps[S.step] && D.steps[S.step].item === id) E.hold(id);
      E.toast(L('مسكت: ', 'Picked up: ') + tr(meta.name), 'good'); refreshCheck();
    }
    const hs = spots.map((p, i) => {
      const ring = new T.Mesh(new T.TorusGeometry(guided ? 0.05 : 0.03, 0.004, 8, 40), new T.MeshBasicMaterial({ color: 0xffc247, depthTest: false }));
      ring.renderOrder = 10; ring.visible = false; ring.position.copy(p); E.root.add(ring);
      const hit = new T.Mesh(new T.SphereGeometry(guided ? 0.08 : 0.06, 10, 8), new T.MeshBasicMaterial({ visible: false })); ring.add(hit);
      const pk = E.addPickable({ mesh: hit, name: null, dist: guided ? 8 : 3.4, drop: true, click: () => useStep(i) }); pk.on = false;
      return { ring: ring, pk: pk };
    });
    const updateHotspots = () => hs.forEach((h, i) => { h.ring.visible = h.pk.on = i === S.step; });

    function place(i) {
      placed[i].visible = true; E.shadowDirty = true;
      if (i === 2) { buildPanel(); E.showPanel(true); }
    }
    function useStep(i) {
      if (S.step !== i) return;
      const st = D.steps[i], meta = D.items[st.item];
      if (guided && E.inv.find(q => q.id === st.item)) E.hold(st.item);
      if (E.getHeld() !== st.item) { E.toast(L('محتاج «' + tr(meta.name) + '». ', 'You need the "' + tr(meta.name) + '". ') + tr(meta.where), 'bad'); return; }
      place(i); E.removeInv(st.item); E.sit();
      S.step++; E.saveStep(S.step); updateHotspots(); refreshCheck();
    }

    function refreshCheck() {
      const n = document.createElement('div'), st = D.steps[S.step];
      let h = '<h4>' + L('خطوات التركيب', 'Assembly steps') + '</h4><ol class="clist" style="list-style:none">' +
        D.steps.map((s, i) => '<li class="' + (i < S.step ? 'done' : i === S.step ? 'cur' : '') + '">' + tr(s.title) + '</li>').join('') + '</ol>';
      h += st ? '<div class="stepbox"><b>' + tr(st.title) + '</b>' + tr(st.text) + '<br><i>' + tr(D.items[st.item].where) + ' ' + tr(st.tip) + '</i></div>'
        : '<div class="stepbox">' + L('لكل كورة: اختارها، قيس قطرها، ارميها، احسب الزمن بين العلامتين، وسجّل.', 'For each ball: choose it, measure it, drop it, time it between the marks, record.') + '</div>';
      n.innerHTML = h; E.setCheck(n); refreshStepBar();
    }
    function refreshStepBar() {
      if (!guided || S.step >= D.steps.length) { E.setStepBar(null); return; }
      const st = D.steps[S.step], meta = D.items[st.item], found = !!E.inv.find(q => q.id === st.item), n = document.createElement('div');
      n.innerHTML = '<div class="sbhead"><span class="sbn">' + L('خطوة ', 'Step ') + (S.step + 1) + ' / ' + D.steps.length + '</span><b class="sbtitle">' + tr(st.title) + '</b></div>' +
        '<div class="sbtxt">' + tr(st.text) + (found ? '' : '<br><i>' + tr(meta.where) + '</i>') + '</div><div class="sbbtns"></div>';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn main';
      b.textContent = found ? L('ركّب القطعة', 'Install it') : L('خدني للقطعة', 'Take me to it');
      b.onclick = () => {
        if (found) { E.goTo('table'); useStep(S.step); return; }
        const p = loose[st.item].group.position;
        E.goTo(meta.station === 'benchB' ? { x: p.x, z: -2.0, yaw: 0, pitch: -0.55 } : { x: -2.3, z: p.z, yaw: Math.PI / 2, pitch: -0.55 });
      };
      n.querySelector('.sbbtns').appendChild(b); E.setStepBar(n);
    }

    function micrometer() {
      const d = ex.balls[S.ball], sleeve = Math.floor(d * 2 + 1e-9) / 2, th = Math.round((d - sleeve) * 100);
      const box = document.createElement('div'), cv = document.createElement('canvas');
      cv.width = 900; cv.height = 380; cv.style.cssText = 'width:100%;height:auto;aspect-ratio:900/380';
      const c = cv.getContext('2d'), x0 = 90, px = 80, mid = 190, edge = x0 + d * px;
      c.direction = 'ltr'; c.fillStyle = '#fff'; c.fillRect(0, 0, 900, 380);
      const line = (a, b, e, f, w, col) => { c.lineWidth = w; c.strokeStyle = col || '#1c2230'; c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); };
      c.fillStyle = '#dfe4e8'; c.fillRect(40, 120, edge - 40, 140);
      line(40, mid, edge, mid, 3);
      c.fillStyle = '#1c2230'; c.font = '700 28px sans-serif'; c.textAlign = 'center';
      for (let k = 0; k <= d * 2; k++) {
        const x = x0 + k / 2 * px;
        if (k % 2) line(x, mid, x, mid + 28, 3);
        else { line(x, mid, x, mid - 34, 3); c.fillText(String(k / 2), x, mid - 46); }
      }
      c.fillStyle = '#b9c2c9'; c.fillRect(edge, 50, 260, 280);
      line(edge, 50, edge, 330, 4);
      c.fillStyle = '#1c2230'; c.textAlign = 'left';
      for (let k = -6; k <= 6; k++) {
        const v = ((th + k) % 50 + 50) % 50, y = mid + k * 21;
        line(edge, y, edge + (v % 5 ? 30 : 55), y, 3);
        if (v % 5 === 0) c.fillText(String(v), edge + 68, y + 10);
      }
      line(edge - 6, mid, edge + 40, mid, 5, '#c0392b');
      box.appendChild(cv);
      const p = document.createElement('div');
      p.innerHTML = '<p>' + L('اقرا المايكروميتر: الملّي ونصف الملّي من التدريج الثابت، وبعدين رقم الأسطوانة قدام الخط الأحمر × 0.01 ملّي.', 'Read it: millimetres and half millimetres on the sleeve, then the thimble number at the red line × 0.01 mm.') + '</p>' +
        '<div class="row"><label>' + L('القطر d (ملّي)', 'Diameter d (mm)') + ' <input id="vd" type="number" step="0.01" min="0" dir="ltr" style="width:7em"></label>' +
        '<button type="button" class="btn main">' + L('تمام', 'OK') + '</button></div>';
      box.appendChild(p);
      const inp = p.querySelector('input'); inp.value = S.typed[S.ball];
      p.querySelector('button').onclick = () => {
        if (!(+inp.value > 0)) return E.toast(L('اكتب القطر الأول.', 'Type the diameter first.'), 'bad');
        S.typed[S.ball] = inp.value; S.seen[S.ball] = true; document.querySelector('#modal').hidden = true; updatePanel();
      };
      E.modal(L('المايكروميتر: الكورة ', 'Micrometer: ball ') + (S.ball + 1), box);
    }

    let el = {};
    function reset() { S.y = null; S.time = 0; S.on = false; ball.visible = false; updatePanel(); }
    function drop() {
      reset(); S.y = 1.53; ball.visible = true;
      ball.scale.setScalar(ex.balls[S.ball] / 1000 * 4); ball.position.y = S.y; updatePanel();
    }
    function record() {
      if (!S.seen[S.ball]) return E.toast(L('قيس قطر الكورة بالمايكروميتر الأول.', 'Measure the ball first.'), 'bad');
      if (S.on) return E.toast(L('وقّف الساعة الأول.', 'Stop the stopwatch first.'), 'bad');
      if (!(S.time > 0)) return E.toast(L('ارمي الكورة واحسب الزمن.', 'Drop the ball and time it.'), 'bad');
      S.rows = S.rows.filter(r => r.ball !== S.ball + 1);
      S.rows.push({ ball: S.ball + 1, d: +S.typed[S.ball], s: ex.dist, t: +S.time.toFixed(2) }); saveRows();
      E.toast(L('اتسجلت. افتح الكشكول تشوف الجدول والجراف.', 'Recorded. Open the notebook to see the table and graph.'), 'good'); updatePanel();
    }
    function buildPanel() {
      const n = document.createElement('div');
      n.className = 'visc';
      n.innerHTML = '<div class="ctl"><label><span>' + L('الكورة', 'Ball') + '</span><output id="vdo"></output></label><div class="lchips">' +
        ex.balls.map((d, i) => '<button type="button" class="lchip" data-b="' + i + '">' + (i + 1) + '</button>').join('') + '<button type="button" class="btn" id="vm">' + L('المايكروميتر', 'Micrometer') + '</button></div></div>' +
        '<div class="row"><button type="button" class="btn main" id="vr">' + L('ارمي الكورة', 'Drop the ball') + '</button>' +
        '<select id="vs" aria-label="speed"><option value="1">×1</option><option value="2">×2</option><option value="4">×4</option></select></div>' +
        '<div class="sw"><label class="chk"><input type="checkbox" id="va"><span>' + L('ساعة أوتوماتيك بين العلامتين', 'Auto stopwatch between the marks') + '</span></label>' +
        '<div class="swd" id="vc">0.00</div><div class="row" style="justify-content:center"><button type="button" class="btn main" id="v1">' + L('ابدأ', 'Start') + '</button>' +
        '<button type="button" class="btn" id="v2">' + L('وقّف', 'Stop') + '</button></div>' +
        '<div class="row" style="justify-content:center"><button type="button" class="btn main" id="vk">' + L('سجّل', 'Record') + '</button></div></div>';
      const q = s => n.querySelector(s);
      el = { vdo: q('#vdo'), vc: q('#vc'), v1: q('#v1'), v2: q('#v2'), chips: n.querySelectorAll('[data-b]') };
      el.chips.forEach(b => { b.onclick = () => { S.ball = +b.dataset.b; reset(); }; });
      q('#vm').onclick = micrometer; q('#vr').onclick = drop; q('#vk').onclick = record;
      q('#vs').value = S.speed; q('#vs').onchange = e => { S.speed = +e.target.value; };
      q('#va').checked = S.auto; q('#va').onchange = e => { S.auto = e.target.checked; reset(); };
      el.v1.onclick = () => { if (S.auto) return; S.time = 0; S.on = true; };
      el.v2.onclick = () => { if (!S.auto) S.on = false; };
      E.setPanel(n, L('لوحة التجربة', 'Experiment panel')); updatePanel();
    }
    function updatePanel() {
      if (!el.vc) return;
      el.vc.textContent = S.time.toFixed(2);
      el.vdo.textContent = S.seen[S.ball] ? 'd = ' + S.typed[S.ball] + ' mm' : L('لسه ما اتقاستش', 'not measured');
      el.v1.parentNode.hidden = S.auto;
      el.chips.forEach((b, i) => { b.classList.toggle('cur', i === S.ball); b.classList.toggle('done', S.rows.some(r => r.ball === i + 1)); });
    }

    E.ticks.push((dt, t, real) => {
      const step = real * S.speed;
      if (S.y !== null && S.y > BOT) {
        const before = S.y, v = speedOf(ex.balls[S.ball]) / 100;
        S.y = Math.max(BOT, S.y - v * step); ball.position.y = S.y; E.shadowDirty = true;
        if (S.auto) {
          if (before > M1 && S.y <= M1) { S.on = true; S.time = (M1 - S.y) / v; }
          else if (S.on && S.y <= M2) { S.on = false; S.time += (before - M2) / v; }
          else if (S.on) S.time += step;
        }
      }
      if (S.on && !S.auto) S.time += step;
      if (el.vc) el.vc.textContent = S.time.toFixed(2);
      E.keepAwake(S.on);
      Object.keys(beacons).forEach(id => {
        const ring = beacons[id], on = loose[id].group.visible; ring.visible = on; if (!on) return;
        ring.position.copy(loose[id].group.position); ring.position.y += 0.05; ring.quaternion.copy(E.camera.quaternion);
        ring.material.color.setHex(D.steps[S.step] && D.steps[S.step].item === id ? 0xffc247 : 0x4cd964);
      });
      hs.forEach(h => { if (h.ring.visible) { h.ring.quaternion.copy(E.camera.quaternion); h.ring.scale.setScalar(1 + 0.14 * Math.sin(t * 5)); } });
    });

    function showTheory() {
      E.modal(L('النظري', 'Theory'), '<h3>' + L('الهدف', 'Aim') + '</h3><p>' + tr(D.goal) + '</p>' + tr(D.theory).map(p => '<p>' + p + '</p>').join('') +
        '<div class="formula">' + D.formula + '</div><h3>' + L('احتياطات', 'Precautions') + '</h3><ul>' + tr(D.precautions).map(p => '<li>' + p + '</li>').join('') + '</ul>');
    }
    const menu = () => E.setMenu([{ label: { ar: 'النظري', en: 'Theory' }, fn: showTheory }]);
    E.nb = { rows: () => S.rows, set: next => { S.rows = next; saveRows(); updatePanel(); } };
    menu(); updateHotspots(); refreshCheck();

    const saved = Math.min(E.loadStep(), D.steps.length);
    for (let i = 0; i < saved; i++) {
      const o = loose[D.steps[i].item]; o.group.visible = false; E.removePickable(o.pk); place(i);
    }
    if (saved) { S.step = saved; updateHotspots(); refreshCheck(); }

    return { onLang() { menu(); refreshCheck(); if (S.step >= D.steps.length) buildPanel(); }, onHold() {} };
  }
};
