(function () {
  const card = document.createElement('button');
  card.type = 'button'; card.hidden = true;
  card.style.cssText = 'position:fixed;top:calc(58px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:20;width:min(460px,calc(100vw - 24px));padding:8px 14px;border:1.5px solid var(--ink);border-radius:10px;background:var(--paper3);color:var(--ink);font:inherit;font-size:.86rem;line-height:1.6;text-align:center';
  document.body.appendChild(card);
  let small = false, last = '';
  card.onclick = () => { small = !small; last = ''; paint(); };
  function paint() {
    const hint = document.querySelector('.kir [data-k="hint"]'), lab = document.getElementById('lab'), modal = document.getElementById('modal');
    const show = location.hash.includes('kirchhoff') && lab && !lab.hidden && modal.hidden && hint && hint.textContent;
    card.hidden = !show;
    if (!show) return;
    const en = document.documentElement.lang === 'en', t = (a, e) => en ? e : a, h = hint.textContent;
    const step = /on the table|الترابيزة/.test(h) ? 1 : /terminals|الطرف/.test(h) ? 2 : /switch on|اظبط/.test(h) ? 3 : 4;
    let text = h;
    if (step === 4) {
      const sel = document.querySelector('.kir [data-kind].sel'), kind = sel ? sel.dataset.kind : 'kvl';
      let rows = []; try { rows = JSON.parse(localStorage.getItem('lab_rows_kirchhoff') || '[]'); } catch (e) {}
      const need = kind === 'kvl' ? ['R1', 'R2', 'R3', 'Vt'] : ['R1', 'R2', 'R3'];
      const next = need.find(p => !rows.some(r => r.kind === kind && r.part === p));
      if (next) text = t('دوس ' + next + ' من لوحة التجربة، اقرا الجهد من الملتيميتر، دوس عليه يقلب A واقرا التيار، اكتبهم ودوس سجّل.', 'Pick ' + next + ' in the experiment panel, read V, click the multimeter for A, type both and press Record.');
      else {
        const other = ['kvl', 'kcl', 'par'].find(k => rows.filter(r => r.kind === k).length < (k === 'kvl' ? 4 : 3));
        const names = { kvl: 'KVL', kcl: 'KCL', par: t('3 توازي', '3 parallel') };
        text = other ? t('خلصت التوصيلة دي. اختار ' + names[other] + ' من لوحة التجربة.', 'This circuit is done. Choose ' + names[other] + ' in the panel.') : t('خلصت كل القراءات. افتح كشكولك ودوس «خلصت، صحّحلي».', 'All readings done. Open your notebook and press Done.');
      }
    }
    const out = small ? t('الخطوات ▾', 'Steps ▾') : t('خطوة ' + step + ' من 4: ', 'Step ' + step + ' of 4: ') + text;
    if (out !== last) { card.textContent = last = out; card.dir = en ? 'ltr' : 'rtl'; }
  }
  setInterval(paint, 400);
})();
