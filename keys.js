/* الكمبيوتر: Q للماوس ، C للقيام ، ثبات ملء الشاشة ، والقعدة على الكرسي */
(function () {
  const E = window.LabEngine; if (!E) return;
  const $ = s => document.querySelector(s);

  /* قبل ما يقعد يروح لمكان الكرسي (عشان مايقعدش في الهوا) */
  const sit = E.sit;
  E.sit = () => { E.goTo('table'); sit(); };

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
