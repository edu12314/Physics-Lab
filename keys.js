/* الكمبيوتر: Q للماوس ، C للقيام ، ثبات ملء الشاشة + القعدة القريبة وقت التركيب */
(function () {
  const E = window.LabEngine; if (!E) return;
  const $ = s => document.querySelector(s);
  const isCap = () => E.D && window.LAB_DATA && E.D === window.LAB_DATA.capacitor;

  /* مكان القعدة لكل خطوة في المكثف: [x, z, pitch] قريب من مكان التركيب */
  const CAP = [[0.53, 0.82, -0.82], [0.53, 0.87, -0.82], [0.53, 0.85, -0.82],
               [0.27, 0.96, -0.78], [0.70, 0.98, -0.78], [0.55, 1.10, -0.72]];

  const sit = E.sit;
  E.sit = () => {
    const v = isCap() && CAP[E.loadStep()];            /* الخطوة اللي بتتركب دلوقتي */
    E.goTo(v ? { x: v[0], z: v[1], yaw: 0, pitch: v[2] } : 'table');
    sit();
  };

  /* المكثف: التركيب يستنى لحد ما يقعد، وبعدين يظهر بالراحة */
  const tween = E.tween;
  E.tween = (dur, fn, done) => {
    if (!isCap()) return tween(dur, fn, done);
    let wait = $('#lab').classList.contains('focus') ? 1.1 : 2.8;
    E.ticks.push(dt => {
      wait -= dt;
      if (wait > 0) return;
      tween(dur * 3, fn, done);
      return true;
    });
  };

  window.addEventListener('keydown', e => {
    if ($('#lab').hidden || e.repeat || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.code === 'KeyC') E.stand();
    if (e.code === 'KeyQ') {
      if (document.pointerLockElement) document.exitPointerLock();
      else if ($('#modal').hidden) $('#gl').requestPointerLock();
    }
  });

  /* Chrome و Edge: الخروج من ملء الشاشة محتاج ضغطة مطوّلة على Esc */
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement && navigator.keyboard && navigator.keyboard.lock)
      navigator.keyboard.lock(['Escape']).catch(() => {});
  });

  /* تصحيح التلميح اللي على الشاشة */
  const hint = $('#ctrlHint');
  const fix = () => {
    const t = hint.textContent, n = t
      .replace('Esc لإظهار المؤشر', 'Q للماوس • C للقيام من الكرسي')
      .replace('Esc to release', 'Q for the mouse • C to stand up');
    if (n !== t) hint.textContent = n;
  };
  new MutationObserver(fix).observe(hint, { childList: true });
  fix();
})();
