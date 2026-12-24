/* ============================================================
   The room of doors: a second way into the labs.
   A real corridor in three.js - floor, ceiling, two walls with
   openings, an end wall - built with the same engine the lab
   uses, and a hard frame cap so it never costs more than it
   needs to.
   ============================================================ */
(function () {
  const T = window.THREE;
  const btn = document.getElementById('hDoors');
  const wrap = document.getElementById('doors');
  const cv = document.getElementById('doorsCv');
  const xBtn = document.getElementById('doorsX');
  if (!btn || !wrap || !cv || !T) return;

  const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const SMALL = window.matchMedia ? window.matchMedia('(max-width: 820px)') : null;

  let renderer = null, scene = null, camera = null, raf = 0, built = false, flat = false;
  let running = false, lastFrame = 0, lastTime = 0;
  let doors = [], hitList = [], hovered = null, leaving = null;
  const view = { yaw: 0, pitch: 0, yawT: 0, pitchT: 0 };
  const raycaster = new T.Raycaster();
  const pointer = new T.Vector2(-2, -2);
  const clock = { t: 0 };

  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ar');
  const motion = () => !(RM && RM.matches);
  const sections = () => (window.LAB_SECTIONS || []).filter(s => s && s.ready);

  /* ---------------- textures ---------------- */
  function nameOf(sec) {
    const ar = lang() === 'ar';
    return (sec.title && (ar ? sec.title.ar : sec.title.en)) || sec.id;
  }

  // the plaque on the door: number, then the lab in as few words as it takes
  function labelTexture(sec, i) {
    const w = 512, h = 190;                       // same 2.7:1 as the plaque itself
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#fffdf6';
    x.fillRect(0, 0, w, h);
    x.strokeStyle = '#1c2230';
    x.lineWidth = 9;
    x.strokeRect(4.5, 4.5, w - 9, h - 9);
    x.fillStyle = '#c0301b';
    x.fillRect(18, 18, 68, 68);
    x.fillStyle = '#ffffff';
    x.font = '700 40px ui-monospace, Menlo, Consolas, monospace';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(String(i + 1).padStart(2, '0'), 52, 54);

    const ar = lang() === 'ar';
    const textX = ar ? w - 24 : 100;
    const maxW = w - 100 - 24;                    // clear of the badge and the border
    const font = s2 => '700 ' + s2 + 'px ' + (ar
      ? '"IBM Plex Sans Arabic", Tahoma, "Segoe UI", sans-serif'
      : 'ui-monospace, Menlo, Consolas, monospace');
    const words = nameOf(sec).split(' ').filter(Boolean);
    const lines = [];
    let line = '';
    x.font = font(ar ? 42 : 38);
    words.forEach(word => {
      const test = line ? line + ' ' + word : word;
      if (line && x.measureText(test).width > maxW) { lines.push(line); line = word; }
      else line = test;
    });
    if (line) lines.push(line);

    // step the size down until the name fits, so nothing is ever clipped
    let size = ar ? 42 : 38;
    const fits = s2 => {
      x.font = font(s2);
      return lines.slice(0, 2).every(l => x.measureText(l).width <= maxW);
    };
    while (size > 20 && !fits(size)) size -= 2;
    x.font = font(size);
    x.direction = ar ? 'rtl' : 'ltr';
    x.textAlign = ar ? 'right' : 'left';
    x.fillStyle = '#12171f';
    const n = Math.min(2, lines.length);
    const lh = size * 1.25;
    const startY = h / 2 - ((n - 1) * lh) / 2;
    lines.slice(0, n).forEach((l, k) => x.fillText(l, textX, startY + k * lh));

    const tex = new T.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  }

  // the little sign hanging over the corridor: the number, nothing else
  function numTexture(i, sec) {
    const w = 320, h = 150;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    const ar = lang() === 'ar';
    x.fillStyle = '#12171f';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#c0301b';
    x.fillRect(0, 0, 14, h);
    x.fillStyle = '#f7f2e4';
    x.font = '700 58px ui-monospace, Menlo, Consolas, monospace';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(String(i + 1).padStart(2, '0'), w / 2 + 7, 52);
    if (sec) {
      const nm = nameOf(sec);
      x.fillStyle = '#cfc7b4';
      x.direction = ar ? 'rtl' : 'ltr';
      let size = ar ? 26 : 24;
      const font = s2 => '600 ' + s2 + 'px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      x.font = font(size);
      while (size > 15 && x.measureText(nm).width > w - 40) { size -= 1; x.font = font(size); }
      x.fillText(nm, w / 2 + 7, 112);
    }
    return new T.CanvasTexture(c);
  }

  // soft falloff, for light on the floor and a wash on the end wall
  function glowTexture(inner, outer) {
    const s = 256;
    const c = document.createElement('canvas');
    c.width = s; c.height = s;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.5, 'rgba(255,240,205,0.35)');
    g.addColorStop(1, outer || 'rgba(255,240,205,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, s, s);
    const tex = new T.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  }

  // a recessed ceiling fitting: dark rim, warm face
  function fittingTexture() {
    const w = 256, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#cdd3dd';
    x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#fffdf3');
    g.addColorStop(0.5, '#fff8e4');
    g.addColorStop(1, '#fffdf3');
    x.fillStyle = g;
    x.fillRect(12, 14, w - 24, h - 28);
    x.strokeStyle = '#9aa3b4';
    x.lineWidth = 6;
    x.strokeRect(12, 14, w - 24, h - 28);
    return new T.CanvasTexture(c);
  }

  // what is written on the end wall
  function endTexture() {
    const w = 1024, h = 256;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    const ar = lang() === 'ar';
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#12171f';
    x.direction = ar ? 'rtl' : 'ltr';
    x.textAlign = 'center';
    x.font = '700 62px "IBM Plex Sans Arabic", Tahoma, sans-serif';
    x.fillText(ar ? 'معمل الفيزياء' : 'Physics lab', w / 2, 108);
    x.font = '500 34px "IBM Plex Sans Arabic", Tahoma, sans-serif';
    x.fillStyle = '#55606f';
    x.fillText(ar ? 'الدور الأرضي · ٦ محطات' : 'Ground floor · 6 stations', w / 2, 178);
    const tex = new T.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  }

  // the runner's weave: warp and weft, drawn, not downloaded
  function weaveTexture() {
    const n = 128;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    x.fillStyle = '#b4bdcb';
    x.fillRect(0, 0, n, n);
    x.strokeStyle = 'rgba(255,255,255,0.16)'; x.lineWidth = 1;
    for (let i = 0; i < n; i += 4) { x.beginPath(); x.moveTo(0, i); x.lineTo(n, i); x.stroke(); }
    x.strokeStyle = 'rgba(28,34,48,0.05)'; x.lineWidth = 1;
    for (let i = 0; i < n; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, n); x.stroke(); }
    const tex = new T.CanvasTexture(c);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(3, 26);
    tex.anisotropy = 2;
    return tex;
  }

  // a pinned sheet: lines of writing, enough to read as paper from a metre away
  function sheetTexture() {
    const w = 128, h = 176;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#fcf9ef';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#cfc8b4';
    for (let i = 30; i < h - 12; i += 12) x.fillRect(14, i, w - 28 - ((i * 7) % 34), 3);
    x.fillStyle = '#c0301b';
    x.fillRect(12, 8, w - 24, 6);
    return new T.CanvasTexture(c);
  }

  // scuffs and a worn patch: soft blotches, reused everywhere
  function scuffTexture() {
    const n = 128;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    for (let i = 0; i < 40; i++) {
      const cx = n * (0.1 + Math.random() * 0.8), cy = n * (0.1 + Math.random() * 0.8);
      const r = 5 + Math.random() * 16;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, 'rgba(72,66,58,' + (0.02 + Math.random() * 0.035).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(72,66,58,0)');
      x.fillStyle = g;
      x.beginPath(); x.arc(cx, cy, r, 0, 6.3); x.fill();
    }
    return new T.CanvasTexture(c);
  }

  // the directory on the end wall: the six labs, numbered
  function dirTexture() {
    const w = 640, h = 400;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    const ar = lang() === 'ar';
    x.fillStyle = '#f7f4ea';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#12171f';
    x.fillRect(0, 0, w, 58);
    x.fillStyle = '#f7f2e4';
    x.font = '700 30px "IBM Plex Sans Arabic", Tahoma, sans-serif';
    x.direction = ar ? 'rtl' : 'ltr';
    x.textAlign = ar ? 'right' : 'left';
    x.fillText(ar ? 'دليل المعامل' : 'Lab directory', ar ? w - 24 : 24, 40);
    const list = sections();
    list.slice(0, 6).forEach((sec, i) => {
      const y = 104 + i * 49;
      x.fillStyle = '#c0301b';
      x.fillRect(ar ? w - 60 : 24, y - 22, 34, 30);
      x.fillStyle = '#ffffff';
      x.textAlign = 'center';
      x.font = '700 22px ui-monospace, Menlo, Consolas, monospace';
      x.fillText(String(i + 1).padStart(2, '0'), ar ? w - 43 : 41, y + 1);
      x.textAlign = ar ? 'right' : 'left';
      x.fillStyle = '#1b222d';
      x.font = '600 25px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      const nm = nameOf(sec);
      x.fillText(nm.length > 26 ? nm.slice(0, 25) + '…' : nm, ar ? w - 76 : 76, y + 1);
      x.strokeStyle = '#ddd6c6';
      x.lineWidth = 1;
      x.beginPath(); x.moveTo(24, y + 22); x.lineTo(w - 24, y + 22); x.stroke();
    });
    const tex = new T.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  }

  /* ---------------- the corridor ---------------- */
  const W = 1.8;        // half width
  const H = 3.15;       // ceiling height
  const ZN = 7.6;       // the wall behind the visitor
  const ZE = -8.2;      // the end wall
  const DW = 1.3;       // opening width
  const DH = 2.25;      // opening height
  const REC = 0.17;     // how far the door sits back in its recess
  const DOOR_Z = [1.6, -1.4, -4.4];
  const eyeZ = () => (SMALL && SMALL.matches ? 7.5 : 6.2);   // stand back on a phone

  function build() {
    if (built) return;
    // a full-screen corridor is fill-bound: no MSAA, and never render above CSS pixels
    renderer = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0xe4e9f1, 1);
    scene = new T.Scene();
    camera = new T.PerspectiveCamera(62, 1, 0.1, 60);
    camera.position.set(0, 1.55, eyeZ());
    camera.rotation.x = -0.02;

    const mat = (c) => new T.MeshLambertMaterial({ color: c });
    const wallM = mat(0xe9e0cd), floorM = mat(0xccd1da), ceilM = mat(0xd6dae2);
    const inkM = mat(0x1c2230), leafM = mat(0xd8c4a2), jambM = mat(0xe6dfd0), brassM = mat(0xb08b4f);
    const leafPanelM = mat(0xcdb894);
    const plane = (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), m);
    const box = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m);
    const len = ZN - ZE;
    const mid = (ZN + ZE) / 2;

    /* floor, ceiling, runner */
    const floor = plane(W * 2, len, floorM);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, mid); scene.add(floor);
    const ceil = plane(W * 2, len, ceilM);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, mid); scene.add(ceil);
    const runner = plane(1.35, len - 0.4, new T.MeshLambertMaterial({ map: weaveTexture() }));
    runner.rotation.x = -Math.PI / 2; runner.position.set(0, 0.012, mid); scene.add(runner);

    /* the ceiling fittings: recessed, with a warm face */
    const fitTex = fittingTexture();
    const fitFaceM = new T.MeshBasicMaterial({ map: fitTex, color: 0xd9cbac });
    const floorPoolM = new T.MeshBasicMaterial({ map: glowTexture('rgba(255,238,200,0.55)'), transparent: true, depthWrite: false });
    for (let i = 0; i < 5; i++) {
      const z = ZN - 1.8 - i * 2.9;
      const rim = box(0.82, 0.06, 2.1, mat(0xc9cfd9));
      rim.position.set(0, H - 0.03, z);
      scene.add(rim);
      const p = plane(0.66, 1.94, fitFaceM);
      p.rotation.x = Math.PI / 2;
      p.position.set(0, H - 0.061, z);
      scene.add(p);
      const pool = plane(1.5, 2.4, floorPoolM);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(0, 0.015, z);
      scene.add(pool);
    }

    /* the side walls, in pieces, so each door gets an opening */
    function sideWall(s) {
      const cuts = DOOR_Z.map(z => [z + DW / 2, z - DW / 2]).sort((a, b) => b[0] - a[0]);
      let from = ZN;
      cuts.forEach(([a, b]) => {
        if (from - a > 0.001) panel(s, from, a);
        header(s, a, b);
        from = b;
      });
      if (from - ZE > 0.001) panel(s, from, ZE);

      function panel(side, z1, z2) {
        const h = z1 - z2;
        if (h <= 0.001) return;
        const p = plane(h, H, wallM);
        p.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        p.position.set(side * W, H / 2, (z1 + z2) / 2);
        scene.add(p);
        const sk = box(0.03, 0.13, h, inkM);
        sk.position.set(side * (W - 0.015), 0.065, (z1 + z2) / 2);
        scene.add(sk);
      }
      function header(side, a, b) {
        const p = plane(DW, H - DH, wallM);
        p.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        p.position.set(side * W, DH + (H - DH) / 2, (a + b) / 2);
        scene.add(p);
      }
    }
    sideWall(-1);
    sideWall(1);

    /* the shade where wall meets floor, kept small so it is not a full-screen blend */
    const shadeTex = glowTexture('rgba(18,23,31,0.5)');
    [-1, 1].forEach(s => {
      [-7.4, -4.6, -1.8, 1.0, 3.8, 6.4].forEach(z => {
        const shade = plane(0.5, 1.6, new T.MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false }));
        shade.rotation.x = -Math.PI / 2;
        shade.rotation.z = Math.PI / 2;
        shade.position.set(s * (W - 0.24), 0.016, z);
        scene.add(shade);
      });
    });

    /* the two ends */
    const endWall = plane(W * 2, H, wallM);
    endWall.position.set(0, H / 2, ZE); scene.add(endWall);
    const backWall = plane(W * 2, H, wallM);
    backWall.rotation.y = Math.PI; backWall.position.set(0, H / 2, ZN); scene.add(backWall);
    const wash = plane(3.6, 2.6, new T.MeshBasicMaterial({
      map: glowTexture('rgba(255,240,205,0.85)'), transparent: true, depthWrite: false
    }));
    wash.position.set(0, 1.9, ZE + 0.008); scene.add(wash);
    const mark = plane(0.56, 0.56, new T.MeshBasicMaterial({ color: 0xc0301b }));
    mark.rotation.z = Math.PI / 4; mark.position.set(0, 2.72, ZE + 0.014); scene.add(mark);
    const endText = plane(2.2, 0.55, new T.MeshBasicMaterial({ map: endTexture(), transparent: true }));
    endText.position.set(0, 2.14, ZE + 0.012); scene.add(endText);
    const dirFrame = box(1.72, 1.1, 0.02, inkM);
    dirFrame.position.set(0, 1.12, ZE + 0.004); scene.add(dirFrame);
    const dir = plane(1.66, 1.04, new T.MeshBasicMaterial({ map: dirTexture() }));
    dir.position.set(0, 1.12, ZE + 0.016); scene.add(dir);
    const endSkirt = box(W * 2, 0.13, 0.03, inkM);
    endSkirt.position.set(0, 0.065, ZE + 0.02); scene.add(endSkirt);

    /* the lab you can see through an open door: flat lit colours, no extra lights */
    const labMat = {
      floor: new T.MeshBasicMaterial({ color: 0x8a8375 }),
      ceil: new T.MeshBasicMaterial({ color: 0xc4bba8 }),
      back: new T.MeshBasicMaterial({ color: 0xcfc4ad }),
      sideL: new T.MeshBasicMaterial({ color: 0xd3c9b4 }),
      sideR: new T.MeshBasicMaterial({ color: 0xc9bfa9 }),
      bench: new T.MeshBasicMaterial({ color: 0x74593a }),
      leg: new T.MeshBasicMaterial({ color: 0x6b5437 }),
      rig: new T.MeshBasicMaterial({ color: 0x2b3037 }),
      glass: new T.MeshBasicMaterial({ color: 0xb9c6cc })
    };

    /* the six doors */
    sections().forEach((sec, i) => {
      const s = i % 2 === 0 ? -1 : 1;
      const z = DOOR_Z[Math.floor(i / 2)];
      const g = new T.Group();
      g.position.set(s * W, 0, z);
      g.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;   // local +z points into the corridor

      const jL = box(0.09, DH, REC, jambM); jL.position.set(-DW / 2 + 0.045, DH / 2, -REC / 2); g.add(jL);
      const jR = box(0.09, DH, REC, jambM); jR.position.set(DW / 2 - 0.045, DH / 2, -REC / 2); g.add(jR);
      const hd = box(DW, 0.09, REC, jambM); hd.position.set(0, DH - 0.045, -REC / 2); g.add(hd);

      // a frame is a border, not a slab: the opening has to be open
      const frame = new T.Group();
      const fw = 0.07, fz = -REC + 0.02;
      const fTop = box(DW - 0.02, fw, 0.07, inkM); fTop.position.set(0, DH - 0.05, fz); frame.add(fTop);
      const fBot = box(DW - 0.02, fw, 0.07, inkM); fBot.position.set(0, 0.035, fz); frame.add(fBot);
      const fL = box(fw, DH - 0.02, 0.07, inkM); fL.position.set(-(DW - 0.02) / 2 + fw / 2, DH / 2, fz); frame.add(fL);
      const fR = box(fw, DH - 0.02, 0.07, inkM); fR.position.set((DW - 0.02) / 2 - fw / 2, DH / 2, fz); frame.add(fR);
      g.add(frame);
      const hinge = new T.Group();
      hinge.position.set(-(DW - 0.26) / 2, 0, -REC + 0.075);
      g.add(hinge);
      const leaf = box(DW - 0.26, DH - 0.22, 0.06, leafM);
      leaf.position.set((DW - 0.26) / 2, (DH - 0.22) / 2, 0);
      hinge.add(leaf);
      const knob = new T.Mesh(new T.SphereGeometry(0.036, 10, 8), brassM);
      knob.position.set((DW - 0.26) / 2 - 0.09, 1.02 - (DH - 0.22) / 2, 0.05);
      leaf.add(knob);

      // a moulded panel in the leaf: two raised rectangles, cheap and static
      const lw = DW - 0.26, lh = DH - 0.22;
      [[lw * 0.62, lh * 0.34, lh * 0.30], [lw * 0.62, lh * 0.24, -lh * 0.22]].forEach(([w2, h2, y2]) => {
        const pnl = box(w2, h2, 0.012, leafPanelM);
        pnl.position.set(0, y2, 0.033);
        leaf.add(pnl);
      });
      // a threshold strip under the opening
      const sill = box(DW - 0.04, 0.02, 0.14, inkM);
      sill.position.set(0, 0.011, -REC + 0.06);
      g.add(sill);

      /* the room behind the door, so an open door shows the lab and not a hole */
      const iFloor = plane(1.5, 2.6, labMat.floor);
      iFloor.rotation.x = -Math.PI / 2; iFloor.position.set(0, 0.012, -REC - 1.3); g.add(iFloor);
      const iCeil = plane(1.5, 2.6, labMat.ceil);
      iCeil.rotation.x = Math.PI / 2; iCeil.position.set(0, 2.45, -REC - 1.3); g.add(iCeil);
      const iBack = plane(1.5, 2.45, labMat.back);
      iBack.position.set(0, 1.22, -REC - 2.6); g.add(iBack);
      const iL = plane(2.6, 2.45, labMat.sideL);
      iL.rotation.y = Math.PI / 2; iL.position.set(-0.75, 1.22, -REC - 1.3); g.add(iL);
      const iR = plane(2.6, 2.45, labMat.sideR);
      iR.rotation.y = -Math.PI / 2; iR.position.set(0.75, 1.22, -REC - 1.3); g.add(iR);
      const bTop = box(1.15, 0.07, 0.58, labMat.bench);
      bTop.position.set(0, 0.88, -REC - 1.35); g.add(bTop);
      [-0.5, 0.5].forEach(x => {
        const leg = box(0.06, 0.86, 0.5, labMat.leg);
        leg.position.set(x, 0.43, -REC - 1.35); g.add(leg);
      });
      const rig1 = box(0.1, 0.42, 0.1, labMat.rig);
      rig1.position.set(-0.28, 1.13, -REC - 1.35); g.add(rig1);
      const rig2 = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.3, 10), labMat.glass);
      rig2.position.set(0.26, 1.07, -REC - 1.35); g.add(rig2);
      const rig3 = box(0.34, 0.06, 0.12, labMat.rig);
      rig3.position.set(0.26, 1.25, -REC - 1.35); g.add(rig3);

      // fixed flat to the leaf, a few millimetres proud of it: mounted, with no gap to
      // read as floating. Readable from down the corridor by size and contrast, not angle.
      const plaque = new T.Mesh(new T.PlaneGeometry(0.74, 0.27),
        new T.MeshBasicMaterial({ map: labelTexture(sec, i) }));
      plaque.position.set(0, 1.55 - leaf.position.y, 0.032);
      leaf.add(plaque);
      const plateEdge = box(0.78, 0.31, 0.012, inkM);
      plateEdge.position.set(0, 1.55 - leaf.position.y, 0.024);
      leaf.add(plateEdge);

      // the number hanging over the corridor, readable from down the hall
      const sign = new T.Mesh(new T.PlaneGeometry(0.58, 0.27),
        new T.MeshBasicMaterial({ map: numTexture(i, sec), side: T.DoubleSide }));
      sign.position.set(s * (W - 0.3), 2.46, z);
      scene.add(sign);
      const arm = box(0.34, 0.025, 0.025, inkM);
      arm.position.set(s * (W - 0.17), 2.59, z);
      scene.add(arm);

      const hit = new T.Mesh(new T.PlaneGeometry(DW + 0.2, DH + 0.3),
        new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      hit.position.set(0, DH / 2, 0.06); g.add(hit);
      hit.userData.id = sec.id;
      hit.userData.door = { leaf, frame, plaque, hinge };
      scene.add(g);
      doors.push({ id: sec.id, ...hit.userData.door, sign });
      hitList.push(hit);
    });

    /* light */
    scene.add(new T.HemisphereLight(0xfff6e8, 0xb9ae9a, 0.66));
    const key = new T.DirectionalLight(0xfff0d6, 0.4); key.position.set(1.6, 5, 5.5); scene.add(key);
    const fill = new T.DirectionalLight(0xcdd9ee, 0.16); fill.position.set(-1.6, 2.6, -6); scene.add(fill);

    // light falling on the floor by each door, with a soft edge
    const poolTex = glowTexture('rgba(255,238,200,0.9)');
    sections().forEach((sec, i) => {
      const s = i % 2 === 0 ? -1 : 1;
      const z = DOOR_Z[Math.floor(i / 2)];
      const pool = plane(1.5, 1.3, new T.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false }));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(s * (W - 0.75), 0.018, z);
      scene.add(pool);
    });
    const lamp1 = new T.PointLight(0xffe4b8, 0.34, 8, 2); lamp1.position.set(0, 2.55, 1.2); scene.add(lamp1);
    const lamp2 = new T.PointLight(0xffe4b8, 0.3, 8, 2); lamp2.position.set(0, 2.55, -3.4); scene.add(lamp2);

    /* ---------------- the dressing: what makes it a place, not a box ---------------- */
    function dress() {
      const small = !!(SMALL && SMALL.matches);
      const dadoM = mat(0xd3c7ae), panelM = mat(0xf1e9d8), jointM = mat(0xcdc2ab);
      const railM2 = mat(0xc9bda4), ductM = mat(0xd2d7e0);
      const steelM = mat(0xb7bec9), redM = mat(0xb8331f), corkM = mat(0xd8c6a6), paperBoardM = mat(0xf3eee2);
      const potM = mat(0xa99274), leafGreenM = mat(0x51704f), leafDarkM = mat(0x3f5a3e);
      const paperM = new T.MeshBasicMaterial({ map: sheetTexture() });
      const scuffM = new T.MeshBasicMaterial({ map: scuffTexture(), transparent: true, depthWrite: false });
      const warmM = new T.MeshBasicMaterial({ color: 0xfff2d4 });
      const glowM = new T.MeshBasicMaterial({ map: glowTexture('rgba(255,238,200,0.75)'), transparent: true, depthWrite: false });

      // the solid stretches of wall, cut the same way the wall itself is
      const segs = [];
      {
        const cuts = DOOR_Z.map(z => [z + DW / 2, z - DW / 2]).sort((a, b) => b[0] - a[0]);
        let from = ZN;
        cuts.forEach(([a, b]) => { if (from - a > 0.001) segs.push([from, a]); from = b; });
        if (from - ZE > 0.001) segs.push([from, ZE]);
      }

      [-1, 1].forEach(side => {
        const face = side > 0 ? -Math.PI / 2 : Math.PI / 2;
        segs.forEach(([z1, z2]) => {
          const segLen = z1 - z2, zc = (z1 + z2) / 2;
          const dado = plane(segLen, 1.0, dadoM);
          dado.rotation.y = face;
          dado.position.set(side * (W - 0.006), 0.5, zc);
          scene.add(dado);
          const rail = box(0.05, 0.06, segLen, railM2);
          rail.position.set(side * (W - 0.028), 1.03, zc);
          scene.add(rail);
          if (!small) {
            for (let z = z1 - 0.55; z > z2 + 0.2; z -= 1.15) {
              const j = box(0.012, 1.0, 0.014, jointM);
              j.position.set(side * (W - 0.012), 0.5, z);
              scene.add(j);
            }
          }
          const bays = Math.max(1, Math.round(segLen / 1.25));
          const bw = segLen / bays;
          for (let k = 0; k < bays; k++) {
            const p2 = plane(bw - 0.18, 1.35, panelM);
            p2.rotation.y = face;
            p2.position.set(side * (W - 0.008), 1.95, z1 - bw * (k + 0.5));
            scene.add(p2);
          }
        });
        const trunk = box(0.055, 0.075, len, ductM);
        trunk.position.set(side * (W - 0.03), H - 0.2, mid);
        scene.add(trunk);
        DOOR_Z.forEach(z => {
          const drop = box(0.045, 0.36, 0.045, ductM);
          drop.position.set(side * (W - 0.03), H - 0.42, z);
          scene.add(drop);
          const lampBox = box(0.34, 0.1, 0.07, warmM);
          lampBox.position.set(side * (W - 0.05), 2.72, z);
          scene.add(lampBox);
          const wash2 = plane(0.9, 0.9, glowM);
          wash2.rotation.y = face;
          wash2.position.set(side * (W - 0.012), 2.62, z);
          scene.add(wash2);
        });
      });

      // hinges and kick plates, on the door itself
      doors.forEach(d => {
        const kick = box(0.9, 0.22, 0.012, steelM);
        kick.position.set(0, -0.855, 0.032);
        d.leaf.add(kick);
        if (!small) {
          [-0.55, 0.05, 0.62].forEach(y => {
            const hinge = box(0.03, 0.13, 0.04, brassM);
            hinge.position.set(-0.49, y, 0.026);
            d.leaf.add(hinge);
          });
        }
      });

      // a notice board with sheets on it, left wall, between the first doors
      const boardZ = 0.1;
      const bf = box(0.012, 0.84, 1.21, inkM);
      bf.position.set(-W + 0.005, 1.62, boardZ);
      scene.add(bf);
      const cork = plane(1.15, 0.78, corkM);
      cork.rotation.y = Math.PI / 2;
      cork.position.set(-W + 0.02, 1.62, boardZ);
      scene.add(cork);
      const backing = plane(0.98, 0.64, paperBoardM);
      backing.rotation.y = Math.PI / 2;
      backing.position.set(-W + 0.023, 1.62, boardZ);
      scene.add(backing);
      [[1.74, 0.28], [1.6, 0.55], [1.5, 0.12]].forEach(([sy, off], k) => {
        const sheet = plane(0.3, 0.4, paperM);
        sheet.rotation.y = Math.PI / 2;
        sheet.rotation.z = (k % 2 ? -1 : 1) * 0.04;
        sheet.position.set(-W + 0.028, sy, boardZ + off);
        scene.add(sheet);
      });

      // a fire extinguisher, right wall, between doors 3 and 5
      const ext = new T.Mesh(new T.CylinderGeometry(0.085, 0.085, 0.46, 12), redM);
      ext.position.set(W - 0.17, 1.0, -2.85);
      scene.add(ext);
      const neck = box(0.05, 0.1, 0.05, inkM);
      neck.position.set(W - 0.17, 1.27, -2.85);
      scene.add(neck);
      const bracket = box(0.06, 0.3, 0.16, steelM);
      bracket.position.set(W - 0.09, 1.0, -2.85);
      scene.add(bracket);
      const extSign = plane(0.2, 0.2, redM);
      extSign.rotation.y = -Math.PI / 2;
      extSign.position.set(W - 0.012, 1.62, -2.85);
      scene.add(extSign);

      // a plant in each far corner
      [[-1, -7.4], [1, -7.4]].forEach(([sgn, z], idx) => {
        if (small && idx === 1) return;
        const pot = new T.Mesh(new T.CylinderGeometry(0.15, 0.12, 0.34, 10), potM);
        pot.position.set(sgn * (W - 0.42), 0.17, z);
        scene.add(pot);
        for (let k = 0; k < 6; k++) {
          const frond = new T.Mesh(new T.ConeGeometry(0.075, 0.52, 4), k % 2 ? leafGreenM : leafDarkM);
          const a = k * 1.05;
          frond.position.set(sgn * (W - 0.42) + Math.cos(a) * 0.07, 0.56 + (k % 3) * 0.06, z + Math.sin(a) * 0.07);
          frond.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35);
          scene.add(frond);
        }
      });

      // a framed poster near the entrance, right wall
      const posterFrame = box(0.02, 0.86, 0.62, inkM);
      posterFrame.position.set(W - 0.008, 1.72, 3.1);
      scene.add(posterFrame);
      const poster = plane(0.54, 0.78, paperM);
      poster.rotation.y = -Math.PI / 2;
      poster.position.set(W - 0.022, 1.72, 3.1);
      scene.add(poster);

      // a first-aid box on the right wall, opposite the notice board
      const faBox = box(0.1, 0.34, 0.28, mat(0xf4f1e8));
      faBox.position.set(W - 0.06, 1.5, 0.2);
      scene.add(faBox);
      const faCrossV = box(0.012, 0.16, 0.045, mat(0xb8331f));
      faCrossV.position.set(W - 0.115, 1.5, 0.2);
      scene.add(faCrossV);
      const faCrossH = box(0.012, 0.045, 0.16, mat(0xb8331f));
      faCrossH.position.set(W - 0.115, 1.5, 0.2);
      scene.add(faCrossH);

      // wear: a scuffed patch on the floor by the first door, a mark on the wall
      const worn = plane(0.9, 0.7, scuffM);
      worn.rotation.x = -Math.PI / 2;
      worn.position.set(-W + 0.75, 0.019, 2.35);
      scene.add(worn);
      const wallMark = plane(0.55, 0.4, scuffM);
      wallMark.rotation.y = Math.PI / 2;
      wallMark.position.set(-W + 0.016, 0.45, -0.15);
      scene.add(wallMark);

    }
    dress();
    bake();

    resize();

    built = true;
  }

  /* everything that never moves, welded into one mesh per material:
     the dressing was ~200 draw calls, this brings the room down to a handful */
  function bake() {
    const keep = new Set();
    doors.forEach(d => { keep.add(d.leaf); keep.add(d.frame); if (d.sign) keep.add(d.sign); });
    hitList.forEach(h => keep.add(h));
    const all = [];
    scene.traverse(o => { if (o.isMesh) all.push(o); });
    const groups = new Map(), drop = [];
    all.forEach(m => {
      for (let p = m; p; p = p.parent) if (keep.has(p)) return;
      if (!m.geometry || !m.material || Array.isArray(m.material)) return;
      if (!m.material.transparent && m.material.opacity === 0) return;
      const key = m.material.uuid;
      if (!groups.has(key)) groups.set(key, { mat: m.material, geos: [] });
      m.updateWorldMatrix(true, false);
      const g = m.geometry.clone().applyMatrix4(m.matrixWorld);
      groups.get(key).geos.push(g.index ? g.toNonIndexed() : g);
      drop.push(m);
    });
    const merge = list => {
      const out = new T.BufferGeometry();
      ['position', 'normal', 'uv'].forEach(name => {
        if (!list.every(g => g.getAttribute(name))) return;
        const size = list[0].getAttribute(name).itemSize;
        const total = list.reduce((n, g) => n + g.getAttribute(name).array.length, 0);
        const arr = new Float32Array(total);
        let off = 0;
        list.forEach(g => { const a = g.getAttribute(name).array; arr.set(a, off); off += a.length; });
        out.setAttribute(name, new T.BufferAttribute(arr, size));
      });
      out.computeBoundingSphere();
      return out;
    };
    groups.forEach(g => {
      if (!g.geos.length) return;
      const mesh = new T.Mesh(merge(g.geos), g.mat);
      scene.add(mesh);
      g.geos.forEach(x => x.dispose());
    });
    drop.forEach(m => { if (m.parent) m.parent.remove(m); m.geometry.dispose(); });
  }

  function resize() {
    if (!renderer) return;
    const w = wrap.clientWidth || window.innerWidth;
    const h = wrap.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.9 ? 70 : 62;   // keep the corridor readable when it is tall
    camera.updateProjectionMatrix();
  }

  /* ---------------- walking: the same keys and the same speed as the lab ---------------- */
  const SPEED = 1.5, RUN = 2.6;
  const walk = { x: 0, z: 0, yaw: 0, pitch: 0, vx: 0, vz: 0, keys: {}, near: null };
  let entering = null, loadEl = null;

  function clampWalk() {
    walk.x = Math.max(-(W - 0.42), Math.min(W - 0.42, walk.x));
    walk.z = Math.max(ZE + 0.8, Math.min(ZN - 0.6, walk.z));
  }

  function nearDoor() {
    for (let i = 0; i < doors.length; i++) {
      const s = i % 2 === 0 ? -1 : 1;
      const z = DOOR_Z[Math.floor(i / 2)];
      if (Math.abs(walk.z - z) < 1.0 && Math.abs(walk.x - s * W) < 1.15) return { i, s, z, id: doors[i].id };
    }
    return null;
  }

  function showLoad() {
    if (!loadEl) {
      loadEl = document.createElement('div');
      loadEl.className = 'doors-load';
      wrap.appendChild(loadEl);
    }
    loadEl.textContent = lang() === 'ar' ? 'بفتح المعمل…' : 'Opening the lab…';
    loadEl.hidden = false;
  }
  function hideLoad() { if (loadEl) loadEl.hidden = true; }

  function startEnter(hit) {
    if (entering || !hit) return;
    entering = { hit, t: 0 };
    try { sessionStorage.setItem('plDoor', hit.id); } catch (e) {}
    dirty = true;
  }

  // stop at the door, open it, walk through, then load the lab
  function runEnter(dt) {
    const e = entering, s = e.hit.s, z = e.hit.z;
    e.t += dt / 1000;
    const face = -s * Math.PI / 2;
    if (e.t < 0.65) {
      const a = e.t / 0.65, q = a * a * (3 - 2 * a);
      camera.position.set(walk.x + (s * (W - 0.72) - walk.x) * q, 1.55, walk.z + (z - walk.z) * q);
      camera.rotation.set(0, walk.yaw + (face - walk.yaw) * q, 0);
    } else if (e.t < 1.5) {
      const a = Math.min(1, (e.t - 0.65) / 0.85), q = a * a * (3 - 2 * a);
      camera.position.set(s * (W - 0.72) + s * 1.4 * q, 1.55, z);
      camera.rotation.set(0, face, 0);
      if (a > 0.3) showLoad();
    } else {
      const id = e.hit.id;
      entering = null;
      go(id);
    }
  }

  /* ---------------- the loop: capped, paused, cheap ---------------- */
  const capMs = () => (SMALL && SMALL.matches ? 1000 / 30 : 1000 / 45);

  // the budget guard: if frames get expensive, render fewer pixels, then stop
  // drawing when nothing is moving. A slow device must never sit at 5fps.
  const perf = { n: 0, sum: 0, step: 0, warm: 0, up: 0 };
  let calm = false, dirty = true;

  function guard(dt) {
    if (perf.warm < 45) { perf.warm++; return; }
    perf.n++; perf.sum += dt;
    if (perf.n < 20) return;
    const avg = perf.sum / perf.n;
    perf.n = 0; perf.sum = 0;
    if (perf.step === 0 && avg > 26) {
      perf.step = 1;
      renderer.setPixelRatio(0.75);
      resize();
    } else if (perf.step === 1 && avg > 34) {
      perf.step = 2;
      renderer.setPixelRatio(0.55);
      resize();
    } else if (perf.step === 2 && avg > 40 && !calm) {
      perf.step = 3;
      calm = true;          // draw on demand only
      dirty = true;
    }
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(64, now - (lastTime || now));
    lastTime = now;
    if (now - lastFrame < capMs()) return;
    lastFrame = now;
    guard(dt);
    const moving = Math.abs(walk.vx) > 0.02 || Math.abs(walk.vz) > 0.02 ||
      Object.keys(walk.keys).some(k2 => walk.keys[k2]);
    if (calm && !dirty && !moving && !leaving && !doors.some(d =>
      Math.abs(d.hinge.rotation.y - (hovered === d.id ? 0.72 : 0)) > 0.004)) return;

    clock.t += dt / 1000;

    if (entering) {
      runEnter(dt);
    } else {
      // walk: WASD, arrows to look, shift to run - the lab's own keys and speeds
      const ds = dt / 1000, k = walk.keys, turn = 1.8 * ds;
      if (k.arrowleft) walk.yaw += turn;
      if (k.arrowright) walk.yaw -= turn;
      if (k.arrowup) walk.pitch = Math.min(1.1, walk.pitch + 1.4 * ds);
      if (k.arrowdown) walk.pitch = Math.max(-1.1, walk.pitch - 1.4 * ds);
      let vx = (k.d ? 1 : 0) - (k.a ? 1 : 0);
      let vz = (k.w ? 1 : 0) - (k.s ? 1 : 0);
      const mm = Math.hypot(vx, vz);
      if (mm > 1) { vx /= mm; vz /= mm; }
      const sp = k.shift ? RUN : SPEED, sin = Math.sin(walk.yaw), cos = Math.cos(walk.yaw);
      const tx = (cos * vx - sin * vz) * sp, tz = (-sin * vx - cos * vz) * sp;
      const ease = 1 - Math.exp(-ds * (vx || vz ? 12 : 16));
      walk.vx += (tx - walk.vx) * ease;
      walk.vz += (tz - walk.vz) * ease;
      walk.x += walk.vx * ds;
      walk.z += walk.vz * ds;
      clampWalk();
      walk.near = nearDoor();
      if (walk.near && (k.e || (k.w && Math.abs(walk.z - walk.near.z) < 0.8 && Math.abs(walk.x - walk.near.s * W) < 0.95))) startEnter(walk.near);
      const bob = Math.min(1, Math.hypot(walk.vx, walk.vz) / SPEED);
      camera.position.set(walk.x, 1.55 + Math.sin(clock.t * 9) * 0.018 * bob, walk.z);
      camera.rotation.set(walk.pitch, walk.yaw, 0);
    }

    if (leaving) {
      leaving.t += dt / 340;
      const k2 = Math.min(1, leaving.t);
      camera.position.z = eyeZ() - k2 * 3.4;
      if (k2 >= 1) { const id = leaving.id; leaving = null; go(id); return; }
    }

    doors.forEach((d, i) => {
      const open = hovered === d.id || (walk.near && walk.near.i === i) || (entering && entering.hit.i === i);
      const target = (entering && entering.hit.i === i) ? 1.5 : (open ? 0.72 : 0);
      d.hinge.rotation.y += (target - d.hinge.rotation.y) * 0.16;
    });

    renderer.render(scene, camera);
    dirty = false;
  }

  const keyName = e => {
    const c = e.code || '';
    if (c.startsWith('Key')) return c.slice(3).toLowerCase();
    if (c.startsWith('Arrow')) return c.toLowerCase();
    if (c === 'ShiftLeft' || c === 'ShiftRight') return 'shift';
    return (e.key || '').toLowerCase();
  };
  function onKey(e) {
    if (!running || wrap.hidden) return;
    if (/INPUT|SELECT|TEXTAREA/.test((e.target && e.target.tagName) || '')) return;
    const n = keyName(e);
    walk.keys[n] = true;
    if (n === 'e' && walk.near) startEnter(walk.near);
    if (n.startsWith('arrow') || n === ' ') e.preventDefault();
    dirty = true;
  }
  const onKeyUp = e => { walk.keys[keyName(e)] = false; dirty = true; };
  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { walk.keys = {}; });

  function start() {
    if (running) return;
    running = true; lastTime = 0; lastFrame = 0;
    dirty = true;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    walk.keys = {};
  }

  /* ---------------- pointer ---------------- */
  let mRed = null, mInk = null;
  const frameRed = () => (mRed || (mRed = new T.MeshLambertMaterial({ color: 0xc0301b })));
  const frameInk = () => (mInk || (mInk = new T.MeshLambertMaterial({ color: 0x1c2230 })));

  function pick(ev) {
    const r = cv.getBoundingClientRect();
    pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((ev.clientY - r.top) / r.height) * 2 - 1;
    if (!built || flat) return;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(hitList, false)[0];
    const id = hit ? hit.object.userData.id : null;
    if (id !== hovered) {
      hovered = id;
      dirty = true;
      cv.style.cursor = id ? 'pointer' : 'default';
      doors.forEach(d => {
        const on = d.id === id;
        d.frame.children.forEach(c => { c.material = on ? frameRed() : frameInk(); });
        d.plaque.scale.setScalar(on ? 1.06 : 1);
        if (d.sign) d.sign.material.color.setHex(on ? 0xffd9d2 : 0xffffff);
      });
    }
  }

  function go(id) { close(); location.hash = '#/' + id; }
  function enter(id) {
    if (!id) return;
    if (!motion()) { go(id); return; }
    leaving = { id, t: 0 };
    dirty = true;
  }

  /* ---------------- the flat fallback, when there is no WebGL ---------------- */
  function buildFlat() {
    flat = true;
    wrap.classList.add('flat');
    const box = document.createElement('div');
    box.className = 'doors-flat';
    box.innerHTML = sections().map((s, i) =>
      '<a class="dflat" href="#/' + s.id + '"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + nameOf(s) + '</span></a>').join('');
    wrap.appendChild(box);
  }

  /* ---------------- open and close ---------------- */
  function open() {
    wrap.hidden = false;
    wrap.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('doors-open');
    try { if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
    try { build(); } catch (e) { if (!flat) buildFlat(); }
    if (!flat) {
      let back = null;
      try { back = sessionStorage.getItem('plDoor'); } catch (e) {}
      const i = back ? doors.findIndex(d => d.id === back) : -1;
      if (i >= 0) {
        const s2 = i % 2 === 0 ? -1 : 1;
        walk.z = DOOR_Z[Math.floor(i / 2)];
        walk.x = s2 * (W - 1.05);
        walk.yaw = s2 > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        walk.x = 0; walk.z = eyeZ(); walk.yaw = 0;
      }
      walk.pitch = 0; walk.vx = walk.vz = 0; walk.near = null; entering = null;
      camera.position.set(walk.x, 1.55, walk.z);
      camera.rotation.set(0, walk.yaw, 0);
      requestAnimationFrame(resize);
      start();
    }
    if (xBtn) xBtn.focus({ preventScroll: true });
  }

  function close() {
    stop();
    wrap.hidden = true;
    wrap.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('doors-open');
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) {}
    leaving = null; hovered = null; entering = null;
    try { if (document.pointerLockElement === cv) document.exitPointerLock(); } catch (e) {}
    hideLoad();
    if (built) { walk.keys = {}; }
    btn.focus({ preventScroll: true });
  }

  function relabel() {
    const list = sections();
    doors.forEach((d, i) => {
      const sec = list[i];
      if (!sec) return;
      [d.plaque].forEach(mesh => {
        if (!mesh || !mesh.material) return;
        if (mesh.material.map) mesh.material.map.dispose();
        mesh.material.map = labelTexture(sec, i);
        mesh.material.needsUpdate = true;
      });
    });
  }

  btn.addEventListener('click', open);
  if (xBtn) xBtn.addEventListener('click', close);
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  document.addEventListener('keydown', e => {
    if (wrap.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (document.pointerLockElement === cv) { document.exitPointerLock(); return; }
      close();
    }
  });
  cv.addEventListener('pointermove', pick);
  cv.addEventListener('pointerleave', () => { pointer.set(-2, -2); hovered = null; });

  // look with the mouse, under pointer lock, exactly like the lab
  const SENS = 0.0022;
  document.addEventListener('pointermove', ev => {
    if (document.pointerLockElement !== cv) return;
    walk.yaw -= ev.movementX * SENS;
    walk.pitch = Math.max(-1.1, Math.min(1.1, walk.pitch - ev.movementY * SENS));
    dirty = true;
  });
  cv.addEventListener('click', ev => {
    if (document.pointerLockElement === cv) return;
    pick(ev);
    if (hovered) enter(hovered);
    else if (cv.requestPointerLock) { const r = cv.requestPointerLock(); if (r && r.catch) r.catch(() => {}); }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!wrap.hidden && !flat) start();
  });
  window.addEventListener('resize', () => { if (!wrap.hidden && !flat) resize(); }, { passive: true });
  if (RM && RM.addEventListener) RM.addEventListener('change', () => { if (!wrap.hidden) start(); });
  new MutationObserver(() => { if (built && !wrap.hidden) relabel(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('hashchange', () => { if (!wrap.hidden) close(); });
})();
