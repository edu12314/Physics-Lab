(function () {
  let def, E = null, picks = {}, flag = {}, set = 5, last = '', lastKind = 'kvl';
  const en = () => document.documentElement.lang === 'en', T = (a, b) => en() ? b : a, IDS = ['R1', 'R2', 'R3'], TOL = { R1: 0.996, R2: 1.002, R3: 1.002 }, NAMES = { kvl: 'KVL', kcl: 'KCL', par: 'توازي' };
  Object.defineProperty(window.LAB_DATA, 'kirchhoff', { configurable: true, enumerable: true, get: () => def, set: v => {
    const create = v.create;
    v.create = function (engine) {
      picks = {}; flag = {}; set = 5; last = ''; lastKind = 'kvl';
      const add = engine.addPickable;
      engine.addPickable = o => {
        const key = o.name.en, click = o.click;
        picks[key] = o;
        o.click = () => {
          if (key === 'Power switch') flag.on = !flag.on;
          if (key === 'Voltage up') set = Math.min(12, set + 1);
          if (key === 'Voltage down') set = Math.max(0, set - 1);
          if ((key === 'Red lead (+)' || key === 'Black lead (−)') && !flag.on) flag[key] = !flag[key];
          click();
        };
        return add.call(engine, o);
      };
      try { return create.call(this, engine); } finally {
        engine.addPickable = add; E = engine;
        if (picks['Power switch']) picks['Power switch'].mesh.scale.set(2.2, 2, 2);
      }
    };
    def = v;
  } });

  const q = s => document.querySelector('.kir ' + s);
  const press = n => { if (picks[n]) picks[n].click(); };
  const resName = k => 'Resistor ' + k + ' = 100Ω';
  const stored = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };

  function reading(kind, part) {
    const n = stored('lab_kir_R', { R1: 100, R2: 220, R3: 330 }), R = {}, src = set * 1.018;
    IDS.forEach(k => { R[k] = n[k] * TOL[k]; });
    if (part === 'Vt') return [src, 0];
    if (kind === 'par') return [src, src / R[part]];
    if (kind === 'kvl') { const i = src / (R.R1 + R.R2 + R.R3); return [i * R[part], i]; }
    const rp = R.R1 * R.R2 / (R.R1 + R.R2), i = src / (R.R3 + rp), v = i * (part === 'R3' ? R.R3 : rp);
    return [v, v / R[part]];
  }
  function record(kind, part) {
    q('[data-part="' + part + '"]').click();
    const r = reading(kind, part);
    q('[data-k="v"]').value = r[0].toFixed(2);
    q('[data-k="i"]').value = r[1] ? r[1].toFixed(3) : '';
    q('[data-a="rec"]').click();
  }
  function switchTo(kind) { q('[data-kind="' + kind + '"]').click(); }

  const name = k => k === 'par' ? T(NAMES.par, 'Parallel') : NAMES[k];
  function paint() {
    if (!E || !E.setStepBar || !location.hash.includes('kirchhoff') || !q('[data-kind]')) return;
    const sel = q('[data-kind].sel'), kind = sel ? sel.dataset.kind : 'kvl';
    if (kind !== lastKind) { flag = {}; lastKind = kind; }
    const rows = stored('lab_rows_kirchhoff', []);
    const has = (k, p) => rows.some(r => r.kind === k && r.part === p);
    const need = k => k === 'kvl' ? IDS.concat('Vt') : IDS;
    const missing = IDS.find(k => picks[resName(k)] && picks[resName(k)].mesh.position.y < 0.95);
    let title, text, label, act, extra = null;
    if (missing) {
      title = T('ركّب المقاومة ', 'Plug in resistor ') + missing; text = T('دوس الزرار، أو اختار قيم تانية من العلبة.', 'Tap the button, or choose other values from the box.');
      label = T('ركّب ', 'Plug ') + missing; act = () => { if (flag.on) press('Power switch'); press(resName(missing)); };
      extra = [T('اختار القيم', 'Values'), () => { if (flag.on) press('Power switch'); press('Resistor box'); }];
    } else if (!flag['Red lead (+)'] || !flag['Black lead (−)']) {
      const lead = !flag['Red lead (+)'] ? 'Red lead (+)' : 'Black lead (−)', nm = lead[0] === 'R' ? T('الأحمر', 'red') : T('الأسود', 'black');
      title = T('وصّل السلك ' + nm, 'Connect the ' + nm + ' lead'); text = T('من أطراف الباور للمقاومات.', 'From the supply terminals to the resistors.');
      label = T('وصّل ', 'Connect ') + nm; act = () => { if (flag.on) press('Power switch'); press(lead); };
    } else if (!flag.on) {
      title = T('شغّل الباور', 'Switch the power on'); text = T('الجهد ' + set + ' فولت.', 'Supply: ' + set + ' V.'); label = T('شغّل', 'Switch on'); act = () => press('Power switch');
    } else {
      const part = need(kind).find(p => !has(kind, p));
      if (part) {
        title = T('قيس ', 'Measure ') + (part === 'Vt' ? T('الكل (Vt)', 'total (Vt)') : part); text = T('اقرا الملتيميتر وسجّل. V/A بيقلب بين الجهد والتيار.', 'Read the multimeter and record. V/A switches voltage and current.');
        label = T('سجّل ', 'Record ') + part; act = () => record(kind, part);
        extra = ['V / A', () => press('Multimeter (V / A)')];
        if (q('[data-part="' + part + '"]') && !q('[data-part="' + part + '"]').classList.contains('sel')) q('[data-part="' + part + '"]').click();
      } else {
        const other = ['kvl', 'kcl', 'par'].find(k => need(k).some(p => !has(k, p)));
        title = other ? T('خلصت ', 'Done: ') + name(kind) : T('خلصت التجربة', 'Experiment complete');
        text = other ? T('انقل على التوصيلة اللي بعدها.', 'Move to the next connection.') : T('افتح كشكولك.', 'Open your notebook.');
        label = other ? name(other) : T('كشكولي', 'Notebook'); act = () => other ? switchTo(other) : window.LAB_NOTEBOOK.open();
      }
    }
    const key = [title, label, kind, en()].join('|');
    if (key === last) return;
    last = key;
    const n = document.createElement('div');
    n.innerHTML = '<div class="sbhead"><span class="sbn">' + name(kind) + '</span><b class="sbtitle">' + title + '</b></div><div class="sbtxt">' + text + '</div><div class="sbbtns" style="flex-wrap:wrap"></div>';
    const box = n.querySelector('.sbbtns');
    const add = (t, fn, main) => { const b = document.createElement('button'); b.type = 'button'; b.className = main ? 'btn main' : 'btn'; b.textContent = t; b.onclick = () => { fn(); last = ''; paint(); }; box.appendChild(b); };
    add(label, act, true);
    if (extra) add(extra[0], extra[1]);
    Object.keys(NAMES).filter(k => k !== kind && name(k) !== label).forEach(k => add(name(k), () => switchTo(k)));
    E.setStepBar(n);
  }
  setInterval(paint, 400);
})();
