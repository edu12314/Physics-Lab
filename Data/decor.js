/* ديكور المعمل: كله هنا عشان تزود أو تشيل براحتك */
window.LAB_DECOR = function (E, T, std) {
  const R = E.root;
  const box = (w, h, d, m, x, y, z, p) => E.box(w, h, d, m, x, y, z, p || R, false, false);
  const cyl = (a, b, h, m, x, y, z, p) => E.cyl(a, b, h, m, x, y, z, p || R, 14);
  const white = std(0xf1f2ee), dark = std(0x23282b), steel = std(0xaab2b8, { metalness: 0.7, roughness: 0.35 });
  const wood = std(0x9a6b3f), red = std(0xc0392b), green = std(0x3f8a4f), pot = std(0xb5653b), blue = std(0x2c5f7c);
  const clear = c => std(c, { transparent: true, opacity: 0.55, roughness: 0.1 });
  const group = (x, y, z, ry) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; R.add(g); return g; };
  const sign = (w, h, x, y, z, ry, bg, lines) => {          /* لوحة مكتوب عليها */
    const tex = E.tex(384, Math.round(384 * h / w), (c, cw, ch) => {
      c.fillStyle = bg; c.fillRect(0, 0, cw, ch); c.strokeStyle = '#1c2230'; c.lineWidth = 10; c.strokeRect(0, 0, cw, ch);
      c.fillStyle = '#1c2230'; c.textAlign = 'center'; c.textBaseline = 'middle';
      lines.forEach((t, i) => { c.font = '700 ' + (i ? 36 : 44) + 'px Tahoma, sans-serif'; c.fillText(t, cw / 2, ch * (i + 1) / (lines.length + 1), cw - 30); });
    }, 1, 1);
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }));
    m.position.set(x, y, z); m.rotation.y = ry; R.add(m);
  };
  /* بوسترات */
  sign(0.9, 1.1, -2.55, 2.05, -3.45, 0, '#fff6d8', ['قانون أوم', 'V = I R', 'P = I V']);
  sign(0.9, 1.1, 2.4, 2.05, -3.45, 0, '#e3f1fb', ['البندول البسيط', 'T = 2π √(L/g)', 'g ≈ 9.8 m/s²']);
  sign(1.3, 0.9, -3.95, 2.5, -1.2, Math.PI / 2, '#eaf6e6', ['ثابت الزمن', 'τ = R C', 'V = V₀ e^(−t/τ)']);
  sign(1.3, 0.9, -3.95, 2.5, 1.2, Math.PI / 2, '#fdeae6', ['تعليمات الأمان', 'افصل المصدر قبل التوصيل', 'ممنوع الأكل في المعمل']);
  sign(2.2, 0.45, 0.2, 2.6, 3.45, Math.PI, '#ffffff', ['معمل الفيزياء']);

  /* زجاجيات وميكروسكوب على دكة السبورة */
  [[-2.6, 0x4fb0d0], [-2.35, 0x6fbf73], [2.1, 0xd9a43a], [2.35, 0xb9506a]].forEach(a => {
    cyl(0.035, 0.1, 0.18, clear(a[1]), a[0], 0.99, -3.15); cyl(0.028, 0.028, 0.08, clear(0xffffff), a[0], 1.12, -3.15);
  });
  const mic = group(-1.8, 0.9, -3.15);
  box(0.24, 0.04, 0.2, dark, 0, 0.02, 0, mic); box(0.05, 0.3, 0.05, white, 0, 0.18, -0.06, mic);
  cyl(0.03, 0.03, 0.2, dark, 0, 0.32, 0.01, mic).rotation.x = -0.5; box(0.16, 0.02, 0.12, steel, 0, 0.16, 0.02, mic);
  cyl(0.02, 0.02, 0.2, wood, 1.6, 1.0, -3.15); const globe = new T.Mesh(new T.SphereGeometry(0.14, 20, 14), blue); globe.position.set(1.6, 1.22, -3.15); R.add(globe);

  /* دكة كمبيوتر على الحيطة اللي ورا */
  box(2.4, 0.05, 0.6, dark, 0.6, 0.875, 3.15);
  [-0.55, 1.75].forEach(x => box(0.06, 0.85, 0.55, steel, x, 0.43, 3.15));
  [0.05, 1.15].forEach(x => {
    box(0.55, 0.34, 0.03, dark, x, 1.22, 3.28); box(0.5, 0.29, 0.01, new T.MeshBasicMaterial({ color: 0x2b6c8f }), x, 1.22, 3.26);
    box(0.05, 0.14, 0.05, steel, x, 0.97, 3.29); box(0.4, 0.02, 0.14, white, x, 0.91, 2.98);
  });
  E.colliders.push({ x0: -0.6, x1: 1.8, z0: 2.85, z1: 3.5 });

  /* مكتبة كتب */
  box(1.0, 1.7, 0.3, wood, 2.8, 0.85, 3.32);
  [0.35, 0.8, 1.25].forEach((y, r) => { for (let i = 0; i < 11; i++) box(0.06, 0.26 + ((i + r) % 3) * 0.03, 0.04, std([0xc0392b, 0x2c5f7c, 0x3f8a4f, 0xd9a43a][(i + r) % 4]), 2.4 + i * 0.08, y + 0.14, 3.15); });
  E.colliders.push({ x0: 2.3, x1: 3.3, z0: 3.1, z1: 3.5 });

  /* طفاية حريق وإسعافات */
  cyl(0.09, 0.09, 0.45, red, -1.7, 0.75, 3.38); cyl(0.03, 0.03, 0.1, dark, -1.7, 1.02, 3.38);
  box(0.4, 0.3, 0.1, white, -1.2, 1.65, 3.42); box(0.18, 0.05, 0.02, green, -1.2, 1.65, 3.36); box(0.05, 0.18, 0.02, green, -1.2, 1.65, 3.36);

  /* زرع وسلة */
  [[3.55, 3.05], [3.55, 1.0], [-3.55, 3.05]].forEach(p => {
    cyl(0.16, 0.12, 0.3, pot, p[0], 0.15, p[1]);
    for (let i = 0; i < 6; i++) { const l = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), green); l.scale.set(0.5, 1.8, 0.5); l.position.set(p[0] + Math.cos(i) * 0.08, 0.45, p[1] + Math.sin(i) * 0.08); l.rotation.set(Math.sin(i) * 0.5, 0, -Math.cos(i) * 0.5); R.add(l); }
    E.colliders.push({ x0: p[0] - 0.17, x1: p[0] + 0.17, z0: p[1] - 0.17, z1: p[1] + 0.17 });
  });
  cyl(0.14, 0.11, 0.35, steel, -1.35, 0.18, -2.6);

  /* ساعة حيطة شغالة بوقت الجهاز */
  const clock = group(3.0, 2.7, -3.45);
  cyl(0.24, 0.24, 0.03, dark, 0, 0, 0, clock).rotation.x = Math.PI / 2; cyl(0.21, 0.21, 0.032, white, 0, 0, 0.004, clock).rotation.x = Math.PI / 2;
  const hand = (len, w, m) => { const g = new T.Group(); g.position.z = 0.03; clock.add(g); box(w, len, 0.006, m, 0, len / 2, 0, g); return g; };
  const hh = hand(0.11, 0.018, dark), mm = hand(0.16, 0.012, dark), ss = hand(0.18, 0.006, red), a = Math.PI * 2;
  E.ticks.push(() => { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60; ss.rotation.z = -a * s / 60; mm.rotation.z = -a * m / 60; hh.rotation.z = -a * (d.getHours() % 12 + m / 60) / 12; });
};
