(function () {
  let picks = {}, def, small = false, lastCard = '';
  Object.defineProperty(window.LAB_DATA, 'kirchhoff', { configurable: true, enumerable: true, get: () => def, set: v => {
    const create = v.create;
    v.create = function (E) {
      picks = {};
      const add = E.addPickable;
      E.addPickable = o => { picks[o.name.en] = o; return add.call(E, o); };
      try { return create.call(this, E); } finally {
        E.addPickable = add;
        if (picks['Power switch']) picks['Power switch'].mesh.scale.set(2.2, 2, 2);
      }
    };
    def = v;
  } });

  const style = document.createElement('style');
  style.textContent = '.kg{box-sizing:border-box;position:fixed;left:50%;transform:translateX(-50%);z-index:20;border:1.5px solid var(--ink);border-radius:10px;background:var(--paper3);color:var(--ink);font:inherit;font-size:.74rem;text-align:center}' +
    '.kg[hidden]{display:none}.kgc{top:calc(52px + env(safe-area-inset-top,0px));width:min(360px,56vw);padding:3px 8px;line-height:1.4}' +
    '.kgb{bottom:calc(4px + env(safe-area-inset-bottom,0px));width:min(340px,calc(100vw - 16px));padding:3px;display:grid;grid-template-columns:minmax(0,1fr);gap:3px}' +
    '.kgb div{display:flex;gap:3px;min-width:0}.kgb button,.kgb input{box-sizing:border-box;flex:1 1 0;width:0;min-width:0;height:28px;min-height:0;margin:0;padding:0 2px;border:1px solid var(--ink);border-radius:6px;background:var(--paper);color:var(--ink);font:inherit;white-space:nowrap;text-align:center}' +
    '.kgb button.sel{background:var(--ink);color:var(--paper)}.kgb [hidden],.kgb.min div:not(:first-child){display:none}' +
    [1, 2, 3, 4].map(n => '.kgb[data-step="' + n + '"] [data-s]:not([data-s~="' + n + '"])').join(',') + ',.kgb[data-step="2"] [data-a="choose"],.kgb[data-step="4"] [data-a="choose"]{display:none}';
  document.head.appendChild(style);

  const card = document.createElement('div'); card.className = 'kg kgc'; card.hidden = true;
  const bar = document.createElement('div'); bar.className = 'kg kgb'; bar.hidden = true; bar.dir = 'rtl';
  const btn = (a, t, s) => '<button type="button" data-a="' + a + '"' + (s ? ' data-s="' + s + '"' : '') + '>' + t + '</button>';
  bar.innerHTML = '<div>' + btn('k:kvl', 'KVL') + btn('k:kcl', 'KCL') + btn('k:par', 'توازي') + btn('min', '▾') + '</div>' +
    '<div>' + btn('res', 'ركّب مقاومة', '1') + btn('p:Red lead (+)', 'وصّل الأحمر', '2') + btn('p:Black lead (−)', 'وصّل الأسود', '2') + btn('p:Power switch', 'شغّل / اقفل', '3 4') + btn('p:Voltage down', 'V−', '3') + btn('p:Voltage up', 'V+', '3') + '</div>' +
    '<div dir="ltr" data-s="4">' + btn('m:R1', 'R1') + btn('m:R2', 'R2') + btn('m:R3', 'R3') + btn('m:Vt', 'Vt') + btn('p:Multimeter (V / A)', 'V/A') + '</div>' +
    '<div dir="ltr" data-s="4"><input data-k="v" inputmode="decimal" placeholder="V"><input data-k="i" inputmode="decimal" placeholder="I (A)">' + btn('rec', 'سجّل') + '</div>';
  document.body.append(card, bar);
  bar.addEventListener('keydown', e => e.stopPropagation());

  const inPanel = s => document.querySelector('.kir ' + s);
  const press = name => { const p = picks[name]; if (p) p.click(); };
  bar.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a, v = a.slice(2);
    if (a === 'min') { small = !small; bar.classList.toggle('min', small); b.textContent = small ? '▴' : '▾'; }
    if (a.startsWith('k:')) inPanel('[data-kind="' + v + '"]').click();
    if (a.startsWith('m:')) inPanel('[data-part="' + v + '"]').click();
    if (a.startsWith('p:')) press(v);
    if (a === 'res') {
      const next = ['R1', 'R2', 'R3'].map(k => 'Resistor ' + k + ' = 100Ω').find(n => picks[n] && picks[n].mesh.position.y < 0.95);
      if (next) press(next);
    }
    if (a === 'rec') {
      ['v', 'i'].forEach(k => { inPanel('[data-k="' + k + '"]').value = bar.querySelector('[data-k="' + k + '"]').value; });
      inPanel('[data-a="rec"]').click();
      if (!inPanel('[data-k="v"]').value) bar.querySelectorAll('input').forEach(i => { i.value = ''; });
    }
    paint();
  };

  function paint() {
    const hint = inPanel('[data-k="hint"]'), lab = document.getElementById('lab'), modal = document.getElementById('modal'), panel = document.getElementById('panel');
    const show = location.hash.includes('kirchhoff') && lab && !lab.hidden && modal.hidden && hint;
    bar.hidden = !(show && (matchMedia('(pointer:coarse)').matches || getComputedStyle(panel).display === 'none'));
    card.hidden = !(show && hint.textContent);
    if (!show) return;
    const h = hint.textContent, step = !h ? 0 : /box|العلبة/.test(h) ? 1 : /terminals|الطرف/.test(h) ? 2 : /switch on|اظبط/.test(h) ? 3 : 4;
    bar.dataset.step = step;
    const kind = (inPanel('[data-kind].sel') || { dataset: { kind: 'kvl' } }).dataset.kind;
    bar.querySelectorAll('[data-a^="k:"],[data-a^="m:"]').forEach(b => {
      const v = b.dataset.a.slice(2), real = b.dataset.a[0] === 'm' && inPanel('[data-part="' + v + '"]');
      b.classList.toggle('sel', real ? real.classList.contains('sel') : v === kind);
      if (v === 'Vt') b.hidden = kind !== 'kvl';
    });
    if (!step) return;
    let text = ['اختار «المقاومات» أو دوس «ركّب مقاومة» 3 مرات.', 'وصّل الأحمر والأسود.', 'دوس «شغّل».', ''][step - 1];
    if (step === 4) {
      let rows = []; try { rows = JSON.parse(localStorage.getItem('lab_rows_kirchhoff') || '[]'); } catch (e) {}
      const next = (kind === 'kvl' ? ['R1', 'R2', 'R3', 'Vt'] : ['R1', 'R2', 'R3']).find(p => !rows.some(r => r.kind === kind && r.part === p));
      text = next ? 'قيس ' + next + ' وسجّل.' : 'خلصت دي، اختار التوصيلة اللي بعدها.';
    }
    const out = step + '/4: ' + text;
    if (out !== lastCard) { card.textContent = lastCard = out; card.dir = 'rtl'; }
  }
  setInterval(paint, 400);
})();
