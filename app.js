(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const T = (ar, en) => document.documentElement.lang === 'en' ? en : ar;
  const home = () => !$('#home').hidden;
  const installed = () => window.matchMedia('(display-mode: standalone),(display-mode: fullscreen) and (max-width: 1px)').matches || navigator.standalone === true;
  const apple = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const EVERY = 10 * 60 * 1000;
  let ask = null, reg = null, seen = '', stamp = 0, pending = false, busy = false, done = false, last = 0;

  async function files() {
    if (!window.caches) return [];
    const out = [];
    for (const name of await caches.keys()) {
      if (!name.startsWith('physics-lab-')) continue;
      (await (await caches.open(name)).keys()).forEach(r => { if (new URL(r.url).origin === location.origin && out.indexOf(r.url) < 0) out.push(r.url); });
    }
    return out.sort();
  }
  async function signature() {
    const list = await files(); if (!list.length) return '';
    let newest = 0;
    const tags = await Promise.all(list.map(async u => {
      const res = await fetch(u, { method: 'HEAD', cache: 'no-store' });
      if (!res.ok) return u;
      const when = Date.parse(res.headers.get('last-modified') || '') || 0; if (when > newest) newest = when;
      return u + '|' + (res.headers.get('etag') || res.headers.get('last-modified') || res.headers.get('content-length') || '');
    }));
    stamp = newest;
    return tags.join('\n');
  }
  async function download() {
    if (reg) await reg.update();
    const list = await files();
    await Promise.all(list.map(u => fetch(u, { cache: 'reload' })));
  }
  function apply() { if (pending && home() && $('#appBox').hidden) location.reload(); }
  async function check() {
    if (busy || !navigator.onLine || document.hidden) return;
    busy = true; last = Date.now();
    try {
      const now = await signature();
      if (now && seen && now !== seen) { await download(); pending = true; }
      if (now) seen = now;
      paint(); apply();
    } catch (e) {}
    busy = false;
  }

  const hHow = $('#hMode'), card = document.createElement('div');
  card.className = 'appcard';
  card.innerHTML = '<span></span><button type="button" class="pill"></button>';
  hHow.after(card);
  const gear = document.createElement('button');
  gear.type = 'button'; gear.className = 'pill'; gear.id = 'appGear';
  const tools = document.createElement('div'); tools.className = 'apptools';
  $('.htop').appendChild(tools); tools.append(gear, $('#hLang'));
  const box = document.createElement('div');
  box.className = 'xov'; box.id = 'appBox'; box.hidden = true;
  box.innerHTML = '<div class="xbox"><div class="apphead"><h3></h3><button type="button" class="pill" data-a="x">×</button></div><div class="xbody"></div></div>';
  document.body.appendChild(box);
  const body = box.querySelector('.xbody');
  let note = '';

  function guide() {
    return apple ? T('على الآيفون والآيباد: افتح الموقع في Safari، دوس زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية».', 'On iPhone and iPad: open the site in Safari, tap Share, then "Add to Home Screen".')
      : T('افتح قايمة المتصفح (⋮) واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Open the browser menu (⋮) and choose "Install app" or "Add to Home screen".');
  }
  async function install() {
    if (!ask) { note = guide(); open(); return; }
    const e = ask; ask = null; e.prompt();
    try { await e.userChoice; } catch (er) {}
    paint();
  }
  async function update() {
    if (!navigator.onLine) { note = T('مفيش نت دلوقتي. اتصل وجرّب تاني.', 'You are offline. Connect and try again.'); draw(); return; }
    note = T('بيحمّل أحدث نسخة...', 'Downloading the latest version...'); done = true; draw();
    try { await download(); location.reload(); }
    catch (e) { done = false; note = T('التحميل ما كملش. جرّب تاني.', 'The download did not finish. Try again.'); draw(); }
  }
  function draw() {
    box.dir = T('rtl', 'ltr');
    box.querySelector('h3').textContent = T('إعدادات التطبيق', 'App settings');
    body.innerHTML = '';
    const add = (tag, cls, text, click) => { const n = document.createElement(tag); n.className = cls; n.textContent = text; if (click) { n.type = 'button'; n.onclick = click; } body.appendChild(n); return n; };
    add('button', 'xopt', T('حمّل أحدث نسخة', 'Get the latest version'), update).disabled = done;
    if (stamp) add('p', '', T('تاريخ النسخة: ', 'Version date: ') + new Date(stamp).toLocaleString(T('ar-EG', 'en-GB')));
    add('p', '', T('التطبيق بيدوّر على نسخة جديدة لوحده كل 10 دقايق وأول ما تفتحه.', 'The app looks for a new version by itself every 10 minutes and when you open it.'));
    if (!installed()) add('button', 'xopt', T('حمّل التطبيق على الجهاز', 'Install the app'), install);
    if (note) add('p', 'appnote', note);
  }
  function open() { draw(); box.hidden = false; }
  function paint() {
    card.hidden = installed();
    card.querySelector('span').textContent = T('نزّل المعمل كتطبيق على جهازك', 'Get the lab as an app on your device');
    card.querySelector('button').textContent = T('حمّل التطبيق', 'Install app');
    gear.textContent = T('⚙ الإعدادات', '⚙ Settings');
    if (!box.hidden) draw();
  }

  card.querySelector('button').onclick = install;
  gear.onclick = () => { note = ''; open(); };
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-a=x]')) { box.hidden = true; apply(); } });
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; paint(); });
  window.addEventListener('appinstalled', () => { ask = null; card.hidden = true; });
  window.addEventListener('hashchange', () => { box.hidden = true; setTimeout(apply, 0); });
  window.addEventListener('online', check);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 60000) check(); });
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  const css = document.createElement('style');
  css.textContent = '.appcard{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:14px;font-size:.9rem}.appcard[hidden]{display:none}' +
    '.apptools{display:flex;gap:8px}#appBox .xbox{height:auto;max-height:94dvh;width:min(460px,100%)}' +
    '.apphead{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 16px;border-bottom:1.5px solid var(--ink)}.appnote{font-weight:700}';
  document.head.appendChild(css);
  paint();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.ready.then(r => { reg = r; setTimeout(check, 3000); });
    setInterval(check, EVERY);
  }
})();
