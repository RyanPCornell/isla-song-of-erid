// ============================================================================
//  ISLA AND THE SONG OF ERID: THE CUTSCENES
//  Thirteen animated story scenes, staged in the real chapter worlds and in
//  deep space ("space"). On Erid, the scenes are lit by echo-vision pulses.
//  A small effects kit (FX) adds billowing smoke and exhaust, camera shake,
//  screen flashes, a dolly zoom and a real photograph taken in the scene.
// ============================================================================
(function () {
  var C = CORE, T = THREE, K = KIT, V = function (x, y, z) { return new T.Vector3(x || 0, y || 0, z || 0); };
  var cam = C.camera, U = 3.6, D = 4.5;
  function W(id) { return KIT.get(id); }
  function O(id) { return KIT.get(id).objs; }
  function M() { return GAME.M; }
  function who(id) { return id === "isla" ? GAME.isla : M()[id]; }
  function mode(id, m) { var f = who(id); if (f) f.userData.mode = m; }
  function faceTo(f, x, z) { f.rotation.y = Math.atan2(x - f.position.x, z - f.position.z); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function once(o, key, fn) { if (!o[key]) { o[key] = 1; fn(); } }

  // ======================================================================== the effects kit
  var FX = (function () {
    var parts = [], emitters = [], extras = [], quake = 0, baseFov = null, flashEl = null;
    function flash(color, sec, peak) {
      if (!flashEl) { flashEl = document.createElement("div"); flashEl.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:40;opacity:0"; document.body.appendChild(flashEl); }
      flashEl.style.background = color || "#ffffff"; flashEl.style.transition = "none"; flashEl.style.opacity = peak == null ? 1 : peak;
      void flashEl.offsetWidth; flashEl.style.transition = "opacity " + (sec || 0.8) + "s ease-out"; flashEl.style.opacity = 0;
    }
    // one puff of smoke (or, with add:true, a glowing spark of light)
    function puff(scene, at, o) {
      if (parts.length > (C.Q.high ? 560 : 320)) return;
      var col = new T.Color(o.color || "#d8d8dc");
      var m = new T.SpriteMaterial({ map: o.add ? C.glowTex : C.smokeTex, color: col.clone(), transparent: true, depthWrite: false, opacity: 0, blending: o.add ? T.AdditiveBlending : T.NormalBlending, fog: !o.nofog });
      m.rotation = Math.random() * 6.28;
      var s = new T.Sprite(m), g0 = o.size || 2; s.position.copy(at); s.scale.set(g0, g0, 1); scene.add(s);
      parts.push({ s: s, v: (o.v || V()).clone(), life: (o.life || 3) * rnd(0.8, 1.2), t: 0, g0: g0, g1: o.grow || g0 * 3, op: o.op == null ? 0.7 : o.op,
        spin: rnd(-0.4, 0.4), drag: o.drag == null ? 0.5 : o.drag, rise: o.rise || 0, scene: scene, c0: col, c1: o.fadeTo ? new T.Color(o.fadeTo) : null });
    }
    function emit(scene, rate, fn) { var e = { scene: scene, rate: rate, acc: 0, fn: fn, on: true }; emitters.push(e); return e; }
    function tick(dt) {
      emitters.forEach(function (e) { if (!e.on) return; e.acc += dt * e.rate; var n = 0; while (e.acc >= 1 && n++ < 24) { e.acc -= 1; var o = e.fn(); if (o) puff(e.scene, o.at, o); } });
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.t += dt; var k = p.t / p.life;
        if (k >= 1) { p.scene.remove(p.s); p.s.material.dispose(); parts.splice(i, 1); continue; }
        p.v.multiplyScalar(Math.max(0, 1 - p.drag * dt)); p.v.y += p.rise * dt; p.s.position.addScaledVector(p.v, dt);
        var g = p.g0 + (p.g1 - p.g0) * (1 - Math.pow(1 - k, 2.2)); p.s.scale.set(g, g, 1);
        p.s.material.opacity = p.op * (k < 0.08 ? k / 0.08 : Math.pow(1 - (k - 0.08) / 0.92, 1.4));
        p.s.material.rotation += p.spin * dt;
        if (p.c1) p.s.material.color.copy(p.c0).lerp(p.c1, Math.min(1, k * 1.6));
      }
      extras.forEach(function (f) { if (f.parent && f.visible) CAST.animate(f, dt); });
    }
    function applyShake() {
      if (quake > 0.001) { cam.position.x += rnd(-0.5, 0.5) * quake; cam.position.y += rnd(-0.5, 0.5) * quake; cam.position.z += rnd(-0.5, 0.5) * quake * 0.5; cam.rotation.z += rnd(-0.5, 0.5) * quake * 0.04; }
      quake = 0;
    }
    function fov(f) { if (baseFov == null) baseFov = cam.fov; cam.fov = f == null ? baseFov : f; cam.updateProjectionMatrix(); if (f == null) baseFov = null; }
    function clear() { parts.forEach(function (p) { p.scene.remove(p.s); p.s.material.dispose(); }); parts = []; emitters = []; quake = 0; }
    return { flash: flash, puff: puff, emit: emit, tick: tick, clear: clear, fov: fov, applyShake: applyShake, shake: function (a) { quake = Math.max(quake, a); },
      stop: function () { emitters.forEach(function (e) { e.on = false; }); }, extra: function (f) { if (extras.indexOf(f) < 0) extras.push(f); return f; } };
  })();
  window.FX = FX;
  var tick0 = CINE.tick, play0 = CINE.play;
  CINE.tick = function (dt) { tick0(dt); if (CINE.state.active) { FX.tick(dt); FX.applyShake(); } };
  CINE.play = function (n) { FX.clear(); return play0(n).then(function () { FX.clear(); FX.fov(null); if (GAME.isla) GAME.isla.visible = true; if (FX._restore) { FX._restore.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); FX._restore = null; } }); };
  function onEnd(fn) { (FX._restore = FX._restore || []).push(fn); }

  // camera helpers
  function orbit(c, r, h, a0, a1, look) { return function (k) { var a = C.lerp(a0, a1, k); cam.position.set(c.x + Math.sin(a) * r, c.y + h, c.z + Math.cos(a) * r); cam.lookAt(look || c); }; }
  function chase(obj, off, lookOff) { var t = V(); return function () { cam.position.copy(obj.position).add(off); t.copy(obj.position).add(lookOff || V()); cam.lookAt(t); }; }
  function labelUp(scene, text, at, color, w) { K.flashLabel(scene, text, at, color, w); }

  // a photograph, really taken in the scene
  function snapshot(scene) {
    var R = C.renderer, rt = new T.WebGLRenderTarget(512, 512); rt.texture.encoding = T.sRGBEncoding;
    var a = cam.aspect; cam.aspect = 1; cam.updateProjectionMatrix();
    var old = R.getRenderTarget(); R.setRenderTarget(rt); R.render(scene, cam); R.setRenderTarget(old);
    cam.aspect = a; cam.updateProjectionMatrix(); return rt;
  }
  function polaroid(rt) {
    var g = new T.Group();
    var frame = new T.Mesh(new T.PlaneGeometry(1, 1.2), new T.MeshBasicMaterial({ color: "#f6f3ea", toneMapped: false, fog: false, depthTest: false, transparent: true }));
    var img = new T.Mesh(new T.PlaneGeometry(0.86, 0.86), new T.MeshBasicMaterial({ map: rt.texture, color: "#000000", toneMapped: false, fog: false, depthTest: false, transparent: true }));
    img.position.set(0, 0.09, 0.002); frame.renderOrder = 50; img.renderOrder = 51; g.add(frame); g.add(img); g.userData.img = img; g.userData.frame = frame;
    return g;
  }

  // ======================================================================== props the cutscenes need
  var mesh = C.mesh, std = C.std;
  var PAR = null;
  function parents() {
    if (!PAR) PAR = {
      mom: FX.extra(TEAM.buildPerson({ hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 })),
      dad: FX.extra(TEAM.buildPerson({ hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a", scale: 1.25 })),
    };
    FX.extra(PAR.mom); FX.extra(PAR.dad);
    return PAR;
  }
  function putX(f, scene, x, y, z, face, m) { scene.add(f); f.visible = true; f.position.set(x, y, z); f.rotation.set(0, face || 0, 0); f.userData.mode = m || "idle"; return f; }
  var AIDES = null;
  function aides() {
    if (AIDES) { AIDES.forEach(FX.extra); return AIDES; }
    AIDES = [];
    for (var i = 0; i < 8; i++) {
      var a = TEAM.buildPerson({ hair: ["messy", "long", "bun", "messy", "poofy", "long", "messy", "bun"][i], hairColor: ["#2a1a14", "#1a1210", "#6a4a2a", "#c8a46a", "#1a1210", "#8a5a2a", "#3a2a1a", "#2a1a14"][i],
        top: "#26304a", bottom: "#26304a", skin: ["#f0d0b0", "#a8704a", "#e0b08a", "#c8946a", "#7a4a2a", "#f0d0b0", "#d8a47a", "#a8704a"][i], eyes: "#2a1a10", scale: 1.1 + (i % 3) * 0.04 });
      var clip = new T.Group(); clip.add(mesh(new T.BoxGeometry(0.28, 0.36, 0.03), std(i === 5 ? "#f4f0e8" : "#8a6a4a"))); clip.add(mesh(new T.BoxGeometry(0.24, 0.3, 0.01), std("#ffffff"), 0, -0.01, 0.02));
      if (i === 5) { clip = new T.Group(); clip.add(mesh(new T.CylinderGeometry(0.08, 0.065, 0.2, 14), std("#f4f0e8"))); clip.add(mesh(new T.CylinderGeometry(0.075, 0.075, 0.01, 14), std("#5a3a22"), 0, 0.1, 0)); a.userData.coffee = clip; }
      clip.position.set(0.22, 0.62, 0.22); a.add(clip);
      AIDES.push(FX.extra(a));
    }
    return AIDES;
  }
  function umbrella(color) {
    var g = new T.Group();
    var can = mesh(new T.ConeGeometry(0.85, 0.42, 14, 1, true), std(color, { side: T.DoubleSide, r: 0.5 }), 0, 2.05, 0); g.add(can);
    g.add(mesh(new T.CylinderGeometry(0.02, 0.02, 1.4, 6), std("#2a2a2e"), 0, 1.4, 0));
    g.position.set(0.22, 0, 0.08); return g;
  }
  function folder() {
    var g = K.picture(0.42, 0.3, 256, 184, function (c, w, h) {
      c.fillStyle = "#8a8a90"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c82a2a"; c.lineWidth = 7; c.strokeRect(22, 56, w - 44, 70);
      c.fillStyle = "#c82a2a"; c.font = "800 38px Fredoka, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TOP SECRET", w / 2, 92);
    }, { double: true });
    g.position.set(0.24, 0.62, 0.22); g.rotation.set(-0.5, 0, 0.12); return g;
  }
  function envelope() {
    var g = K.picture(0.6, 0.4, 256, 172, function (c, w, h) {
      c.fillStyle = "#fbf6e8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#e0d4b8"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(w / 2, h * 0.55); c.lineTo(w, 0); c.stroke();
      c.fillStyle = "#1a2a5a"; c.font = "800 34px Fredoka, sans-serif"; c.textAlign = "center"; c.fillText("JPL", w / 2, h - 26);
      c.fillStyle = "#b8282a"; c.beginPath(); c.arc(w / 2, h * 0.55, 15, 0, 6.3); c.fill();
    }, { double: true, glow: true });
    return g;
  }
  function phone() { var g = new T.Group(); g.add(mesh(new T.BoxGeometry(0.07, 0.16, 0.03), std("#1a1a1e"))); g.position.set(0.2, 1.08, 0.1); return g; }
  var HELI = null;
  function heli() {
    if (HELI) return HELI;
    var g = new T.Group(), body = std("#e8ecf2", { m: 0.3, r: 0.35 }), red = std("#c83a3a");
    var b = mesh(C.sphere(1, 24, 16), body, 0, 0, 0); b.scale.set(1, 0.85, 1.5); g.add(b);
    var win = mesh(C.sphere(0.8, 20, 12), std("#1a2a4a", { m: 0.7, r: 0.1 }), 0, 0.15, 0.75); win.scale.set(0.95, 0.7, 0.8); g.add(win);
    (function (o) { o.rotation.x = Math.PI / 2; g.add(o); })(mesh(new T.CylinderGeometry(0.16, 0.26, 3.4, 10), body, 0, 0.2, -2.4));
    g.add(mesh(new T.BoxGeometry(0.08, 0.9, 0.5), red, 0, 0.55, -4));
    [-0.6, 0.6].forEach(function (x) { g.add(mesh(new T.BoxGeometry(0.08, 0.08, 2.4), std("#3a3a42"), x, -1.0, 0)); g.add(mesh(new T.BoxGeometry(0.05, 0.4, 0.05), std("#3a3a42"), x, -0.8, 0.5)); });
    g.add(mesh(new T.BoxGeometry(2.4, 0.06, 0.08), red, 0, -0.1, 0));
    var rot = new T.Group(); rot.position.y = 0.95; g.add(rot);
    rot.add(mesh(new T.BoxGeometry(7, 0.03, 0.22), std("#2a2a2e"))); rot.add(mesh(new T.BoxGeometry(0.22, 0.03, 7), std("#2a2a2e")));
    var tail = new T.Group(); tail.position.set(0.12, 0.55, -4); g.add(tail); tail.add(mesh(new T.BoxGeometry(0.02, 1.2, 0.12), std("#2a2a2e")));
    var blink = C.glowSprite("#ff3a3a", 0.9, 0.9); blink.position.set(0, -0.7, 0); g.add(blink);
    var beam = C.glowSprite("#ffffff", 1.6, 0.8); beam.position.set(0, -0.3, 1.4); g.add(beam);
    g.userData = { rot: rot, tail: tail, blink: blink };
    HELI = g; return g;
  }
  // the moon gets the lunar base's white domes, on the side the shuttle sees
  var domed = false;
  function moonDomes() {
    if (domed) return; domed = true;
    var mn = O("space").moon, dir = V(-0.6, 0.02, 0.8).normalize();
    for (var i = 0; i < 6; i++) {
      var d = dir.clone().add(V(rnd(-0.12, 0.12), rnd(-0.1, 0.1), rnd(-0.1, 0.1))).normalize();
      var dm = mesh(new T.SphereGeometry(0.6 + (i % 3) * 0.3, 16, 8, 0, 6.28, 0, Math.PI / 2), std("#f4f6fa", { e: "#a8c8ff", ei: 0.25 }), 0, 0, 0);
      dm.position.copy(d.clone().multiplyScalar(15.9)); dm.quaternion.setFromUnitVectors(V(0, 1, 0), d); mn.add(dm);
      var gl = C.glowSprite("#cfe0ff", 1.4, 0.7); gl.position.copy(d.clone().multiplyScalar(16.6)); mn.add(gl);
    }
  }

  // ======================================================================== props for the Song of Erid
  var SPX = null;
  function spaceProps() {
    if (SPX) return SPX;
    var s = O("space"), sc = W("space").scene;
    var ship = CAST.buildStarship(); ship.visible = false; sc.add(ship);
    var eTex = K.paint(512, 256, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d8a878"); gr.addColorStop(0.5, "#b07848"); gr.addColorStop(1, "#7a4a30"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (var k = 0; k < 60; k++) { g.fillStyle = "rgba(255,230,190," + (0.05 + Math.random() * 0.18) + ")"; g.fillRect(0, Math.random() * h, w, 2 + Math.random() * 10); } });
    var erid = new T.Mesh(new T.SphereGeometry(70, 64, 40), new T.MeshStandardMaterial({ map: eTex, roughness: 0.8, emissive: "#3a1a08", emissiveIntensity: 0.45 })); erid.visible = false; sc.add(erid);
    var haze = new T.Mesh(new T.SphereGeometry(74, 48, 32), new T.MeshBasicMaterial({ color: "#ffb070", transparent: true, opacity: 0.2, blending: T.AdditiveBlending, side: T.BackSide, depthWrite: false })); erid.add(haze);
    var star = C.glowSprite("#ffb060", 60, 0.95); star.visible = false; sc.add(star);
    var probe = CAST.buildProbe("#ffd36b"); probe.visible = false; sc.add(probe);
    W("space").ticks.push(function (t, dt) { if (ship.visible) ship.userData.tick(t, dt); if (erid.visible) erid.rotation.y += dt * 0.02; });
    SPX = { ship: ship, erid: erid, star: star, probe: probe };
    return SPX;
  }
  function spaceReset() { var s = O("space"), p = spaceProps(); [p.ship, p.erid, p.star, p.probe, s.shuttle, s.rocket, s.aeolus].forEach(function (o) { o.visible = false; }); s.earth.visible = true; s.atmo.visible = true; s.moon.visible = true; s.sun.visible = true; }
  function note(scene, at, col, up) {
    var n = C.letterSprite(["♪", "♫", "♩"][Math.floor(Math.random() * 3)], col || "#9af0ff", 0.9); n.position.copy(at); scene.add(n);
    var v = V(rnd(-1, 1), up || 2.2, rnd(-1, 1)), t = 0;
    C.tween(2.4, function (k) { n.position.addScaledVector(v, 0.016); n.material.opacity = 1 - k; }, function () { scene.remove(n); });
  }
  function pulse(p, col, pw, life) { ECHO.pulse(p, col || "#7af0d0", { life: life || 3.2, power: pw || 1.4 }); }
  var LANDER = null;
  function getLander(scene) { if (!LANDER) LANDER = CAST.buildLander(); scene.add(LANDER); LANDER.visible = true; LANDER.scale.setScalar(1); return LANDER; }
  function dust(scene, at, n, col) { for (var i = 0; i < n; i++) FX.puff(scene, at.clone().add(V(rnd(-2, 2), 0.3, rnd(-2, 2))), { v: V(rnd(-5, 5), rnd(0.4, 1.5), rnd(-5, 5)), size: 1.4, grow: 6, life: 3.4, color: col || "#c8a080", op: 0.55, drag: 0.8 }); }
  function suits(on) { CAST.eridMode(on); }

  // ======================================================================== 1. Rocky Goes Home (new game)
  CINE.def("intro", function (h) {
    var Y = h.env("yard"), S = h.env("space");
    var L;
    return [
      // March: Rocky's ship lifts off from the backyard, a roar and a cloud of steam
      { env: Y, dur: 11, cap: 0, music: "goodbye", start: function () { var w = W("yard"), s = w.scene, o = O("yard"); w.sets.yard.enter(); o.setTime("dusk"); o.dish.visible = false; onEnd(function () { o.dish.visible = true; });
          suits(false); h.actors(s, 0, 0, 7, Math.PI, "idle", []); var P = parents(); putX(P.mom, s, -1.6, 0, 7.6, Math.PI, "idle"); putX(P.dad, s, 1.6, 0, 7.8, Math.PI, "idle");
          onEnd(function () { [P.mom, P.dad].forEach(function (p) { if (p.parent) p.parent.remove(p); }); });
          L = getLander(s); L.position.set(4, 0, -2); L.rotation.y = 0.4; L.userData.flame.material.opacity = 0; onEnd(function () { if (L.parent) L.parent.remove(L); });
          var r = h.put("rocky", s, 4, 0, 1.6, Math.PI, "idle"); },
        update: function (k, dt) { var s = W("yard").scene, I = GAME.isla;
          if (k > 0.12) once(this, "_w", function () { mode("isla", "wave"); M().rocky.visible = false; AUDIO.sfx("engine"); });
          if (k > 0.2) { var q = (k - 0.2) / 0.8; L.position.y = Math.pow(q, 2.2) * 60; L.userData.flame.material.opacity = 0.9; FX.shake(0.12 * (1 - q));
            if (Math.random() < 0.8) FX.puff(s, V(4 + rnd(-1, 1), 0.4, -2 + rnd(-1, 1)), { v: V(rnd(-6, 6), rnd(0.5, 2), rnd(-6, 6)), size: 2, grow: 8, life: 4, color: "#f0e8e0", op: 0.6, drag: 0.7 });
            if (Math.random() < 0.6) FX.puff(s, L.position.clone(), { v: V(rnd(-1, 1), -4, rnd(-1, 1)), size: 1, grow: 4, life: 2, color: "#ffe0b0", op: 0.5, add: true }); } },
        cam: h.cm([-2.5, 1.2, 12], [-3, 2.4, 13.5], [2, 2.4, 0], [4, 14, -2]) },
      // the sun bright again, the cactus blooming
      { env: Y, dur: 8, cap: 1, music: "home", start: function () { var o = O("yard"); o.setTime("day"); if (L.parent) L.parent.remove(L); GAME.isla.visible = true; mode("isla", "cheer"); },
        cam: function (k) { var a = -0.6 + k * 1.2; cam.position.set(Math.sin(a) * 18, 6 + k * 2, 4 + Math.cos(a) * 18); cam.lookAt(0, 1, 2); } },
      // far beyond Jupiter: a little probe from Erid, singing the whole way
      { env: S, dur: 10, cap: 2, music: "erid", start: function () { spaceReset(); var p = spaceProps(), s = O("space"); s.earth.visible = false; s.atmo.visible = false; s.moon.visible = false; p.probe.visible = true; p.probe.position.set(30, 10, 0); p.probe.userData.flame.material.opacity = 0.8; },
        update: function (k, dt) { var p = spaceProps(); p.probe.position.set(30 - k * 30, 10 - k * 4, -k * 40); p.probe.lookAt(-260, 40, -420); this._t = (this._t || 0) + dt; if (this._t > 0.5) { this._t = 0; note(W("space").scene, p.probe.position.clone(), ["#9af0ff", "#ffd36b", "#ff9ad0"][Math.floor(rnd(0, 3))], 1.4); AUDIO.sfx("chord", [[62, 66, 69], [64, 68, 71], [59, 62, 66]][Math.floor(rnd(0, 3))]); } },
        cam: function (k) { var p = spaceProps().probe.position; cam.position.set(p.x + 6 - k * 3, p.y + 2, p.z + 8 + k * 4); cam.lookAt(p.x - 6, p.y, p.z - 10); } },
      // and in Scottsdale, a girl with a backyard full of radio parts
      { env: Y, dur: 9, cap: 3, music: "title", start: function () { var s = W("yard").scene, o = O("yard"); o.setTime("night"); o.dish.visible = true; h.actors(s, -7, 0, -9.2, Math.PI, "idle", []); mode("isla", "idle"); },
        cam: h.cm([-2.6, 2.3, -9.4], [-4.0, 1.8, -10.0], [-7, 1.3, -10.2], [-7, 1.15, -10.6]) },
    ];
  });

  // ======================================================================== 2. A Song in the Static (end of chapter 1)
  CINE.def("static", function (h) {
    var Y = h.env("yard"), hl = null;
    return [
      { env: Y, dur: 9, cap: 0, music: "erid", start: function () { var w = W("yard"), o = O("yard"); w.sets.yard.enter(); o.setTime("night"); o.partsA.forEach(function (p) { p.visible = true; p.scale.copy(p.userData.s0 || V(1, 1, 1)); });
          o.yaw.rotation.y = 0.6; o.tilt.rotation.x = -0.25; h.actors(w.scene, 0, 0, 5, Math.PI, "idle", ["grace"]); },
        update: function (k) { var o = O("yard"); o.yaw.rotation.y = C.lerp(0.6, -1.2, C.ease(k)); o.tilt.rotation.x = C.lerp(-0.25, -1.05, C.ease(k)); if (k > 0.85) once(this, "_h", function () { AUDIO.sfx("hum"); }); },
        cam: h.cm([12, 0.8, 8], [10, 1.4, 6], [4, 3, -1], [4, 4.6, -2]) },
      { env: Y, dur: 10, cap: 1, start: function () { var o = O("yard"); o.dishGlow.material.opacity = 0.8; },
        update: function (k, dt) { var o = O("yard"), s = W("yard").scene; this._t = (this._t || 0) + dt;
          if (this._t > 0.7) { this._t = 0; var p = V(); o.dishGlow.getWorldPosition(p); note(s, p, ["#9af0ff", "#ffd36b", "#ff9ad0", "#c8a8ff"][Math.floor(rnd(0, 4))], 1.8); AUDIO.sfx("chord", [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74]][Math.floor(k * 5) % 5]); } },
        end: function () { O("yard").dishGlow.material.opacity = 0; },
        cam: function (k) { var a = 0.3 + k * 1.4; cam.position.set(4 + Math.sin(a) * 7, 2 + k * 3, -1 + Math.cos(a) * 7); cam.lookAt(4, 4 + k * 2, -2); } },
      // a helicopter lands in the cul-de-sac
      { env: Y, dur: 10, cap: 2, music: "show", start: function () { var s = W("yard").scene, P = parents(); hl = heli(); s.add(hl); hl.position.set(-30, 30, 30); hl.rotation.y = 2.2; onEnd(function () { if (hl.parent) hl.parent.remove(hl); });
          h.actors(s, 0, 0, 4, 0, "idle", []); putX(P.mom, s, -1.5, 0, 3.4, 0, "idle"); putX(P.dad, s, 1.5, 0, 3.6, 0, "idle"); onEnd(function () { [P.mom, P.dad].forEach(function (p) { if (p.parent) p.parent.remove(p); }); }); AUDIO.sfx("engine"); },
        update: function (k, dt) { var s = W("yard").scene, q = C.easeOut(Math.min(1, k / 0.7)); hl.position.set(C.lerp(-30, 0, q), C.lerp(30, 1.1, q), C.lerp(30, 11, q)); hl.userData.rot.rotation.y += dt * 30; hl.userData.blink.material.opacity = Math.sin(k * 60) > 0 ? 0.9 : 0.1;
          if (k > 0.5 && Math.random() < 0.7) FX.puff(s, V(rnd(-4, 4), 0.3, 11 + rnd(-4, 4)), { v: V(rnd(-5, 5), 0.6, rnd(-5, 5)), size: 1.2, grow: 5, life: 2.4, color: "#c8a888", op: 0.5 });
          if (k > 0.3) { var P = parents(); [GAME.isla, P.mom, P.dad].forEach(function (p) { faceTo(p, hl.position.x, hl.position.z); }); }
          FX.shake(0.04); },
        cam: h.cm([6, 1.3, -2], [7, 1.6, -3], [0, 3, 10], [0, 1.6, 10]) },
    ];
  });

  // ======================================================================== 3. The Message (end of chapter 2)
  CINE.def("message", function (h) {
    var G = h.env("gold"), E = h.env("erid");
    var DAWN = { top: "#2a3a7a", mid: "#e89a7a", bot: "#ffd8a8", stars: 0.3, hemi: 0.6, hemiC: "#ffd8c0", sunI: 0.9, sunC: "#ffb890", fog: "#8a6a7a", sunSize: 1.2 };
    var NIGHT = { top: "#04061a", mid: "#141a3c", bot: "#3a2a4a", stars: 2.2, hemi: 0.5, hemiC: "#8a9ae8", sunI: 0.75, sunC: "#b8c8ff", fog: "#1a1c34", sunSize: 0 };
    return [
      { env: G, dur: 10, cap: 0, music: "goodbye", start: function () { var w = W("gold"), o = O("gold"); w.sets.gold.enter(); K.retime(w, DAWN); onEnd(function () { K.retime(w, NIGHT); }); o.drawScreen("msg", 12);
          h.actors(w.scene, 4, 0, -6, -Math.PI / 2, "idle", ["grace", "stratt"]); },
        update: function (k, dt) { this._t = (this._t || 0) + dt; if (this._t > 1.1) { this._t = 0; AUDIO.sfx("chord", [[57, 61, 64], [59, 62, 66], [62, 66, 69]][Math.floor(rnd(0, 3))]); } },
        cam: h.cm([-14, 3, 6], [-8, 9, 14], [6, 4, -8], [0, 14, -40]) },
      // Erid: a world seen by sound; the towers carry the songs
      { env: E, dur: 11, cap: 1, music: "erid", start: function () { var w = W("erid"); w.sets.land.enter(); h.actors(w.scene, 0, 0, 200, 0, "idle", []); GAME.isla.visible = false; },
        update: function (k, dt) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { this._t = 0; var f = O("erid").farTowers[Math.floor(rnd(0, 9))]; f.userData.setSong(1); pulse(f.position.clone().add(V(0, f.userData.top, 0)), ["#ffb060", "#7af0d0", "#c8a8ff"][Math.floor(rnd(0, 3))], 1.2, 7); } },
        end: function () { O("erid").farTowers.forEach(function (f, i) { f.userData.setSong(i % 3 === 0 ? 1 : 0); }); },
        cam: function (k) { var a = k * 1.4; cam.position.set(Math.sin(a) * 40, 16 + k * 10, Math.cos(a) * 40); cam.lookAt(0, 6, 0); } },
      // one by one, the towers had gone gray and quiet
      { env: E, dur: 9, cap: 2, start: function () { O("erid").farTowers.forEach(function (f) { f.userData.setSong(1); }); },
        update: function (k) { O("erid").farTowers.forEach(function (f, i) { if (k > 0.1 + i * 0.08) f.userData.setSong(i % 3 === 0 ? 1 : 0); }); },
        end: function () { O("erid").farTowers.forEach(function (f, i) { f.userData.setSong(i % 3 === 0 ? 1 : 0); }); },
        cam: h.cm([10, 3, 30], [4, 6, 40], [40, 20, -60], [-30, 20, -70]) },
      // "We have a ship."
      { env: G, dur: 8, cap: 3, music: "show", start: function () { var w = W("gold"); suits(false); h.actors(w.scene, 4, 0, -6, -Math.PI / 2, "idle", ["grace"]); h.put("stratt", w.scene, 2.2, 0, -4.4, 2.3, "idle"); },
        cam: h.cm([1.2, 1.7, 0.6], [1.6, 1.6, -0.4], [2.8, 1.3, -5], [3, 1.3, -5.2]) },
    ];
  });

  // ======================================================================== 4. Liftoff (end of chapter 3)
  CINE.def("liftoff", function (h) {
    var G = h.env("gold"), S = h.env("space"), sh = null;
    var DAY = { top: "#3a7ae8", mid: "#a8c8f0", bot: "#ffe8c8", stars: 0, hemi: 0.5, hemiC: "#fff4e0", sunI: 0.95, sunC: "#fff0d4", fog: "#e8d8c0", sunSize: 1 };
    var NIGHT = { top: "#04061a", mid: "#141a3c", bot: "#3a2a4a", stars: 2.2, hemi: 0.5, hemiC: "#8a9ae8", sunI: 0.75, sunC: "#b8c8ff", fog: "#1a1c34", sunSize: 0 };
    return [
      // the shuttle roars up on a column of fire (a launch pad in the Mojave)
      { env: G, dur: 11, cap: 0, music: "action", start: function () { var w = W("gold"), s = w.scene; w.sets.gold.enter(); K.retime(w, DAY); onEnd(function () { K.retime(w, NIGHT); });
          sh = this._sh || (this._sh = CAST.buildShuttle()); s.add(sh); sh.rotation.set(-Math.PI / 2, 0, 0); sh.position.set(30, 4, -52); sh.scale.setScalar(1.6); sh.userData.flame.visible = false; onEnd(function () { if (sh.parent) sh.parent.remove(sh); });
          h.actors(s, 0, 0, 12, Math.PI, "idle", ["grace", "stratt", "voss"]); GAME.isla.visible = false; AUDIO.sfx("rumble"); },
        update: function (k, dt) { var s = W("gold").scene;
          if (k > 0.15) once(this, "_ig", function () { sh.userData.flame.visible = true; AUDIO.sfx("launch"); FX.flash("#fff0c8", 0.8, 0.5); });
          if (k > 0.15) { var q = (k - 0.15) / 0.85; sh.position.y = 4 + Math.pow(q, 2) * 120; FX.shake(0.35 * (1 - q * 0.6));
            for (var n = 0; n < 3; n++) FX.puff(s, V(30 + rnd(-2, 2), 1, -52 + rnd(-2, 2)), { v: V(rnd(-14, 14), rnd(0, 3), rnd(-14, 14)), size: 3, grow: 14, life: 5, color: "#f4ece4", op: 0.7, drag: 0.6 });
            FX.puff(s, sh.position.clone().add(V(0, -4, 0)), { v: V(rnd(-1, 1), -6, rnd(-1, 1)), size: 2, grow: 6, life: 2.2, color: "#ffd8a0", op: 0.7, add: true });
            FX.puff(s, sh.position.clone().add(V(0, -6, 0)), { v: V(rnd(-1, 1), -1, rnd(-1, 1)), size: 2.4, grow: 9, life: 6, color: "#e8e4e0", op: 0.5, drag: 0.3 }); } },
        cam: function (k) { cam.position.set(-4, 2 + k * 3, 8); cam.lookAt(30, 8 + Math.max(0, k - 0.15) * 70, -52); } },
      // in orbit, the Thimble is waiting
      { env: S, dur: 10, cap: 1, music: "space", start: function () { spaceReset(); var p = spaceProps(); p.ship.visible = true; p.ship.position.set(0, 4, -20); p.ship.rotation.set(0, 0.4, 0); p.ship.userData.flame.visible = false;
          var s = O("space"); s.shuttle.visible = true; s.shuttle.position.set(14, 6, 6); s.shuttle.rotation.set(0, -2.4, 0); s.shuttle.scale.setScalar(0.5); },
        update: function (k) { var s = O("space"); s.shuttle.position.set(C.lerp(14, 4, k), C.lerp(6, 4.6, k), C.lerp(6, -4, k)); },
        cam: function (k) { var a = 0.8 + k * 1.2; cam.position.set(Math.sin(a) * 34, 12 - k * 4, -20 + Math.cos(a) * 34); cam.lookAt(0, 2, -20); } },
      // the engines light, brighter than the sun; Earth falls away
      { env: S, dur: 10, cap: 2, start: function () { var p = spaceProps(), s = O("space"); s.shuttle.visible = false; p.ship.userData.flame.visible = true; p.ship.userData.parts.flameGlow.material.opacity = 0; },
        update: function (k) { var p = spaceProps(); if (k > 0.15) once(this, "_f", function () { FX.flash("#e8f4ff", 1.2, 0.9); AUDIO.sfx("ignite"); p.ship.userData.parts.flameGlow.material.opacity = 0.4; }); if (k > 0.15) { var q = (k - 0.15) / 0.85; p.ship.position.z = -20 - q * q * 400; FX.shake(0.15 * (1 - q)); } },
        cam: function (k) { var p = spaceProps().ship.position; cam.position.set(18, -2 + k * 30, 40 + k * 20); cam.lookAt(p.x * 0.5, k * 10, Math.max(p.z, -200) * 0.6); } },
    ];
  });

  // ======================================================================== 4b. The Wormhole (end of chapter 4)
  // Near the Moon, twelve Xenonite beacons play Rocky's chord; space folds into a
  // glowing sphere; the Thimble dives in, rides a tunnel of colour and sound, and
  // bursts out of a second sphere beside Erid.
  var WH = null;
  function whProps() {
    if (WH) return WH;
    var sc = W("space").scene;
    var sph = WORMHOLE.sphere(24); sph.visible = false; sc.add(sph);
    var tun = WORMHOLE.tunnel(V(4000, 0, 0), 1800, 22); tun.visible = false; sc.add(tun);
    var cols = ["#ffb060", "#7af0d0", "#c8a8ff", "#ff9ad0", "#ffe68a", "#9af0ff"];
    var beacons = [], beams = [];
    for (var i = 0; i < 12; i++) { var b = WORMHOLE.beacon(cols[i % 6]); b.visible = false; sc.add(b); beacons.push(b);
      var bm = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 1, 6, 1, true), new T.MeshBasicMaterial({ color: cols[i % 6], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); bm.visible = false; sc.add(bm); beams.push(bm); }
    var seed = C.glowSprite("#ffe8c8", 4, 0); seed.visible = false; sc.add(seed);
    W("space").ticks.push(function (t, dt) { if (sph.visible) sph.userData.tick(t, dt, cam.position); if (tun.visible) tun.userData.tick(t, dt); beacons.forEach(function (b, k) { if (b.visible) b.rotation.y += dt * (0.8 + k * 0.05); }); });
    WH = { sph: sph, tun: tun, beacons: beacons, beams: beams, seed: seed, cols: cols };
    return WH;
  }
  function whHide() { var w = whProps(); w.sph.visible = false; w.tun.visible = false; w.seed.visible = false; w.beacons.forEach(function (b) { b.visible = false; }); w.beams.forEach(function (b) { b.visible = false; }); }
  function beam(m, a, b, op) { var d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(1, L, 1); m.material.opacity = op; m.visible = op > 0.01; }

  CINE.def("wormhole", function (h) {
    var S = h.env("space"), Sh = h.env("ship");
    var WC = V(10, 46, -200), S0 = V(30, 30, -60), dir = WC.clone().sub(S0).normalize();
    var ux = V(0, 1, 0).cross(dir).normalize(), uy = dir.clone().cross(ux).normalize();
    function ringPos(i) { var a = i / 12 * Math.PI * 2; return WC.clone().addScaledVector(ux, Math.cos(a) * 38).addScaledVector(uy, Math.sin(a) * 38); }
    var NOTES = [62, 66, 69, 74, 64, 67, 71, 76, 69, 73, 76, 81];
    var EXC = V(60, 30, 30), E0 = V(-80, -40, -260), out = E0.clone().sub(EXC).normalize();
    var roll = 0;
    function space0() { spaceReset(); var p = spaceProps(); whProps(); whHide(); p.ship.visible = true; p.ship.scale.setScalar(1); p.ship.userData.flame.visible = false;
      onEnd(function () { whHide(); var q = spaceProps(); q.ship.scale.setScalar(1); q.ship.visible = false; q.ship.userData.parts.flameGlow.material.opacity = 0.4; }); }
    function tunAt(q) { return WH.tun.userData.curve.getPointAt(C.clamp(q, 0, 1)); }
    function ride(q, back, up) {
      var ship = spaceProps().ship, p = tunAt(q); ship.position.copy(p); ship.lookAt(tunAt(q + 0.004));
      cam.position.copy(tunAt(q - back)).add(V(0, up, 0)); cam.lookAt(tunAt(q + 0.012)); cam.rotateZ(roll);
    }
    return [
      // beside the Moon, twelve beacons float out into a ring
      { env: S, dur: 10, cap: 0, music: "space", start: function () { space0(); var p = spaceProps(); p.ship.position.copy(S0); p.ship.lookAt(WC);
          WH.beacons.forEach(function (b) { b.visible = true; b.position.copy(S0); b.userData.setOn(0); }); AUDIO.sfx("hum"); },
        update: function (k) { WH.beacons.forEach(function (b, i) { var q = C.clamp((k - 0.08 - i * 0.045) / 0.5, 0, 1); b.position.lerpVectors(S0, ringPos(i), C.ease(q)); b.scale.setScalar(0.3 + q * 0.9); }); },
        cam: function (k) { cam.position.set(-24 + k * 10, 52 - k * 6, 6 - k * 8); cam.lookAt(V().lerpVectors(S0, WC, 0.3 + k * 0.5)); } },
      // Isla plays Rocky's chord; each beacon answers with one note
      { env: S, dur: 11, cap: 1, start: function () { WH.beacons.forEach(function (b, i) { b.position.copy(ringPos(i)); b.scale.setScalar(1.2); }); this._lit = -1; },
        update: function (k) { var self = this;
          for (var i = 0; i < 12; i++) if (k > 0.06 + i * 0.068 && self._lit < i) { self._lit = i; WH.beacons[i].userData.setOn(1); AUDIO.sfx("chord", [NOTES[i], NOTES[i] + 12]); note(W("space").scene, WH.beacons[i].position.clone(), WH.cols[i % 6], 3); }
          WH.beams.forEach(function (bm, i) { var on = self._lit >= i + 1 || (i === 11 && self._lit >= 11 && k > 0.9); beam(bm, ringPos(i), ringPos((i + 1) % 12), on ? 0.75 : 0); }); },
        cam: function (k) { var a = -0.9 + k * 0.9; cam.position.copy(WC).addScaledVector(dir, -95).addScaledVector(ux, Math.sin(a) * 40).add(V(0, 14 - k * 6, 0)); cam.lookAt(WC); } },
      // space folds: a point of light swells and pops open into a sphere
      { env: S, dur: 10, cap: 2, start: function () { WH.seed.visible = true; WH.seed.position.copy(WC); WH.sph.position.copy(WC); WH.sph.userData.setSide(0); AUDIO.sfx("rumble"); },
        update: function (k) { var w = WH;
          w.seed.material.opacity = Math.min(1, k * 2); w.seed.scale.setScalar(4 + Math.pow(Math.min(k / 0.5, 1), 3) * 34);
          if (k < 0.5) FX.shake(k * 0.25);
          if (k > 0.5) once(this, "_pop", function () { w.sph.visible = true; w.sph.userData.ripple(); FX.flash("#ffffff", 1.4, 1); AUDIO.sfx("portal"); AUDIO.sfx("thunder"); AUDIO.sfx("chord", [50, 57, 62, 66, 69, 74]); FX.shake(0.9); });
          if (k > 0.5) { var q = (k - 0.5) / 0.5, el = 1 - Math.pow(1 - q, 3) * Math.cos(q * 9); w.sph.scale.setScalar(Math.max(0.01, el)); w.seed.material.opacity = Math.max(0, 1 - q * 3); w.beams.forEach(function (bm) { bm.material.opacity = 0.75 * (1 - q); }); } },
        cam: function (k) { cam.position.copy(WC).addScaledVector(dir, -110 + k * 20).add(V(-6, 8, 0)); cam.lookAt(WC); } },
      // close up: a different sky inside the bubble
      { env: S, dur: 11, cap: 3, start: function () { WH.seed.visible = false; WH.sph.scale.setScalar(1); WH.beams.forEach(function (bm) { bm.visible = false; }); },
        cam: function (k) { var a = 0.6 + k * 1.3, r = 78 - k * 18; cam.position.set(WC.x + Math.sin(a) * r, WC.y + 10 - k * 8, WC.z + Math.cos(a) * r); cam.lookAt(WC); } },
      // "Hold on to something." The Thimble dives straight in
      { env: S, dur: 8, cap: 4, music: "action", cut: true, start: function () { var p = spaceProps(); p.ship.position.copy(S0); p.ship.lookAt(WC); p.ship.userData.flame.visible = true; p.ship.userData.parts.flameGlow.material.opacity = 0.3; AUDIO.sfx("launch"); },
        update: function (k) { var p = spaceProps(); p.ship.position.lerpVectors(S0, WC, Math.pow(k, 2.2) * 1.02); FX.shake(0.08 + k * 0.4);
          if (k > 0.93) once(this, "_in", function () { FX.flash("#ffffff", 1.6, 1); AUDIO.sfx("whoosh"); AUDIO.sfx("swell"); }); },
        cam: function (k) { var p = spaceProps().ship.position; cam.position.copy(p).addScaledVector(dir, -34 + k * 8).add(V(0, 9 - k * 4, 0)).addScaledVector(ux, 6); cam.lookAt(p.clone().addScaledVector(dir, 30)); FX.fov(60 + k * 30); } },
      // everything stretches: the tunnel
      { env: S, dur: 12, cap: 5, cut: true, start: function () { var w = WH, p = spaceProps(); w.sph.visible = false; w.beacons.forEach(function (b) { b.visible = false; }); w.tun.visible = true; w.tun.userData.mat.uniforms.crazy.value = 0.15; w.tun.userData.mat.uniforms.glowTo.value = 0; w.tun.userData.end.material.opacity = 0;
          p.ship.scale.setScalar(0.45); p.ship.userData.flame.visible = true; roll = 0; FX.fov(95); AUDIO.sfx("rumble"); this._t = 0; },
        update: function (k, dt) { var u = WH.tun.userData.mat.uniforms; u.hue.value += dt * 0.08; roll += dt * 0.25; FX.shake(0.12); this._t += dt;
          if (this._t > 1.1) { this._t = 0; AUDIO.sfx("chord", [NOTES[Math.floor(rnd(0, 12))], NOTES[Math.floor(rnd(0, 12))] + 12]); } },
        cam: function (k) { ride(k * 0.42, 0.008, 2.6); } },
      // inside the ship, every colour at once
      { env: Sh, dur: 8, cap: 6, start: function () { var w = W("ship"); w.sets.ship.enter(); suits(false); var y = w.heightAt(12, 1);
          h.actors(w.scene, 12, y, 1, 0, "idle", ["grace", "stratt", "voss"]); this._t = 0; FX.fov(72); AUDIO.sfx("hum"); },
        update: function (k, dt) { this._t += dt; FX.shake(0.18); if (this._t > 0.42) { this._t = 0; FX.flash(["#ff5ab0", "#5af0d0", "#ffb040", "#9a7aff", "#5ab0ff"][Math.floor(rnd(0, 5))], 0.5, 0.42); }
          GAME.isla.userData.mode = k > 0.5 ? "cheer" : "idle"; },
        cam: function (k) { var y = W("ship").heightAt(12, 1); cam.position.set(12.4 - k * 0.8, y + 1.7, 6.2 - k * 1.2); cam.lookAt(12, y + 1.2, 1); cam.rotateZ(Math.sin(k * 20) * 0.05); } },
      // the crazy part: faster, twistier, brighter, then a point of amber light
      { env: S, dur: 12, cap: 7, cut: true, start: function () { roll = 0.5; FX.fov(100); this._t = 0; AUDIO.sfx("swell"); },
        update: function (k, dt) { var u = WH.tun.userData.mat.uniforms, ud = WH.tun.userData;
          u.crazy.value = C.lerp(0.25, 1, Math.min(1, k * 1.5)); u.hue.value += dt * (0.1 + k * 0.6); u.flow.value = 1 + k * 3; roll += dt * (0.4 + k * 2.4);
          u.glowTo.value = C.clamp((k - 0.55) / 0.4, 0, 1); ud.end.material.opacity = C.clamp((k - 0.5) / 0.4, 0, 1); ud.end.scale.setScalar(66 + k * 200);
          FX.shake(0.15 + k * 0.35); FX.fov(100 + Math.sin(k * 30) * 6 + k * 12);
          this._t += dt; if (this._t > 0.6 - k * 0.4) { this._t = 0; AUDIO.sfx("chord", [NOTES[Math.floor(rnd(0, 12))] + (k > 0.5 ? 12 : 0)]); }
          if (k > 0.96) once(this, "_out", function () { FX.flash("#ffd8a0", 1.8, 1); AUDIO.sfx("thunder"); }); },
        cam: function (k) { ride(0.42 + k * 0.565, 0.007 - k * 0.002, 2.2); } },
      // ...and out into a different sky, beside Erid
      { env: S, dur: 11, cap: 8, music: "erid", start: function () { var p = spaceProps(), s = O("space"), w = WH;
          w.tun.visible = false; s.earth.visible = false; s.atmo.visible = false; s.moon.visible = false; s.sun.visible = false;
          p.erid.visible = true; p.erid.position.copy(E0); p.star.visible = true; p.star.position.set(-300, 140, -700);
          w.sph.visible = true; w.sph.position.copy(EXC); w.sph.scale.setScalar(1); w.sph.userData.setSide(1); w.sph.userData.ripple();
          p.ship.scale.setScalar(1); p.ship.position.copy(EXC); p.ship.lookAt(E0); p.ship.userData.flame.visible = true;
          FX.fov(80); FX.flash("#ffffff", 1.4, 1); AUDIO.sfx("portal"); FX.shake(0.8); },
        update: function (k) { var p = spaceProps(); p.ship.position.copy(EXC).addScaledVector(out, 100 * C.easeOut(Math.min(1, k * 1.3))); if (k > 0.6) p.ship.userData.parts.flameGlow.material.opacity = 0.3 * (1 - (k - 0.6) / 0.4); FX.fov(80 - k * 20); },
        cam: function (k) { var side = out.clone().cross(V(0, 1, 0)).normalize(), f = Math.max(1, 1.25 / (cam.aspect || 1.6));
          cam.position.copy(EXC).addScaledVector(out, -18 + k * 22).addScaledVector(side, 46 * f).add(V(0, 14 * f, 0));
          cam.lookAt(EXC.clone().addScaledVector(out, 70 + k * 90)); } },
      // Erid: sixteen light-years from home, in about eleven minutes
      { env: S, dur: 10, cap: 9, start: function () { var p = spaceProps(); p.ship.userData.flame.visible = false; p.ship.position.copy(EXC).addScaledVector(out, 100); FX.fov(null); },
        update: function (k) { var p = spaceProps(); p.ship.position.copy(EXC).addScaledVector(out, 100 + k * 30); WH.sph.scale.setScalar(1 - k * 0.55); },
        cam: function (k) { var p = spaceProps().ship.position, side = out.clone().cross(V(0, 1, 0)).normalize(); var f = Math.max(1, 1.25 / (cam.aspect || 1.6)); cam.position.copy(p).addScaledVector(side, (70 - k * 12) * f).addScaledVector(out, -40).add(V(0, 16 + k * 4, 0)); cam.lookAt(V().lerpVectors(p, E0, 0.35 / f)); } },
    ];
  });

  // ======================================================================== 5. Echo-Vision (end of chapter 4)
  CINE.def("arrival", function (h) {
    var S = h.env("space"), E = h.env("erid"), L;
    return [
      // the lander drops down into the clouds: hotter, thicker, darker
      { env: E, dur: 10, cap: 0, music: "erid", start: function () { var w = W("erid"); w.sets.land.enter(); ECHO.on(true, 0.0); L = O("erid").lander; h.actors(w.scene, 0, 0, 200, 0, "idle", []); GAME.isla.visible = false; L.userData.flame.material.opacity = 0.9; },
        update: function (k) { var hy = O("erid").hFn(0, -7) + 0.3; L.position.y = hy + Math.pow(1 - k, 2) * 50; if (Math.random() < 0.5) FX.puff(W("erid").scene, L.position.clone(), { v: V(rnd(-2, 2), -3, rnd(-2, 2)), size: 1.5, grow: 5, life: 2.4, color: "#ffd0a0", op: 0.45, add: true }); if (k > 0.9) { once(this, "_l", function () { dust(W("erid").scene, V(0, hy, -7), 30, "#6a5040"); AUDIO.sfx("rumble"); FX.shake(0.3); L.userData.flame.material.opacity = 0; }); } },
        end: function () { L.position.y = O("erid").hFn(0, -7) + 0.3; L.userData.flame.material.opacity = 0; },
        cam: h.cm([14, 30, 18], [10, 4, 12], [0, 30, -7], [0, 2, -7]) },
      // no light at all; Isla switches on her echo-vision
      { env: E, dur: 7, cap: 1, start: function () { var w = W("erid"); h.actors(w.scene, 0.5, O("erid").hFn(0.5, -3) , -3, 0, "idle", []); suits(true); ECHO.on(true, 0.0); },
        update: function (k) { if (k > 0.7) once(this, "_p", function () { AUDIO.sfx("hum"); ECHO.on(true, 0.07); pulse(GAME.isla.position.clone().add(V(0, 1.2, 0)), "#7af0d0", 1.8, 3.5); }); },
        cam: h.cm([0.5, 1.6, 1.4], [0.5, 1.5, 0.6], [0.5, 1.2, -3]) },
      // and the world appears in rings of light
      { env: E, dur: 11, cap: 2, music: "erid", start: function () { this._t = 0; },
        update: function (k, dt) { this._t += dt; if (this._t > 1.3) { this._t = 0; pulse(GAME.isla.position.clone().add(V(0, 1, 0)), ["#7af0d0", "#ffe68a", "#c8a8ff"][Math.floor(rnd(0, 3))], 1.6, 4); AUDIO.sfx("hum"); } },
        cam: function (k) { cam.position.set(Math.sin(k * 1.4) * (6 + k * 18), 2 + k * 16, -3 + Math.cos(k * 1.4) * (6 + k * 18)); cam.lookAt(0, 1, -3); } },
    ];
  });

  // ======================================================================== 6. The Silent Towers (end of chapter 5)
  CINE.def("silence", function (h) {
    var E = h.env("erid");
    return [
      { env: E, dur: 9, cap: 0, music: "erid", start: function () { var w = W("erid"); w.sets.city.enter(); var o = O("erid"); o.silent.userData.setSong(0); h.actors(w.scene, 6, o.hFn(6, -6), -6, Math.PI * 0.8, "walk", ["rocky", "tik", "grace"]); },
        update: function (k, dt) { var I = GAME.isla; I.position.z = -6 - k * 3; I.position.x = 6 + k * 2; this._t = (this._t || 0) + dt; if (this._t > 1.2) { this._t = 0; pulse(I.position.clone().add(V(0, 1, 0)), "#7af0d0", 1.1); } },
        cam: h.cm([-2, 3, 6], [0, 4, 4], [10, 8, -15], [11, 12, -15]) },
      // one tower sings; the next crackles; the next is silent
      { env: E, dur: 11, cap: 1, start: function () { this._t = 0; },
        update: function (k, dt) { var o = O("erid"), f = o.farTowers; this._t += dt;
          f[0].userData.setSong(1); f[1].userData.setSong(Math.random() < 0.15 ? 0.6 : 0); f[2].userData.setSong(0);
          if (this._t > 1.5) { this._t = 0; pulse(f[0].position.clone().add(V(0, f[0].userData.top, 0)), "#ffb060", 1.4, 7); AUDIO.sfx("chord", [50, 57, 62]); }
          if (Math.random() < 0.05) AUDIO.sfx("fizzle"); },
        end: function () { var f = O("erid").farTowers; f[1].userData.setSong(0); },
        cam: function (k) { var f = O("erid").farTowers, a = f[0].position, b = f[2].position, c = a.clone().lerp(b, C.ease(k)); cam.position.set(c.x * 0.74 - c.z * 0.12, c.y + 10 + k * 3, c.z * 0.74 + c.x * 0.12); cam.lookAt(c.x, c.y + 11, c.z); } },
      { env: E, dur: 8, cap: 2, start: function () { var w = W("erid"), o = O("erid"); h.actors(w.scene, 6, o.hFn(6, -8), -8, Math.PI * 0.9, "idle", []); h.put("rocky", w.scene, 4.6, o.hFn(4.6, -8.4), -8.4, Math.PI * 0.7, "idle"); },
        cam: h.cm([4.2, 1.5, -12.2], [4.6, 1.3, -11.4], [5.2, 0.8, -8.2]) },
    ];
  });

  // ======================================================================== 7. The Council (end of chapter 6)
  CINE.def("council", function (h) {
    var E = h.env("erid");
    return [
      { env: E, dur: 10, cap: 0, music: "web", start: function () { var w = W("erid"); w.sets.council.enter(); var o = O("erid"); o.folk.forEach(function (f) { f.visible = true; }); h.actors(w.scene, 0, o.hFn(0, 12), 12, Math.PI, "walk", ["rocky", "tik", "grace", "stratt", "voss"]); this._t = 0; },
        update: function (k, dt) { var I = GAME.isla; I.position.z = 12 - k * 4; this._t += dt; if (this._t > 1.6) { this._t = 0; pulse(V(0, 4, -6), "#e8c040", 1.5, 5); } },
        cam: function (k) { var a = -1.2 + k * 1.6; cam.position.set(Math.sin(a) * 24, 14 - k * 4, -6 + Math.cos(a) * 24); cam.lookAt(0, 1, -6); } },
      // twelve elders hum; one hum is not friendly
      { env: E, dur: 10, cap: 1, start: function () { this._t = 0; },
        update: function (k, dt) { var o = O("erid"); this._t += dt; if (this._t > 0.8) { this._t = 0; var f = o.folk[Math.floor(rnd(0, 12))]; pulse(f.position.clone().add(V(0, 1, 0)), "#ffc890", 0.9, 3); AUDIO.sfx("chord", [55 + Math.floor(rnd(0, 5)), 62, 67]); }
          if (k > 0.65) once(this, "_b", function () { pulse(o.basalt.position.clone().add(V(0, 1, 0)), "#ff5a3a", 2, 4); AUDIO.sfx("rumble"); FX.shake(0.2); }); },
        cam: function (k) { var b = O("erid").basalt.position; cam.position.set(b.x + 6 - k * 3.6, b.y + 2.2 - k * 0.8, b.z + 7 - k * 4.2); cam.lookAt(b.x, b.y + 0.6, b.z); } },
    ];
  });

  // ======================================================================== 8. Into the Caverns (end of chapter 7)
  CINE.def("descent", function (h) {
    var Cv = h.env("caves");
    return [
      { env: Cv, dur: 11, cap: 0, music: "spooky", start: function () { var w = W("caves"); w.sets.caves.enter(); var o = O("caves"); o.lanterns.forEach(function (l) { l.userData.c.material.emissiveIntensity = 1.4; l.userData.gl.material.opacity = 0.6; });
          onEnd(function () { o.lanterns.forEach(function (l) { l.userData.c.material.emissiveIntensity = 0; l.userData.gl.material.opacity = 0; }); }); h.actors(w.scene, 8, 0, 15, Math.PI, "walk", ["rocky", "tik", "grace"]); },
        update: function (k) { var I = GAME.isla, z = 15 - k * 20, x = 8 + Math.sin((15 - z) / 2.4 * 0.75) * 6; I.position.set(x, O("caves").hFn(x, z), z); I.userData.mode = "walk"; I.rotation.y = Math.PI; },
        cam: function (k) { var a = k * 2.2; cam.position.set(Math.sin(a) * 16, 18 - k * 13, Math.cos(a) * 16); cam.lookAt(GAME.isla.position.x, 1, GAME.isla.position.z); } },
      // quieter and quieter
      { env: Cv, dur: 9, cap: 1, start: function () { ECHO.on(true, 0.03); this._t = 0; },
        update: function (k, dt) { this._t += dt; if (this._t > 1.4) { this._t = 0; pulse(GAME.isla.position.clone().add(V(0, 0.4, 0)), "#c8a8ff", 0.6 - k * 0.3, 2); AUDIO.sfx("tap"); } },
        cam: h.cm([10, 1, -1], [9, 0.9, -3], [6, 1, -6], [4, 1, -10]) },
      // something enormous, breathing
      { env: Cv, dur: 10, cap: 2, start: function () { var o = O("caves"); o.hush.userData.mode = "fear"; AUDIO.sfx("heartbeat"); this._t = 0; },
        update: function (k, dt) { var o = O("caves"); this._t += dt; o.hush.scale.setScalar(2.1 * (1 + Math.sin(this._t * 1.4) * 0.03)); if (this._t > 2.2) { this._t = 0; AUDIO.sfx("heartbeat"); } if (k > 0.6) once(this, "_e", function () { pulse(o.hush.position.clone().add(V(0, 5, 3)), "#9ad8ff", 2, 4); AUDIO.sfx("swell"); }); },
        end: function () { O("caves").hush.scale.setScalar(2.1); ECHO.on(true, 0.08); },
        cam: h.cm([0, 4.6, 4], [0, 5, 1], [0, 5.2, -12], [0, 5.4, -12]) },
    ];
  });

  // ======================================================================== 9. The Hushwing's Nest (end of chapter 8)
  CINE.def("hushwing", function (h) {
    var Cv = h.env("caves");
    return [
      { env: Cv, dur: 10, cap: 0, music: "goodbye", start: function () { var w = W("caves"), o = O("caves"); w.sets.caves.enter(); o.hush.userData.mode = "calm"; o.babies.forEach(function (b) { b.userData.mode = "calm"; });
          h.actors(w.scene, 7, 0, -10, -2.4, "idle", ["rocky", "tik", "grace"]); },
        cam: function (k) { var a = 0.9 - k * 0.7; cam.position.set(Math.sin(a) * 19, 7.5 + k * 1.5, -16 + Math.cos(a) * 19); cam.lookAt(0, 3, -15); } },
      // little by little, the crystals glow
      { env: Cv, dur: 11, cap: 1, start: function () { this._t = 0; var o = O("caves"); o.crusted.forEach(function (c) { var u = c.userData; u.crust.visible = true; u.crust.scale.set(0.85, 2, 0.85); u.cm.emissiveIntensity = 0; }); },
        update: function (k, dt) { var o = O("caves"); o.crusted.forEach(function (c, i) { var q = C.clamp(k * 1.6 - i * 0.05, 0, 1), u = c.userData; u.crust.scale.set(0.85, 2, 0.85).multiplyScalar(Math.max(0.001, 1 - q)); u.cm.emissiveIntensity = q * 1.4; u.gl.material.opacity = q * 0.6; });
          this._t += dt; if (this._t > 0.9) { this._t = 0; pulse(V(-12, 1.5, 0), ["#c8a8ff", "#7af0d0", "#ffb0e0"][Math.floor(rnd(0, 3))], 1.4); AUDIO.sfx("chord", [64, 67, 71]); } },
        cam: function (k) { var a = k * 1.4; cam.position.set(-12 + Math.sin(a) * 9, 4 + k * 2, Math.cos(a) * 9); cam.lookAt(-12, 1.2, 0); } },
      // "We'll make the towers sing softer," Isla whispered
      { env: Cv, dur: 8, cap: 2, start: function () { var w = W("caves"); h.actors(w.scene, 6, 0, -9, -2.03, "idle", []); },
        cam: h.cm([9.2, 1.7, -12.2], [8.8, 1.8, -12.0], [4.6, 1.7, -10.2], [4.2, 2.0, -10.4]) },
    ];
  });

  // ======================================================================== 10. The Storm (end of chapter 9)
  CINE.def("storm", function (h) {
    var Sea = h.env("sea"), B;
    var DARK = null;
    return [
      { env: Sea, dur: 10, cap: 0, music: "action", start: function () { var w = W("sea"), o = O("sea"); w.sets.sea.enter(); o.setStorm(1.2); B = o.boat; B.position.set(0, 0.3, -120); B.rotation.set(0, Math.PI, 0); h.actors(w.scene, 0, 0, 200, 0, "idle", []); GAME.isla.visible = false; AUDIO.sfx("rain"); AUDIO.sfx("thunder");
          onEnd(function () { o.setStorm(0); B.position.set(3.8, 0.2, -13); B.rotation.set(0, 0, 0); }); this._t = 0; },
        update: function (k, dt) { var s = W("sea").scene, t = (this._tt = (this._tt || 0) + dt); B.position.z = -120 - k * 50; B.position.y = 0.3 + Math.sin(t * 2.4) * 0.9; B.rotation.z = Math.sin(t * 1.7) * 0.25; B.rotation.x = Math.sin(t * 2.1) * 0.15; B.userData.parts.billow(0.8, t);
          for (var n = 0; n < 4; n++) FX.puff(s, B.position.clone().add(V(rnd(-20, 20), rnd(0, 14), rnd(-20, 10))), { v: V(rnd(-2, 2), -16, 4), size: 0.15, grow: 0.15, life: 0.7, color: "#bfe8ff", op: 0.7 });
          this._t += dt; if (this._t > 1.6) { this._t = 0; var bx = B.position.x + rnd(-40, 40), bz = B.position.z - rnd(20, 60); C.bolt(s, V(bx, 50, bz), V(bx + rnd(-6, 6), 0, bz), "#e8fbff", 0.35); AUDIO.sfx("thunder"); pulse(V(bx, 2, bz), "#e8fbff", 2, 3); FX.shake(0.2); } },
        cam: function (k) { var p = B.position; cam.position.set(p.x - 12, 5 + Math.sin(k * 9) * 0.6, p.z + 14); cam.lookAt(p.x, 3, p.z - 4); } },
      // lightning: for one moment, real light
      { env: Sea, dur: 8, cap: 1, start: function () { var w = W("sea"); w.scene.add(M().tik); h.put("tik", w.scene, B.position.x, B.position.y + 0.8, B.position.z + 2, Math.PI, "happy"); this._light = new T.PointLight("#ffffff", 0, 200, 1.2); this._light.position.set(B.position.x + 10, 40, B.position.z); w.scene.add(this._light); var L = this._light; onEnd(function () { if (L.parent) L.parent.remove(L); }); },
        update: function (k, dt) { var t = (this._tt = (this._tt || 0) + dt), tk = M().tik; B.position.z -= dt * 6; B.position.y = 0.3 + Math.sin(t * 2.4) * 0.9; B.rotation.z = Math.sin(t * 1.7) * 0.25; tk.position.set(B.position.x, B.position.y + 0.8, B.position.z + 2); B.userData.parts.billow(0.9, t);
          if (k > 0.35) once(this, "_f", function () { FX.flash("#ffffff", 1.6, 1); AUDIO.sfx("thunder"); FX.shake(0.4); C.bolt(W("sea").scene, V(B.position.x - 12, 60, B.position.z - 30), V(B.position.x - 10, 0, B.position.z - 28), "#ffffff", 0.6); });
          this._light.intensity = k > 0.35 ? Math.max(0, 4 * (1 - (k - 0.35) * 3)) : 0;
          if (Math.random() < 0.15) note(W("sea").scene, tk.position.clone().add(V(0, 1, 0)), "#7af0d0", 2); },
        cam: function (k) { var p = B.position; cam.position.set(p.x + 4, p.y + 2.4, p.z + 6); cam.lookAt(p.x, p.y + 1.6, p.z + 1); } },
      // the sound-sail catches the song; the boat leaps forward
      { env: Sea, dur: 9, cap: 2, music: "show", start: function () { B.userData.sailM.emissiveIntensity = 2.2; var m = B.userData.sailM; onEnd(function () { m.emissiveIntensity = 0.6; }); AUDIO.sfx("swell"); },
        update: function (k, dt) { var s = W("sea").scene, t = (this._tt = (this._tt || 0) + dt); B.position.z -= dt * (10 + k * 60); B.position.y = 0.6 + Math.sin(t * 2) * 0.4; B.rotation.z = 0; B.userData.parts.billow(1.4, t); var tk = M().tik; tk.position.set(B.position.x, B.position.y + 0.8, B.position.z + 2);
          if (Math.random() < 0.6) FX.puff(s, B.position.clone().add(V(rnd(-2, 2), 0.2, 5)), { v: V(rnd(-3, 3), 1, 6), size: 1, grow: 3, life: 1.4, color: "#7af0d0", op: 0.6, add: true }); if (Math.random() < 0.3) pulse(B.position.clone().add(V(0, 5, 0)), "#7af0d0", 1.4, 2.4); },
        cam: function (k) { var p = B.position; cam.position.set(p.x + 9 - k * 4, 3 + k * 6, p.z + 16 + k * 10); cam.lookAt(p.x, 3, p.z - 10); } },
    ];
  });

  // ======================================================================== 11. The Song of Erid (end of chapter 10)
  CINE.def("song", function (h) {
    var Sea = h.env("sea");
    return [
      { env: Sea, dur: 10, cap: 0, music: "erid", start: function () { var w = W("sea"), o = O("sea"); w.sets.tower.enter(); o.nums.forEach(function (l) { l.visible = false; }); h.actors(w.scene, 3, w.heightAt(3, -2), -2, Math.PI, "idle", ["rocky", "tik", "grace", "stratt", "voss"]); o.great.userData.setSong(0.4); this._f = [];
          for (var i = 0; i < 40; i++) { var f = mesh(new T.DodecahedronGeometry(0.4 + Math.random() * 0.5, 0), std("#8a8a90", { r: 1, flat: true })); f.position.copy(o.topP).add(V(rnd(-2, 2), rnd(-2, 2), rnd(-2, 2))); f.userData.v = V(rnd(-4, 4), rnd(0, 3), rnd(-4, 4)); w.scene.add(f); this._f.push(f); }
          var fl = this._f; onEnd(function () { fl.forEach(function (f) { if (f.parent) f.parent.remove(f); }); }); AUDIO.sfx("chord", [48, 55, 60, 64, 67, 72]); },
        update: function (k, dt) { var o = O("sea"); this._f.forEach(function (f) { f.userData.v.y -= dt * 6; f.position.addScaledVector(f.userData.v, dt); f.rotation.x += dt * 2; }); o.great.userData.setSong(0.4 + k * 0.6); if (k > 0.2) once(this, "_p", function () { pulse(o.topP.clone(), "#fff4d0", 3, 6); }); },
        cam: function (k) { var t = O("sea").topP; cam.position.set(t.x + 14 - k * 4, t.y - 6 + k * 4, t.z + 18); cam.lookAt(t.x, t.y - k * 4, t.z); } },
      // far away another tower answers; then another; then another
      { env: Sea, dur: 12, cap: 1, start: function () { O("sea").farT.forEach(function (f) { f.userData.setSong(0); }); },
        update: function (k) { var o = O("sea"), self = this; o.farT.forEach(function (f, i) { if (k > 0.05 + i * 0.07) once(self, "_t" + i, function () { f.userData.setSong(1); pulse(f.position.clone().add(V(0, 30, 0)), ["#ffb060", "#7af0d0", "#c8a8ff", "#ff8ad0"][i % 4], 2.4, 7); AUDIO.sfx("chord", [[60, 64, 67], [62, 66, 69], [64, 68, 71], [65, 69, 72]][i % 4].map(function (m) { return m + Math.floor(i / 4) * 2; })); }); }); },
        cam: function (k) { var a = Math.PI * 1.1 + k * 0.8; cam.position.set(Math.cos(a) * 30, 30 + k * 20, Math.sin(a) * 30 + 10); cam.lookAt(Math.cos(a) * 140, 10, Math.sin(a) * 140); } },
      // all over Erid, cities hear each other again (in echo-vision, the planet lights up)
      { env: Sea, dur: 11, cap: 2, music: "bee", start: function () { this._t = 0; },
        update: function (k, dt) { var o = O("sea"); this._t += dt; if (this._t > 0.45) { this._t = 0; var f = o.farT[Math.floor(rnd(0, 12))]; pulse(f.position.clone().add(V(rnd(-20, 20), 20, rnd(-20, 20))), ["#ffb060", "#7af0d0", "#c8a8ff", "#ff8ad0", "#ffe68a"][Math.floor(rnd(0, 5))], 2.2, 8); } },
        cam: function (k) { cam.position.set(0, 60 + k * 90, 80 + k * 40); cam.lookAt(0, 0, -80); } },
      // and in her helmet, Isla saw the whole planet light up
      { env: Sea, dur: 9, cap: 3, start: function () { var w = W("sea"); h.actors(w.scene, 3, w.heightAt(3, -1), -1, Math.PI, "cheer", []); this._t = 0; },
        update: function (k, dt) { this._t += dt; if (this._t > 0.7) { this._t = 0; pulse(GAME.isla.position.clone().add(V(rnd(-8, 8), 2, -rnd(4, 30))), ["#ffb060", "#7af0d0", "#c8a8ff", "#ffe68a"][Math.floor(rnd(0, 4))], 1.6, 4); } },
        cam: h.cm([4.6, 3.2, 1.8], [4.2, 3.3, 1.2], [3, 2.6, -1], [2.4, 4.2, -8]) },
    ];
  });

  // ======================================================================== 12. Homecoming (end of chapter 11)
  CINE.def("homecoming", function (h) {
    var Y = h.env("yard"), L;
    return [
      { env: Y, dur: 10, cap: 0, music: "home", start: function () { var w = W("yard"), o = O("yard"); w.sets.fair.enter(); o.fair.visible = false; o.setTime("day"); onEnd(function () { o.fair.visible = true; });
          L = getLander(w.scene); L.position.set(0, 60, 9); L.rotation.y = 0; L.userData.flame.material.opacity = 0.9; onEnd(function () { if (L.parent) L.parent.remove(L); });
          h.actors(w.scene, 0, 0, 300, 0, "idle", []); GAME.isla.visible = false; suits(false); },
        update: function (k) { var s = W("yard").scene; L.position.y = Math.pow(1 - C.easeOut(k * 1.05), 1.6) * 60; if (Math.random() < 0.6) FX.puff(s, L.position.clone(), { v: V(rnd(-1, 1), -4, rnd(-1, 1)), size: 1.4, grow: 5, life: 2, color: "#ffe0b0", op: 0.5, add: true });
          if (k > 0.82) once(this, "_d", function () { dust(s, V(0, 0, 9), 40, "#c89a70"); AUDIO.sfx("rumble"); FX.shake(0.25); L.userData.flame.material.opacity = 0; }); },
        cam: function (k) { cam.position.set(14 - k * 3, 2 + k, 16); cam.lookAt(0, L.position.y * 0.85 + 2, 9); } },
      // Mom, Dad, half the neighborhood
      { env: Y, dur: 9, cap: 1, start: function () { var s = W("yard").scene, P = parents(), A = aides(); L.position.set(0, 0, 9);
          putX(P.mom, s, -2, 0, 15, Math.PI, "happy"); putX(P.dad, s, 2, 0, 15.2, Math.PI, "happy"); A.forEach(function (a, i) { putX(a, s, -8 + i * 2.2, 0, 17 + (i % 2), Math.PI, "idle"); });
          onEnd(function () { [P.mom, P.dad].concat(A).forEach(function (p) { if (p.parent) p.parent.remove(p); }); });
          h.actors(s, 0.8, 0, 12, 0, "cheer", ["grace", "stratt", "voss"]); },
        cam: function (k) { cam.position.set(-6 + k * 3, 3.7, 16.6); cam.lookAt(0, 1.2, 11.5); } },
      // Tik steps out and screams with joy
      { env: Y, dur: 9, cap: 2, music: "show", start: function () { var s = W("yard").scene; h.put("tik", s, 0, 0.7, 11.4, 0, "idle"); M().tik.scale.setScalar(0.64); },
        update: function (k) { var tk = M().tik, s = W("yard").scene, P = parents();
          if (k > 0.35) once(this, "_s", function () { tk.userData.mode = "happy"; AUDIO.sfx("squeak"); AUDIO.sfx("fanfare"); FX.shake(0.3); C.burst(s, tk.position.clone().add(V(0, 0.6, 0)), { color: "#7af0d0", n: 160, speed: 7, life: 1.6 }); [GAME.isla, P.mom, P.dad].forEach(function (p) { p.userData.mode = "cheer"; }); });
          tk.position.y = 0.7 + (k > 0.35 ? Math.abs(Math.sin(k * 30)) * 0.5 : 0); },
        cam: h.cm([0, 1.2, 15.4], [0, 1.3, 14.6], [0, 1.0, 11.4]) },
    ];
  });

  // ======================================================================== 13. One More Polaroid (the end)
  CINE.def("finale", function (h) {
    var Y = h.env("yard"), pol = null, rt = null;
    var EVE = { top: "#2a2a6a", mid: "#e87a6a", bot: "#ffc890", stars: 0.5, hemi: 0.5, hemiC: "#ffd8c0", sunI: 0.9, sunC: "#ff9a6a", fog: "#c88a80", sunSize: 1.6 };
    return [
      // everyone squeezes in for the Polaroid
      { env: Y, dur: 11, cap: 0, music: "home", start: function () { var w = W("yard"), s = w.scene, o = O("yard"), P = parents(); w.sets.fair.enter(); K.retime(w, EVE); suits(false);
          h.actors(s, 0, 0, 2, 0, "cheer", []); h.put("grace", s, -1.3, 0, 2.2, 0.1, "happy"); h.put("stratt", s, 1.3, 0, 2.3, -0.1, "idle"); h.put("voss", s, 2.6, 0, 1.8, -0.2, "happy"); h.put("tik", s, -0.4, 0, 3.1, 0, "happy"); M().tik.scale.setScalar(0.64);
          putX(P.mom, s, -2.7, 0, 1.6, 0.25, "happy"); putX(P.dad, s, 3.9, 0, 1.4, -0.3, "happy");
          onEnd(function () { [P.mom, P.dad].forEach(function (p) { if (p.parent) p.parent.remove(p); }); if (pol && pol.parent) pol.parent.remove(pol); if (rt) { rt.dispose(); rt = null; } pol = null; }); },
        update: function (k) { var s = W("yard").scene, self = this;
          [0.1, 0.25, 0.4].forEach(function (t, i) { if (k > t) once(self, "_n" + i, function () { labelUp(s, String(3 - i), V(0.6, 3.2, 3.4), "#ffe68a", 2.2); AUDIO.sfx("tick"); }); });
          if (k > 0.55) once(this, "_snap", function () { rt = snapshot(s); AUDIO.sfx("shutter"); FX.flash("#ffffff", 0.9, 1); pol = polaroid(rt); s.add(pol); });
          if (pol) { var q = Math.min(1, (k - 0.55) / 0.45), f = V(); cam.getWorldDirection(f);
            pol.position.copy(cam.position).addScaledVector(f, C.lerp(0.6, 1.35, C.easeOut(q))).add(V(0, C.lerp(-0.9, 0, C.easeOut(q)), 0)); pol.quaternion.copy(cam.quaternion); pol.rotateZ(0.08 - q * 0.04);
            pol.userData.img.material.color.setScalar(Math.min(1, q * 0.5)); } },
        cam: h.cm([0.6, 1.5, 9.4], [0.6, 1.45, 8.8], [0.6, 1.2, 2]) },
      // eight o'clock: the old dish turns toward the stars
      { env: Y, dur: 10, cap: 1, music: "erid", start: function () { var o = O("yard"); if (pol && pol.parent) pol.parent.remove(pol); o.setTime("night"); o.yaw.rotation.y = 0.4; o.tilt.rotation.x = -0.4; },
        update: function (k) { var o = O("yard"); o.yaw.rotation.y = C.lerp(0.4, -1.2, C.ease(k)); o.tilt.rotation.x = C.lerp(-0.4, -1.05, C.ease(k)); if (k > 0.8) once(this, "_g", function () { o.dishGlow.material.opacity = 0.9; AUDIO.sfx("hum"); }); },
        end: function () { O("yard").dishGlow.material.opacity = 0; },
        cam: h.cm([10, 1, 6], [9, 1.4, 4], [4, 3.2, -1], [3, 6, -4]) },
      // Rocky, and a whole planet of voices, singing in harmony
      { env: Y, dur: 12, cap: 2, start: function () { this._t = 0; },
        update: function (k, dt) { var o = O("yard"), s = W("yard").scene; this._t += dt; o.dishGlow.material.opacity = 0.6 + Math.sin(this._t * 3) * 0.3;
          if (this._t > 0.35) { this._t = 0; var p = V(); o.dishGlow.getWorldPosition(p); note(s, p, ["#9af0ff", "#ffd36b", "#ff9ad0", "#c8a8ff", "#a8ff8a"][Math.floor(rnd(0, 5))], 2.6); }
          if (k > 0.05 && k < 0.95 && Math.random() < 0.04) AUDIO.sfx("chord", [[60, 64, 67, 72], [62, 66, 69, 74], [64, 67, 71, 76], [65, 69, 72, 77]][Math.floor(rnd(0, 4))]); },
        end: function () { O("yard").dishGlow.material.opacity = 0; },
        cam: function (k) { cam.position.set(4 - k * 8, 3 + k * 26, 14 + k * 14); cam.lookAt(2, 6 + k * 30, -10 - k * 40); } },
      // the Polaroid, taped next to the first one, on the math notebook
      { env: Y, dur: 9, cap: 3, music: "goodbye", start: function () { var s = W("yard").scene, o = O("yard"); o.setTime("dusk"); o.radio.visible = false; onEnd(function () { o.radio.visible = true; });
          var nb = this._nb || (this._nb = K.picture(1.7, 1.15, 512, 352, function (g, w, hh) { g.fillStyle = "#3a5a9a"; g.fillRect(0, 0, w, hh); g.fillStyle = "#e8eef8"; g.font = "800 40px Fredoka, sans-serif"; g.fillText("MATH", 30, 60); g.strokeStyle = "#ffffff"; g.lineWidth = 3; g.strokeRect(14, 14, w - 28, hh - 28); }));
          nb.rotation.x = -Math.PI / 2; nb.position.set(-7, 1.07, -11); s.add(nb); onEnd(function () { if (nb.parent) nb.parent.remove(nb); });
          var p1 = this._p1 || (this._p1 = K.picture(0.42, 0.5, 128, 152, function (g, w, hh) { g.fillStyle = "#f6f3ea"; g.fillRect(0, 0, w, hh); g.fillStyle = "#e8a060"; g.fillRect(10, 10, w - 20, w - 20); g.fillStyle = "#3a6ac8"; g.beginPath(); g.arc(w / 2, w / 2, 26, 0, 7); g.fill(); }));
          p1.rotation.set(-Math.PI / 2, 0, 0.1); p1.position.set(-7.4, 1.09, -11); s.add(p1); onEnd(function () { if (p1.parent) p1.parent.remove(p1); });
          if (rt) { pol = polaroid(rt); pol.scale.setScalar(0.42); pol.rotation.set(-Math.PI / 2, 0, -0.08); pol.position.set(-6.75, 1.1, -11); pol.children.forEach(function (c) { c.material.depthTest = true; }); s.add(pol); pol.userData.img.material.color.setScalar(1); } },
        cam: h.cm([-7, 2.6, -9.6], [-7.05, 1.9, -10.3], [-7.05, 1.07, -11]) },
    ];
  });
})();
