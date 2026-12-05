// ============================================================================
//  ISLA AND THE SONG OF ERID: the new cast and props
//  Eridians (Rocky's family: Tik, Opal, Grandmother Granite, Councilor Basalt,
//  and townsfolk), the Hushwing and her babies, spacesuits with bubble
//  helmets, radio dishes (backyard and Goldstone), the starship Thimble, the
//  lander, the sound-sail boat and the crystal song towers.
// ============================================================================
(function () {
  var C = CORE, T = THREE, V = function (x, y, z) { return new T.Vector3(x || 0, y || 0, z || 0); }, std = C.std, mesh = C.mesh, sphere = C.sphere;

  // ======================================================================== Eridians
  var ERIDIANS = {
    rocky: { rock: "#6e645a", dark: "#4a423a", s: 1 },
    tik: { rock: "#7d8c98", dark: "#4c5a66", s: 0.64, glow: "#7af0d0", antenna: true },
    opal: { rock: "#ad8f80", dark: "#7a5c52", s: 0.96, beads: "#ffb0c8" },
    granite: { rock: "#8c8c92", dark: "#5c5c64", s: 1.28, shawl: "#c8b8ff", speckle: true },
    basalt: { rock: "#3c3638", dark: "#201c1e", s: 1.4, spikes: "#ff7a3a" },
    eridkid: { rock: "#a0805e", dark: "#6e5640", s: 0.74, glow: "#ffd36b" },
    eridkid2: { rock: "#7c6c5c", dark: "#54483c", s: 0.92, lamp: true },
  };
  function eridian(kind) {
    var d = ERIDIANS[kind] || ERIDIANS.rocky;
    var r = TEAM.buildRocky(false), P = r.userData.parts;
    var rock = std(d.rock, { r: 0.9, flat: true }), dark = std(d.dark, { r: 0.9, flat: true });
    r.traverse(function (o) {
      if (!o.isMesh) return;
      var h = "#" + o.material.color.getHexString();
      if (h === "#6e645a") o.material = rock; else if (h === "#4a423a") o.material = dark;
    });
    var b = P.body;
    if (d.glow) {   // a glowing vent and two glowing bands
      var gm = std(d.glow, { e: d.glow, ei: 1.6, r: 0.3 });
      b.add(mesh(new T.CylinderGeometry(0.06, 0.08, 0.07, 8), gm, 0, 0.24, 0));
      var band = mesh(new T.TorusGeometry(0.36, 0.018, 6, 30), gm, 0, 0.02, 0); band.rotation.x = Math.PI / 2; band.scale.set(1.12, 1.12, 1); b.add(band);
      var g = C.glowSprite(d.glow, 1.1, 0.5); g.position.y = 0.26; b.add(g); P.glowS = g;
    }
    if (d.antenna) {   // Tik's two little crystal antennae
      [-1, 1].forEach(function (s) { var a = mesh(new T.ConeGeometry(0.03, 0.26, 6), std("#bff8ff", { e: "#7af0d0", ei: 1.2, r: 0.1 }), s * 0.1, 0.34, 0.05); a.rotation.z = -s * 0.35; b.add(a); });
    }
    if (d.beads) {   // a necklace of pink song-beads
      for (var i = 0; i < 14; i++) { var a2 = i / 14 * Math.PI * 2; b.add(mesh(sphere(0.035, 8, 6), std(d.beads, { e: d.beads, ei: 0.5, r: 0.3 }), Math.cos(a2) * 0.4, 0.08, Math.sin(a2) * 0.4)); }
    }
    if (d.shawl) {   // Grandmother Granite: a shawl of tiny crystals, and white speckles of age
      for (var j = 0; j < 22; j++) { var a3 = j / 22 * Math.PI * 2; var cr = mesh(new T.OctahedronGeometry(0.045, 0), std(d.shawl, { e: d.shawl, ei: 0.7, r: 0.2 }), Math.cos(a3) * 0.34, 0.16 + (j % 2) * 0.04, Math.sin(a3) * 0.34); cr.scale.y = 1.6; b.add(cr); }
    }
    if (d.speckle) for (var k = 0; k < 18; k++) { var a4 = k * 2.4; b.add(mesh(sphere(0.022, 6, 4), std("#e8e8ec"), Math.cos(a4) * (0.12 + (k % 3) * 0.07), 0.2, Math.sin(a4) * (0.12 + (k % 3) * 0.07))); }
    if (d.spikes) {   // Councilor Basalt: sharp ridges with ember cracks
      for (var m = 0; m < 7; m++) { var a5 = m / 7 * Math.PI * 2; var sp = mesh(new T.ConeGeometry(0.06, 0.24, 5), dark, Math.cos(a5) * 0.22, 0.26, Math.sin(a5) * 0.22); sp.rotation.set(Math.sin(a5) * 0.5, 0, -Math.cos(a5) * 0.5); b.add(sp); }
      var ember = std(d.spikes, { e: d.spikes, ei: 1.4 });
      for (var q = 0; q < 5; q++) { var a6 = q * 1.3; var ln = mesh(new T.BoxGeometry(0.22, 0.012, 0.012), ember, Math.cos(a6) * 0.25, 0.12, Math.sin(a6) * 0.25); ln.rotation.y = -a6; b.add(ln); }
    }
    if (d.lamp) {   // a miner's crystal lamp
      var lp = mesh(new T.OctahedronGeometry(0.08, 0), std("#ffe68a", { e: "#ffc040", ei: 2 }), 0, 0.32, 0.18); b.add(lp);
      var lg = C.glowSprite("#ffd070", 1.4, 0.6); lg.position.set(0, 0.32, 0.18); b.add(lg);
    }
    r.scale.setScalar(d.s);
    r.userData.erid = kind;
    return r;
  }

  // ======================================================================== spacesuits: a bubble helmet, a backpack, a chest light
  function suit(person, on) {
    var P = person.userData.parts; if (!P || !P.head) return;
    var U = person.userData;
    if (!U.suit) {
      var body = P.head.parent, g = new T.Group(); U.suit = g;
      var glass = mesh(sphere(0.62, 32, 24), new T.MeshStandardMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.26, roughness: 0.02, metalness: 0.6, emissive: "#3a5a6a", emissiveIntensity: 0.25, depthWrite: false }), 0, 0.06, 0.02);
      glass.castShadow = false; glass.userData.noEcho = true; P.head.add(glass);
      var rim = mesh(new T.TorusGeometry(0.62, 0.018, 8, 48), new T.MeshBasicMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false }), 0, 0.06, 0.02);
      rim.rotation.x = Math.PI / 2; rim.position.y = -0.4; rim.scale.setScalar(0.62); rim.castShadow = false; P.head.add(rim);
      var collar = mesh(new T.TorusGeometry(0.3, 0.06, 10, 28), std("#e8ecf4", { m: 0.5, r: 0.3 }), 0, 1.0, 0); collar.rotation.x = Math.PI / 2; g.add(collar);
      var pack = mesh(new T.BoxGeometry(0.42, 0.5, 0.2), std("#e8ecf4", { m: 0.3, r: 0.4 }), 0, 0.72, -0.27); g.add(pack);
      g.add(mesh(new T.CylinderGeometry(0.05, 0.05, 0.42, 10), std("#9aa4b4", { m: 0.7 }), 0.13, 0.75, -0.4));
      var chest = mesh(sphere(0.04, 10, 8), std("#7af0d0", { e: "#7af0d0", ei: 2 }), 0, 0.82, 0.2); g.add(chest);
      var ant = mesh(new T.CylinderGeometry(0.008, 0.008, 0.32, 5), std("#c8ccd4", { m: 0.8 }), -0.14, 1.12, -0.3); g.add(ant);
      var tip = mesh(sphere(0.026, 8, 6), std("#ff7ab8", { e: "#ff7ab8", ei: 2 }), -0.14, 1.29, -0.3); g.add(tip);
      body.add(g); U.suitParts = [glass, rim];
    }
    U.suit.visible = !!on; U.suitParts.forEach(function (o) { o.visible = !!on; });
  }

  // ======================================================================== the Hushwing: a giant silver moth
  function wingTex(fore) {
    return C.canvasTex(256, 256, function (g, w, h) {
      var gr = g.createRadialGradient(20, h / 2, 10, 20, h / 2, w);
      gr.addColorStop(0, "#f4f0ff"); gr.addColorStop(0.45, "#c8b8e8"); gr.addColorStop(0.85, "#7a6aa8"); gr.addColorStop(1, "rgba(60,40,100,0)");
      g.fillStyle = gr; g.beginPath();
      if (fore) { g.moveTo(0, h * 0.45); g.bezierCurveTo(w * 0.4, h * 0.02, w * 0.95, h * 0.05, w * 0.98, h * 0.3); g.bezierCurveTo(w, h * 0.55, w * 0.6, h * 0.62, 0, h * 0.58); }
      else { g.moveTo(0, h * 0.4); g.bezierCurveTo(w * 0.5, h * 0.35, w * 0.85, h * 0.6, w * 0.75, h * 0.9); g.bezierCurveTo(w * 0.5, h * 1.02, w * 0.15, h * 0.7, 0, h * 0.6); }
      g.closePath(); g.fill();
      g.save(); g.clip();
      g.strokeStyle = "rgba(90,70,140,0.5)"; g.lineWidth = 2;
      for (var i = 0; i < 7; i++) { g.beginPath(); g.moveTo(0, h / 2); g.quadraticCurveTo(w * 0.4, h * (0.2 + i * 0.1), w, h * (0.1 + i * 0.13)); g.stroke(); }
      // eye spot
      var cx = fore ? w * 0.62 : w * 0.5, cy = fore ? h * 0.3 : h * 0.68;
      [[34, "#3a2a5a"], [26, "#9ad8ff"], [16, "#1a1030"], [6, "#ffffff"]].forEach(function (e) { g.fillStyle = e[1]; g.beginPath(); g.arc(cx, cy, e[0], 0, 7); g.fill(); });
      g.fillStyle = "rgba(255,255,255,0.4)"; for (var s = 0; s < 120; s++) { g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
      g.restore();
    });
  }
  function buildHushwing(sz) {
    var root = new T.Group(), P = {}; root.userData = { parts: P, t: 0, kind: "hushwing", mode: "fear" };
    var fur = std("#b8acd0", { r: 1 }), dark = std("#3a2a5a", { r: 0.6 });
    var body = new T.Group(); body.position.y = 2.2; root.add(body); P.body = body;
    for (var i = 0; i < 5; i++) { var seg = mesh(sphere(0.62 - i * 0.07, 18, 14), fur, 0, 0, -0.3 - i * 0.55); seg.scale.set(1, 0.9, 0.9); body.add(seg); }
    var thorax = mesh(sphere(0.78, 22, 18), std("#d8d0ec", { r: 1 }), 0, 0.1, 0.45); body.add(thorax);
    // a fluffy ruff
    for (var j = 0; j < 16; j++) { var a = j / 16 * Math.PI * 2; var tuft = mesh(new T.ConeGeometry(0.16, 0.5, 6), std("#f0ecfa", { r: 1 }), Math.cos(a) * 0.62, 0.15 + Math.sin(a) * 0.62, 0.9); tuft.rotation.set(Math.PI / 2 - 0.4, 0, -a + Math.PI / 2); body.add(tuft); }
    var head = new T.Group(); head.position.set(0, 0.1, 1.35); body.add(head); P.head = head;
    head.add(mesh(sphere(0.5, 20, 16), fur));
    P.eyes = [];
    [-1, 1].forEach(function (s) {
      var e = mesh(sphere(0.3, 20, 16), std("#1a1030", { r: 0.05, m: 0.4, e: "#3a6ab8", ei: 0.4 }), s * 0.34, 0.1, 0.22); head.add(e); P.eyes.push(e);
      head.add(mesh(sphere(0.07, 8, 6), new T.MeshBasicMaterial({ color: "#ffffff" }), s * 0.38, 0.22, 0.48));
      // feathery antennae
      var an = new T.Group(); an.position.set(s * 0.18, 0.4, 0.15); an.rotation.set(-0.5, 0, -s * 0.5); head.add(an);
      an.add(mesh(new T.CylinderGeometry(0.02, 0.03, 1.2, 6), dark, 0, 0.6, 0));
      for (var f = 0; f < 9; f++) { var fe = mesh(new T.BoxGeometry(0.5 - Math.abs(f - 4) * 0.08, 0.02, 0.03), std("#e8e0f8"), 0, 0.2 + f * 0.11, 0); fe.rotation.z = 0.25; an.add(fe); }
    });
    // wings: four planes on pivots
    P.wings = [];
    var mF = new T.MeshStandardMaterial({ map: wingTex(true), transparent: true, side: T.DoubleSide, roughness: 0.7, depthWrite: false, emissive: "#3a2a6a", emissiveIntensity: 0.25 });
    var mH = new T.MeshStandardMaterial({ map: wingTex(false), transparent: true, side: T.DoubleSide, roughness: 0.7, depthWrite: false, emissive: "#3a2a6a", emissiveIntensity: 0.25 });
    [-1, 1].forEach(function (s) {
      [[mF, 0.5, 4.4, 3.4], [mH, -0.6, 3.4, 3.0]].forEach(function (wd, k) {
        var piv = new T.Group(); piv.position.set(s * 0.5, 0.3, wd[1]); body.add(piv);
        var wm = new T.Mesh(new T.PlaneGeometry(wd[2], wd[3]), wd[0]); wm.position.x = wd[2] / 2; wm.rotation.x = -Math.PI / 2; wm.castShadow = false;
        var inner = new T.Group(); inner.scale.x = s; inner.add(wm); piv.add(inner);
        P.wings.push({ piv: piv, s: s, k: k });
      });
    });
    // legs
    for (var L = 0; L < 6; L++) { var lg = mesh(new T.CylinderGeometry(0.04, 0.03, 1.6, 6), dark, (L % 2 ? 1 : -1) * 0.55, -0.8, 0.6 - Math.floor(L / 2) * 0.45); lg.rotation.z = (L % 2 ? 1 : -1) * 0.5; body.add(lg); }
    var glow = C.glowSprite("#c8b8ff", 9, 0.35); glow.position.y = 2.2; root.add(glow); P.glow = glow;
    root.scale.setScalar(sz || 1);
    root.userData.tick = function (t, dt) { animHush(root, dt); };
    return root;
  }
  function animHush(o, dt) {
    var U = o.userData, P = U.parts; U.t += dt; var t = U.t;
    var fear = U.mode === "fear", calm = U.mode === "calm", flap = U.mode === "fly";
    P.wings.forEach(function (w) {
      var base = fear ? 1.25 : calm ? 0.12 : 0.3;   // fear: wings wrapped up over the head
      var amp = flap ? 0.9 : fear ? 0.06 : 0.1, spd = flap ? 9 : fear ? 11 : 1.2;
      w.piv.rotation.z = w.s * (base + Math.sin(t * spd + w.k * 0.5) * amp);
      w.piv.rotation.y = w.s * (fear ? -0.35 : 0.1 - w.k * 0.25);
    });
    P.body.position.y = 2.2 + Math.sin(t * (flap ? 4 : 1.1)) * (flap ? 0.4 : 0.08);
    P.head.rotation.x = fear ? 0.35 : Math.sin(t * 0.6) * 0.06;
    P.body.scale.setScalar(1 + Math.sin(t * 1.4) * 0.015);
    P.glow.material.opacity = fear ? 0.2 + Math.sin(t * 13) * 0.08 : 0.35 + Math.sin(t * 1.2) * 0.1;
  }

  // ======================================================================== radio dishes
  // a parabolic dish on a yoke; o.d = diameter, o.white, o.lattice (Goldstone's big one)
  function buildDish(o) {
    o = o || {}; var D = o.d || 3, f = D * 0.42;
    var root = new T.Group(), yaw = new T.Group(), tilt = new T.Group(); root.add(yaw);
    var face = std(o.color || "#e8ecf2", { m: 0.35, r: 0.35, side: T.DoubleSide });
    var frame = std(o.frame || "#c8ccd4", { m: 0.6, r: 0.4 });
    var H = o.h || D * 0.55;
    // pedestal
    if (o.tower) {
      yaw.add(mesh(new T.CylinderGeometry(D * 0.05, D * 0.08, H, 8), frame, 0, H / 2, 0));
      yaw.add(mesh(new T.BoxGeometry(D * 0.3, D * 0.08, D * 0.1), frame, 0, H - D * 0.02, 0));
      yaw.add(mesh(new T.CylinderGeometry(D * 0.16, D * 0.2, D * 0.12, 12), frame, 0, D * 0.06, 0));
      for (var i = 0; i < 4; i++) { var leg = mesh(new T.BoxGeometry(D * 0.03, H * 0.7, D * 0.03), frame, Math.cos(i * 1.57 + 0.78) * D * 0.08, H * 0.62, Math.sin(i * 1.57 + 0.78) * D * 0.08); yaw.add(leg); }
    } else yaw.add(mesh(new T.CylinderGeometry(D * 0.025, D * 0.035, H, 10), frame, 0, H / 2, 0));
    tilt.position.y = H; yaw.add(tilt);
    var pts = []; for (var k = 0; k <= 16; k++) { var x = k / 16 * D / 2; pts.push(new T.Vector2(x, x * x / (4 * f))); }
    var bowl = new T.Mesh(new T.LatheGeometry(pts, 48), face); bowl.castShadow = true; bowl.receiveShadow = true;
    bowl.rotation.x = Math.PI / 2; bowl.position.z = D * 0.06;   // opening faces +z
    tilt.add(bowl);
    if (o.lattice) {   // ribs on the back
      for (var r = 0; r < 12; r++) { var rib = mesh(new T.BoxGeometry(D * 0.012, D * 0.48, D * 0.03), frame, 0, 0, 0); rib.position.set(Math.cos(r / 12 * 6.28) * D * 0.24, Math.sin(r / 12 * 6.28) * D * 0.24, D * 0.03); rib.rotation.z = r / 12 * 6.28 + Math.PI / 2; tilt.add(rib); }
      var ringB = mesh(new T.TorusGeometry(D * 0.5, D * 0.012, 6, 48), frame, 0, 0, D * 0.06 + D / 2 * D / 2 / (4 * f)); tilt.add(ringB);
    }
    // feed horn on three struts
    var feedZ = D * 0.06 + f * 0.9, feed = mesh(new T.CylinderGeometry(D * 0.05, D * 0.035, D * 0.12, 12), std("#9aa4b4", { m: 0.6 }), 0, 0, feedZ); feed.rotation.x = Math.PI / 2; tilt.add(feed);
    for (var s = 0; s < 3; s++) {
      var a = s / 3 * Math.PI * 2 + 0.5, rx = Math.cos(a) * D * 0.42, ry = Math.sin(a) * D * 0.42, rz = D * 0.06 + (D * 0.42) * (D * 0.42) / (4 * f);
      var from = V(rx, ry, rz), to = V(0, 0, feedZ), len = from.distanceTo(to);
      var strut = mesh(new T.CylinderGeometry(D * 0.006, D * 0.006, len, 5), frame); strut.position.copy(from).add(to).multiplyScalar(0.5);
      strut.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize()); tilt.add(strut);
    }
    var tipG = C.glowSprite(o.glow || "#7ab8ff", D * 0.2, 0); tipG.position.z = feedZ; tilt.add(tipG);
    root.userData = { yaw: yaw, tilt: tilt, glow: tipG, feedZ: feedZ };
    return root;
  }

  // ======================================================================== the starship Thimble
  function buildStarship() {
    var g = new T.Group(), P = {};
    var hull = std("#e8ecf2", { m: 0.55, r: 0.3 }), xen = std("#d8a860", { m: 0.3, r: 0.2, e: "#5a3a10", ei: 0.3 }), dark = std("#3a4252", { m: 0.7, r: 0.4 });
    var core = mesh(new T.CylinderGeometry(1.4, 1.4, 22, 24), hull); core.rotation.x = Math.PI / 2; g.add(core);
    var nose = mesh(new T.SphereGeometry(1.4, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), xen); nose.rotation.x = Math.PI / 2; nose.position.z = 11; g.add(nose);
    for (var i = 0; i < 5; i++) { var bnd = mesh(new T.TorusGeometry(1.45, 0.12, 8, 32), xen, 0, 0, -8 + i * 4); g.add(bnd); }
    // the spinning ring on four spokes
    var ring = new T.Group(); ring.position.z = 3; g.add(ring); P.ring = ring;
    var tor = mesh(new T.TorusGeometry(8, 1.1, 14, 64), hull); ring.add(tor);
    var win = mesh(new T.TorusGeometry(8, 1.12, 4, 64, Math.PI * 2), std("#ffe8a8", { e: "#ffc860", ei: 1.4 })); win.scale.set(1, 1, 0.12); ring.add(win);
    for (var s = 0; s < 4; s++) { var sp = mesh(new T.BoxGeometry(0.5, 7, 0.5), dark, 0, 0, 0); sp.position.set(Math.cos(s * 1.57) * 4.2, Math.sin(s * 1.57) * 4.2, 0); sp.rotation.z = s * 1.57 - Math.PI / 2; ring.add(sp); }
    // the painted thimble on the side
    var tag = new T.Mesh(new T.PlaneGeometry(6, 1.3), new T.MeshStandardMaterial({ map: C.textTex("THIMBLE", { w: 512, h: 110, size: 80, color: "#2a3a7a" }), transparent: true }));
    tag.position.set(1.42, 0, -4); tag.rotation.y = Math.PI / 2; g.add(tag);
    // engines and their blue-white Astrophage flame
    var fl = new T.Group(); fl.position.z = -12; g.add(fl); P.flame = fl;
    [[-0.8, 0], [0.8, 0], [0, 0.8], [0, -0.8]].forEach(function (p) {
      var e = mesh(new T.CylinderGeometry(0.5, 0.7, 1.2, 16), dark, p[0], p[1], -11.4); e.rotation.x = Math.PI / 2; g.add(e);
    });
    var fm = new T.MeshBasicMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.9, blending: T.AdditiveBlending, depthWrite: false });
    var cone = new T.Mesh(new T.ConeGeometry(1.6, 12, 20, 1, true), fm); cone.rotation.x = -Math.PI / 2; cone.position.z = -6; fl.add(cone);
    var fg = C.glowSprite("#cfe8ff", 14, 0.95); fl.add(fg); P.flameGlow = fg;
    // running lights
    P.blink = [];
    [[1.5, 0, 9], [-1.5, 0, 9], [0, 9.2, 3], [0, -9.2, 3]].forEach(function (q, k) { var l = C.glowSprite(k % 2 ? "#ff5a5a" : "#5aff8a", 1.4, 0.9); l.position.set(q[0], q[1], q[2]); g.add(l); P.blink.push(l); });
    g.userData = { parts: P, flame: fl };
    g.userData.tick = function (t, dt) { ring.rotation.z += dt * 0.25; P.blink.forEach(function (l, k) { l.material.opacity = (Math.sin(t * 3 + k * 1.7) > 0.6) ? 0.95 : 0.15; }); fl.scale.setScalar(1 + Math.sin(t * 30) * 0.04); };
    return g;
  }
  // the little lander that takes them down to Erid (and home again)
  function buildLander() {
    var g = new T.Group(), hull = std("#e8ecf2", { m: 0.5, r: 0.3 }), xen = std("#d8a860", { m: 0.3, r: 0.2, e: "#5a3a10", ei: 0.3 });
    var body = mesh(new T.CylinderGeometry(1.4, 2.2, 2.4, 20), hull, 0, 2.6, 0); g.add(body);
    g.add(mesh(new T.SphereGeometry(1.4, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), xen, 0, 3.8, 0));
    var win = mesh(new T.BoxGeometry(1.2, 0.5, 0.2), std("#ffe8a8", { e: "#ffc860", ei: 1.2 }), 0, 3.2, 1.6); win.rotation.x = -0.35; g.add(win);
    for (var i = 0; i < 4; i++) { var a = i * 1.57 + 0.78; var leg = mesh(new T.CylinderGeometry(0.08, 0.1, 2.4, 6), std("#9aa4b4", { m: 0.7 }), Math.cos(a) * 2.2, 1.0, Math.sin(a) * 2.2); leg.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); g.add(leg); g.add(mesh(new T.CylinderGeometry(0.4, 0.4, 0.1, 12), std("#9aa4b4", { m: 0.7 }), Math.cos(a) * 2.7, 0.05, Math.sin(a) * 2.7)); }
    g.add(mesh(new T.BoxGeometry(1.2, 0.1, 1.6), std("#5a6474", { m: 0.5 }), 0, 0.6, 2.4));   // ramp
    var fl = C.glowSprite("#bfe4ff", 4, 0); fl.position.y = 0.8; g.add(fl); g.userData.flame = fl;
    var thimble = new T.Mesh(new T.PlaneGeometry(2.4, 0.5), new T.MeshStandardMaterial({ map: C.textTex("THIMBLE", { w: 512, h: 110, size: 80, color: "#2a3a7a" }), transparent: true })); thimble.position.set(0, 2.4, 2.02); thimble.rotation.x = -0.32; g.add(thimble);
    return g;
  }

  // ======================================================================== Erid: song towers, crystals, the sound-sail boat
  // a crystal song tower: stacked stone rings and a crystal spire. setSong(k): 0 silent gray .. 1 singing
  function buildSongTower(h, o) {
    o = o || {}; h = h || 18;
    var g = new T.Group(), stone = std(o.stone || "#6a5a52", { r: 0.95, flat: true }), rings = [];
    var n = Math.round(h / 2.2);
    for (var i = 0; i < n; i++) {
      var r0 = 2.2 - i / n * 1.3;
      var ring = mesh(new T.CylinderGeometry(r0 * 0.92, r0, 1.9, 6), stone, 0, i * 2.1 + 0.95, 0); ring.rotation.y = i * 0.3; g.add(ring);
      var band = mesh(new T.CylinderGeometry(r0 * 0.94, r0 * 0.94, 0.18, 6), std(o.song || "#7af0d0", { e: o.song || "#7af0d0", ei: 0 }), 0, i * 2.1 + 1.95, 0); band.rotation.y = i * 0.3; g.add(band); rings.push(band);
    }
    var crys = new T.Group(); crys.position.y = n * 2.1; g.add(crys);
    var cm = std(o.crystal || "#bff0ff", { e: o.song || "#7af0d0", ei: 0, r: 0.08, m: 0.1, flat: true });
    var main = mesh(new T.OctahedronGeometry(1.3, 0), cm, 0, 1.6, 0); main.scale.set(0.8, 2, 0.8); crys.add(main);
    for (var c = 0; c < 5; c++) { var sm = mesh(new T.OctahedronGeometry(0.5, 0), cm, Math.cos(c * 1.26) * 0.9, 0.8, Math.sin(c * 1.26) * 0.9); sm.scale.set(0.6, 1.8, 0.6); sm.rotation.set(Math.sin(c) * 0.4, 0, Math.cos(c) * 0.4); crys.add(sm); }
    var crust = mesh(new T.IcosahedronGeometry(1.7, 1), std("#7a7a80", { r: 1, flat: true }), 0, 1.4, 0); crust.scale.set(1, 1.7, 1); crys.add(crust);
    var gl = C.glowSprite(o.song || "#7af0d0", 12, 0); gl.position.y = 1.6; crys.add(gl);
    var k = 0;
    g.userData = {
      rings: rings, crys: crys, crust: crust, glow: gl, top: n * 2.1 + 1.6, mat: cm,
      setSong: function (v) { k = v; rings.forEach(function (b, i) { b.material.emissiveIntensity = (v * rings.length > i ? 1.6 : 0); }); cm.emissiveIntensity = v * 1.6; gl.material.opacity = v * 0.75; crust.visible = v < 0.05; },
      song: function () { return k; },
    };
    return g;
  }
  // a crystal cluster for caves and shores
  function addCrystals(B, x, y, z, s, color, r) {
    var n = 3 + Math.floor(r() * 4);
    for (var i = 0; i < n; i++) {
      var h = s * (1 + r() * 2.2), a = r() * 6.28, tilt = r() * 0.6;
      B.add(new T.OctahedronGeometry(1, 0), V(x + Math.cos(a) * s * 0.4, y + h * 0.4, z + Math.sin(a) * s * 0.4), [Math.sin(a) * tilt, a, Math.cos(a) * tilt], [s * 0.35, h, s * 0.35], color);
    }
  }
  // the sound-sail boat: a long stone-and-xenonite hull, a mast, and a sail woven of glowing crystal threads
  function buildBoat() {
    var g = new T.Group(), P = {};
    var hullM = std("#5a4a42", { r: 0.8, flat: true }), xen = std("#d8a860", { m: 0.3, r: 0.25 });
    var hull = mesh(new T.CylinderGeometry(1.6, 1.0, 9, 10, 1, false, 0, Math.PI), hullM, 0, 0.6, 0); hull.rotation.set(Math.PI / 2, 0, Math.PI); g.add(hull);
    g.add(mesh(new T.BoxGeometry(3.0, 0.15, 8.6), xen, 0, 0.62, 0));
    var bow = mesh(new T.ConeGeometry(1.0, 2.2, 10, 1, false, 0, Math.PI), hullM, 0, 0.6, 5.6); bow.rotation.set(Math.PI / 2, 0, Math.PI); g.add(bow);
    g.add(mesh(new T.CylinderGeometry(0.12, 0.16, 9, 8), std("#3a3236"), 0, 5, -0.4));
    var tex = C.canvasTex(256, 256, function (c, w, h) {
      c.fillStyle = "rgba(120,230,210,0.28)"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(190,255,240,0.9)"; c.lineWidth = 2;
      for (var i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 16); c.lineTo(w, i * 16); c.stroke(); }
    });
    var sailM = new T.MeshStandardMaterial({ map: tex, transparent: true, side: T.DoubleSide, emissive: "#7af0d0", emissiveIntensity: 0.6, emissiveMap: tex, depthWrite: false });
    var sg = new T.PlaneGeometry(4.6, 6.4, 10, 10), sail = new T.Mesh(sg, sailM); sail.position.set(0, 5.4, 0.6); sail.rotation.y = Math.PI / 2; sail.castShadow = false; g.add(sail); P.sail = sail;
    var base = sg.attributes.position.array.slice();
    P.billow = function (k, t) { var a = sg.attributes.position; for (var i = 0; i < a.count; i++) { var x = base[i * 3], y = base[i * 3 + 1]; a.setZ(i, Math.sin((x / 4.6 + 0.5) * Math.PI) * (0.6 + k * 1.4) + Math.sin(t * 3 + y) * 0.06); } a.needsUpdate = true; sg.computeVertexNormals(); };
    P.billow(0.3, 0);
    var lamp = C.glowSprite("#7af0d0", 3, 0.7); lamp.position.set(0, 9.6, -0.4); g.add(lamp);
    g.userData = { parts: P, sailM: sailM };
    return g;
  }

  // ======================================================================== the roster: Tik joins the team; Rocky can leave his bubble on Erid
  var build0 = CAST.build;
  CAST.build = function () {
    var M = build0();
    M.tik = eridian("tik");
    return M;
  };
  // Rocky out of his bubble (on Erid he breathes his own air)
  CAST.bubble = function (rocky, on) {
    var P = rocky.userData.parts; if (!P.bubble) return;
    P.bubble.visible = !!on; P.body.scale.setScalar(on ? 0.72 : 1); P.body.position.y = on ? 0.47 : 0.58; rocky.userData.bodyY = P.body.position.y;
  };
  // on Erid (and in its caves and on its sea): the humans wear suits, Rocky leaves his bubble
  CAST.eridMode = function (on) {
    var M = window.GAME && GAME.M; if (!M) return;
    ["grace", "stratt", "voss"].forEach(function (id) { if (M[id]) suit(M[id], on); });
    var isla = window.__isla && __isla.isla && __isla.isla(); if (isla) suit(isla, on);
    if (M.rocky) CAST.bubble(M.rocky, !on);
  };

  var anim0 = CAST.animate;
  CAST.animate = function (o, dt) {
    if (o.userData && o.userData.kind === "hushwing") { animHush(o, dt); return; }
    anim0(o, dt);
  };

  // souvenir hats, one hidden in every chapter
  var SOUV = {
    yard: ["cowboy", "Desert Cowboy Hat", "the garage, behind the old radio"],
    gold: ["goggles", "Dish Tech Goggles", "Ben's toolbox at Goldstone"],
    train: ["antenna", "Astronaut Antennae", "the training center gift shop"],
    ship: ["space", "Space Helmet", "the Thimble's airlock locker"],
    land: ["lion", "Fierce Lion Hat", "Tik, who thinks it is a very fierce rock"],
    city: ["wizard", "Math Sorceress Hat", "the prize shelf at Tik's school"],
    council: ["goldcrown", "Council Crown", "Grandmother Granite, who has three"],
    caves: ["leafcrown", "Moss Crown", "the glowing moss by the Hushwing's nest"],
    sea: ["pilgrim", "Paper Sailor Hat", "Captain Tide's folded sea chart"],
    tower: ["laurel", "Harmony Laurel", "the top step of the Great Tower"],
    return: ["baker", "Baker's Hat", "the Thimble's little galley"],
    fair: ["flowercrown", "Flower Crown", "the science fair prize table"],
  };
  var byId = {}; Object.keys(SOUV).forEach(function (w) { byId[SOUV[w][0]] = w; });
  CAST.HATS.forEach(function (h) {
    var w = byId[h.id];
    if (w) { h.world = w; h.name = SOUV[w][1]; h.from = SOUV[w][2]; h.stars = 0; h.quest = false; }
    else { h.world = null; if (h.id === "jester") { h.name = "Jester's Hood"; h.stars = 60; h.from = "the team (earn 60 stars)"; } else if (h.quest || h.id) { h.stars = h.stars || 100; h.from = "earn " + (h.stars || 100) + " stars"; } }
  });

  CAST.eridian = eridian; CAST.suit = suit; CAST.buildHushwing = buildHushwing; CAST.buildDish = buildDish; CAST.buildStarship = buildStarship;
  CAST.buildLander = buildLander; CAST.buildSongTower = buildSongTower; CAST.addCrystals = addCrystals; CAST.buildBoat = buildBoat; CAST.ERIDIANS = ERIDIANS;
})();
