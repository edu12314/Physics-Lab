const CACHE = 'physics-lab-v37';
const FILES = ['./', 'index.html', 'style.css', 'mobile.css', 'main.js', 'keys.js', 'bar.js', 'lib/three.min.js', 'Data/list.js', 'Data/decor.js', 'Data/notebook.js', 'Data/extras.js',
  'Data/pendulum/pendulum.js', 'Data/pendulum/doctor-graph.jpg', 'Data/pendulum/doctor-table.jpg',
  'Data/capacitor/capacitor.js', 'Data/capacitor/real.js', 'Data/capacitor/doctor-notebook.jpg', 'Data/ohm/ohm.js', 'Data/ohm/doctor-notebook.jpg',
  'Data/viscosity/viscosity.js', 'Data/viscosity/doctor-paper.jpg', 'Data/kirchhoff/kirchhoff.js', 'Data/kirchhoff/guide.js', 'Data/exp5/exp5.js',
  'app.js', 'home.css', 'theme.css', 'bglight.svg', 'doors.js', 'Data/home.js', 'summary.html', 'summary-en.html', 'lib/html2canvas.min.js', 'lib/jspdf.umd.min.js', 'laws.html', 'laws-en.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('physics-lab-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (req.method !== 'GET' || (url.origin !== location.origin && !font)) return;
  const net = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.status === 200 || (font && res.type === 'opaque')) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {})); }
    return res;
  });
  const cached = () => caches.match(req, { ignoreSearch: true });
  e.respondWith(new Promise((resolve, reject) => {
    const timer = setTimeout(() => cached().then(r => { if (r) resolve(r); }), 4000);
    net.then(r => { clearTimeout(timer); resolve(r); },
      err => { clearTimeout(timer); cached().then(r => r ? resolve(r) : reject(err)); });
  }));
});
