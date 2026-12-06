// ============================================================================
//  CHAPTERS 4 and 11: THE STARSHIP THIMBLE
//  The garden deck of the Thimble: a big window full of stars, hydroponic
//  planters, the bridge console, the jump pods. Far off to the side (x 600)
//  is open space, where the ship itself flies through a comet's tail.
//    ship:   A. The Garden in Space  B. How Long to Erid? (math)  C. Through the Comet's Tail (ride)  D. Strap In! (the jump pods)
//    return: A. Goodbye Gifts  B. Earth Listens
// ============================================================================
KIT.register("ship", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("ship"), r = C.rng(404), i;
  var B0 = W.B0 = K.base({
    fog: "#05060f", fogNear: 120, fogFar: 320,
    sky: { top: "#020210", mid: "#0a0a22", bot: "#141432", sunDir: V(-0.6, 0.2, -0.8), sun: "#ffb070", sunSize: 0.5, stars: 2.6 },
    env: ["#5a6a9a", "#3a4060", "#1a1a2a"],
    light: { sky: "#c8d4ff", ground: "#3a4050", hemi: 0.6, sun: "#fff0e0", sunI: 0.9, sunPos: V(10, 30, 20), shadowR: 30 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 21 && z > -15 && z < 17; };
  var B = K.Batch({ r: 0.5, m: 0.2 });
  // the deck: metal plates, a soft glowing seam between them
  for (var gx = -11; gx < 11; gx++) for (var gz = -8; gz < 9; gz++) B.add(new T.BoxGeometry(1.96, 0.2, 1.96), V(gx * 2 + 1, -0.1, gz * 2 + 1), null, 1, (gx + gz) % 2 ? "#5a6272" : "#525a6a");
  var ground = W.ground = mesh(new T.PlaneGeometry(46, 36), std("#3a4252"), 0, -0.21, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground); W.floors = [ground];
  // the hull: side walls with ribs, and the great window at the back
  [-22, 22].forEach(function (x) { B.add(new T.BoxGeometry(0.6, 9, 36), V(x, 4.5, 0), null, 1, "#c8ccd8"); for (var k = 0; k < 7; k++) B.add(new T.BoxGeometry(1, 9, 0.5), V(x * 0.98, 4.5, -15 + k * 5), null, 1, "#9aa0b0"); });
  B.add(new T.BoxGeometry(46, 1.4, 0.8), V(0, 0.7, -17), null, 1, "#9aa0b0");   // window sill
  B.add(new T.BoxGeometry(46, 0.8, 0.8), V(0, 11, -17), null, 1, "#9aa0b0");
  for (i = 0; i < 7; i++) B.add(new T.BoxGeometry(0.5, 11, 0.5), V(-21 + i * 7, 5.5, -17), null, 1, "#9aa0b0");
  K.box(W, 0, -16.6, 46, 1.2);
  // floor light strips
  [-6, 6].forEach(function (x) { B.add(new T.BoxGeometry(0.15, 0.04, 30), V(x, 0.02, 1), null, 1, "#7ad8ff"); });
  // the bridge console at the window
  B.add(new T.BoxGeometry(10, 1.1, 1.6), V(0, 0.55, -13.6), null, 1, "#3a4252"); K.box(W, 0, -13.6, 10, 1.8);
  [-3, 0, 3].forEach(function (x) { B.add(new T.BoxGeometry(2.4, 0.06, 1.2), V(x, 1.15, -13.6), [-0.3, 0, 0], 1, "#2a3a6a"); K.chair(B, x, -11.6, Math.PI, "#e8ecf2"); });
  scene.add(B.build());
  var screens = []; [-3, 0, 3].forEach(function (x, k) { var sc = mesh(new T.PlaneGeometry(2.2, 1.0), std(["#3ad8ff", "#7ae08a", "#ffd36b"][k], { e: ["#2ab8e8", "#5ac06a", "#e8b84a"][k], ei: 0.7 }), x, 1.2, -13.55); sc.rotation.x = -Math.PI / 2 + 0.3; scene.add(sc); screens.push(sc); });
  // outside the window: Erid's orange sun ahead; Erid itself, and Earth, for the trip home
  var sun = C.glowSprite("#ffb060", 16, 0.95); sun.position.set(-40, 30, -170); scene.add(sun);
  var sunCore = C.glowSprite("#fff4d0", 4, 1); sun.add(sunCore);
  var eridTex = K.paint(512, 256, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c8986a"); gr.addColorStop(0.5, "#a87048"); gr.addColorStop(1, "#7a4a30"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (var k = 0; k < 40; k++) { g.fillStyle = "rgba(255,220,170," + (0.05 + Math.random() * 0.15) + ")"; g.fillRect(0, Math.random() * h, w, 2 + Math.random() * 8); } });
  var erid = new T.Mesh(new T.SphereGeometry(30, 48, 32), new T.MeshStandardMaterial({ map: eridTex, roughness: 0.8, emissive: "#2a1408", emissiveIntensity: 0.5 })); erid.position.set(60, -10, -190); scene.add(erid);
  var eridAtmo = C.glowSprite("#ffb070", 80, 0.35); eridAtmo.position.copy(erid.position); scene.add(eridAtmo);
  var earth = new T.Mesh(new T.SphereGeometry(10, 48, 32), new T.MeshStandardMaterial({ map: K.earthTex(), roughness: 0.6, emissive: "#0a1a3a", emissiveIntensity: 0.5 })); earth.position.set(-30, 18, -180); scene.add(earth);
  var earthAtmo = C.glowSprite("#7ab8ff", 28, 0.5); earthAtmo.position.copy(earth.position); scene.add(earthAtmo);
  W.ticks.push(function (t, dt) { erid.rotation.y += dt * 0.02; earth.rotation.y += dt * 0.03; screens.forEach(function (s, k) { s.material.emissiveIntensity = 0.6 + Math.sin(t * 2 + k) * 0.15; }); });

  // ======================================================================== A. the garden in space: twelve plants in glowing planters
  var GX = -12, GZ = -3, plants = [];
  var PB = K.Batch({ r: 0.6 });
  for (i = 0; i < 2; i++) { PB.add(new T.BoxGeometry(10.4, 0.9, 1.4), V(GX, 0.45, GZ - 2 + i * 4), null, 1, "#e8ecf2"); PB.add(new T.BoxGeometry(10, 0.1, 1.1), V(GX, 0.92, GZ - 2 + i * 4), null, 1, "#4a3424"); K.box(W, GX, GZ - 2 + i * 4, 10.6, 1.6); }
  scene.add(PB.build());
  var growLights = []; for (i = 0; i < 2; i++) { var gl = mesh(new T.BoxGeometry(10, 0.12, 0.4), std("#ff8ad8", { e: "#ff5ac8", ei: 1.4 }), GX, 3.4, GZ - 2 + i * 4); scene.add(gl); growLights.push(gl); var gg = C.glowSprite("#ff8ad8", 5, 0.25); gg.position.set(GX, 2.4, GZ - 2 + i * 4); gg.scale.set(14, 3, 1); scene.add(gg); }
  function plant(kind, x, z) {
    var g = new T.Group(); g.position.set(x, 0.95, z);
    var leaf = std(["#4aa84a", "#5ab85a", "#3a983a"][kind % 3], { r: 0.7 }), stem = std("#5a8a3a");
    var hgt = [0.9, 0.4, 1.1, 1.6, 0.4, 0.6, 0.5, 0.8, 0.4, 1.0, 0.5, 1.2][kind];
    g.add(mesh(new T.CylinderGeometry(0.03, 0.04, hgt, 5), stem, 0, hgt / 2, 0));
    for (var k = 0; k < 5; k++) { var lf = mesh(C.sphere(0.16 + (kind === 1 ? 0.1 : 0), 8, 6), leaf, Math.cos(k * 1.3) * 0.18, hgt * (0.3 + k * 0.14), Math.sin(k * 1.3) * 0.18); lf.scale.set(1, 0.45, 1.4); lf.rotation.y = k * 1.3; g.add(lf); }
    var fruit = ["#e83a3a", null, "#5aa83a", "#ffd84a", "#e83a5a", null, null, "#e8503a", "#ff8a2a", "#7ac85a", null, "#e8c86a"][kind];
    if (fruit) for (var f = 0; f < (kind === 3 ? 1 : 4); f++) g.add(mesh(C.sphere(kind === 3 ? 0.28 : 0.08, 10, 8), std(fruit, { r: 0.4, e: fruit, ei: 0.1 }), kind === 3 ? 0 : Math.cos(f * 1.7) * 0.2, kind === 3 ? hgt + 0.1 : hgt * (0.5 + f * 0.1), kind === 3 ? 0.1 : Math.sin(f * 1.7) * 0.2));
    if (kind === 3) g.add(mesh(new T.CylinderGeometry(0.3, 0.3, 0.05, 14), std("#ffb020", { e: "#ff9a10", ei: 0.2 }), 0, hgt + 0.1, 0.05));
    scene.add(g); return g;
  }
  for (i = 0; i < 12; i++) plants.push(plant(i, GX - 4.5 + (i % 6) * 1.8, GZ - 2 + Math.floor(i / 6) * 4));
  var stA = K.reveal(W, { items: plants, at: [GX + 1, GZ + 5.4], face: [GX, 1, GZ], cam: [GX + 4, 5.5, GZ + 10, GX - 0.6, 1, GZ], lift: 0.8, color: "#a8ff8a", sfx: "pop" });

  // ======================================================================== B. how long to Erid? the answers glow on the big window
  var ANS = ["32 years", "80 silent", "40 singing", "30 degrees"];
  var ansL = ANS.map(function (a, k) { var s = K.label(a, ["#ffe68a", "#9af0ff", "#ffb0d8", "#a8ff8a"][k], 4); s.position.set(-7.5 + k * 5, 6.2 + (k % 2) * 0.9, -16.4); scene.add(s); return s; });
  var stB = K.reveal(W, { items: ansL, at: [0, -9.2], face: [0, 4, -16], cam: [0, 5.2, -3.6, 0, 5.2, -16.5], lift: 0, color: "#ffe68a", sfx: "bell" });

  // ======================================================================== C. through the comet's tail: the Thimble flies (out at x = 600)
  var RX = 600, ship = CAST.buildStarship(); ship.scale.setScalar(0.3); scene.add(ship); K.tickable(W, ship);
  var path = []; for (i = 0; i <= 14; i++) path.push(V(RX + Math.sin(i * 0.9) * 10, Math.sin(i * 0.6) * 5, 60 - i * 34));
  var tail = C.field({ n: 900, r: 40, y0: -18, y1: 18, size: 0.5, color: "#bfe8ff", op: 0.6, wander: 0.6, vy: 0, pulse: true });
  tail.position.set(RX, 0, -170); tail.scale.set(1, 1, 6.5); scene.add(tail); W.ticks.push(function (t, dt) { tail.userData.tick(t, dt); });
  var comet = C.glowSprite("#e8fbff", 60, 0.9); comet.position.set(RX - 30, 20, -560); scene.add(comet);
  var cometCore = mesh(new T.IcosahedronGeometry(6, 1), std("#8a9aa8", { r: 1, flat: true, e: "#3a5a7a", ei: 0.4 }), RX - 30, 20, -560); scene.add(cometCore);
  var rideLight = new T.PointLight("#cfe8ff", 1.2, 200, 1.5); rideLight.position.set(RX, 30, -100); scene.add(rideLight);
  var iceM = std("#cfefff", { r: 0.25, m: 0.1, flat: true, e: "#3a7aa8", ei: 0.35 });
  var stC = K.ride(W, {
    path: path, craft: ship, n: 12, at: [0, -11.6], face: [0, 2, -16], camBack: 13, camUp: 4.6, camSide: 5, lookAhead: 14, lookUp: 0, hazSide: 3.4, hazUp: 0.4, blast: true, blastColor: "#cfefff", castUp: 2.5,
    hazard: function (k) { var g = new T.Group(); var ice = mesh(new T.IcosahedronGeometry(1.6 + (k % 3) * 0.5, 0), iceM); ice.scale.set(1, 0.8, 1.2); g.add(ice); var sm = mesh(new T.IcosahedronGeometry(0.6, 0), iceM, 1.5, 0.8, 0.5); g.add(sm); var gl2 = C.glowSprite("#9ad8ff", 5, 0.35); g.add(gl2); g.userData.spin = 0.4 + (k % 4) * 0.2; return g; },
    begin: function () { ship.userData.flame.visible = true; AUDIO.sfx("ignite"); },
    tick: function (t, dt, p, live) { if (live) B0.sky.position.copy(stC.enc.cam.pos); else B0.sky.position.set(0, 0, 0); if (live) ship.userData.parts.flameGlow.material.opacity = 0.3 + Math.sin(t * 20) * 0.08; },
    win: function () { AUDIO.sfx("fanfare"); return wait(0.8); },
  });

  // ======================================================================== D. the jump pods: twelve pods, lids close, soft blue lights
  var SX0 = 12, SZ0 = -3, pods = [];
  var podM = std("#e8ecf2", { m: 0.3, r: 0.35 }), lidM = new T.MeshStandardMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.4, roughness: 0.05, metalness: 0.4, depthWrite: false });
  for (i = 0; i < 12; i++) {
    var pg = new T.Group(), row = Math.floor(i / 6), col = i % 6;
    pg.position.set(SX0 - 5 + col * 2, 0, SZ0 - 2.2 + row * 4.6); pg.rotation.y = row ? Math.PI : 0; scene.add(pg);
    var bed = mesh(new T.CylinderGeometry(0.6, 0.6, 1.8, 16), podM, 0, 0.8, 0); bed.rotation.x = Math.PI / 2; pg.add(bed); [-0.9, 0.9].forEach(function (z) { pg.add(mesh(C.sphere(0.6, 16, 10), podM, 0, 0.8, z)); });
    var blanket = mesh(new T.BoxGeometry(0.9, 0.12, 1.3), std(["#ff8ad0", "#7ab8ff", "#ffd36b", "#a8ff8a", "#c8a8ff", "#ff9a6a"][col], { r: 1 }), 0, 1.32, 0.15); pg.add(blanket);
    var pillow = mesh(C.sphere(0.3, 10, 8), std("#ffffff"), 0, 1.3, -0.75); pillow.scale.set(1, 0.4, 0.6); pg.add(pillow);
    var lidPiv = new T.Group(); lidPiv.position.set(0.62, 0.9, 0); pg.add(lidPiv);
    var lid = mesh(new T.SphereGeometry(0.66, 20, 12, 0, Math.PI, 0, Math.PI), lidM, -0.62, 0, 0); lid.rotation.set(0, 0, Math.PI / 2); lid.rotation.set(-Math.PI / 2, 0, 0); lid.scale.set(1, 1.7, 1); lidPiv.add(lid); lid.castShadow = false;
    var pl = C.glowSprite("#7ab8ff", 2.2, 0); pl.position.y = 1.4; pg.add(pl);
    pg.userData = { lidPiv: lidPiv, gl: pl, blanket: blanket };
    pods.push(pg);
  }
  K.box(W, SX0, SZ0 - 2.2, 12.6, 1.6); K.box(W, SX0, SZ0 + 2.4, 12.6, 1.6);
  var stD = K.reveal(W, { items: pods, at: [SX0, SZ0 + 0.1], face: [SX0, 1, SZ0 - 2.2], cam: [SX0 - 1, 7, SZ0 + 9, SX0, 0.8, SZ0], lift: 1.4, color: "#9ad8ff", sfx: "bell",
    on: function (it, k) { it.userData.lidPiv.rotation.z = (1 - C.ease(k)) * 1.6; it.userData.gl.material.opacity = k * 0.7; },
    off: function (it) { it.userData.lidPiv.rotation.z = 1.6; it.userData.gl.material.opacity = 0; },
  });
  pods.forEach(function (p) { p.userData.lidPiv.rotation.z = 1.6; });

  // ======================================================================== RETURN A. goodbye gifts: twelve boxes from Erid, unwrapped
  var gifts = [], giftG = new T.Group(); scene.add(giftG);
  var GIFT = [["#ff7ab8", "crystal"], ["#7ad8ff", "shell"], ["#ffd36b", "beads"], ["#a8ff8a", "tower"], ["#c8a8ff", "drum"], ["#ff9a6a", "star"], ["#7af0d0", "chime"], ["#ffb0d8", "crystal"], ["#9ad8ff", "map"], ["#ffe68a", "stone"], ["#d8a860", "thimble"], ["#ff5a8a", "heart"]];
  GIFT.forEach(function (gd, k) {
    var g = new T.Group(), a = k / 12 * Math.PI * 2; g.position.set(Math.cos(a) * 4.2, 0, 5 + Math.sin(a) * 3.2); giftG.add(g);
    var boxM = std(gd[0], { r: 0.5 }), rib = std("#ffffff", { r: 0.4 });
    g.add(mesh(new T.BoxGeometry(0.9, 0.7, 0.9), boxM, 0, 0.35, 0)); g.add(mesh(new T.BoxGeometry(0.95, 0.72, 0.16), rib, 0, 0.35, 0));
    var lid2 = new T.Group(); lid2.position.y = 0.72; g.add(lid2);
    lid2.add(mesh(new T.BoxGeometry(1.0, 0.14, 1.0), boxM)); lid2.add(mesh(new T.BoxGeometry(1.02, 0.16, 0.16), rib)); lid2.add(mesh(C.sphere(0.12, 8, 6), rib, 0, 0.12, 0));
    var prize = new T.Group(); prize.position.y = 0.9; g.add(prize);
    var pm = std(gd[0], { e: gd[0], ei: 0.8, r: 0.2, flat: true });
    if (gd[1] === "crystal" || gd[1] === "stone") { var cc = mesh(new T.OctahedronGeometry(0.25, 0), pm); cc.scale.y = 1.8; prize.add(cc); }
    else if (gd[1] === "shell") { var sh = mesh(new T.ConeGeometry(0.2, 0.5, 12), pm); sh.rotation.z = 1.2; prize.add(sh); }
    else if (gd[1] === "beads") { for (var b = 0; b < 10; b++) prize.add(mesh(C.sphere(0.05, 6, 4), pm, Math.cos(b / 10 * 6.28) * 0.24, 0, Math.sin(b / 10 * 6.28) * 0.24)); }
    else if (gd[1] === "tower") { for (var tt = 0; tt < 4; tt++) prize.add(mesh(new T.CylinderGeometry(0.18 - tt * 0.03, 0.2 - tt * 0.03, 0.14, 6), pm, 0, tt * 0.15, 0)); }
    else if (gd[1] === "drum") prize.add(mesh(new T.CylinderGeometry(0.22, 0.22, 0.25, 14), pm));
    else if (gd[1] === "star") prize.add(C.letterSprite("★", gd[0], 0.7));
    else if (gd[1] === "heart") prize.add(C.letterSprite("♥", gd[0], 0.7));
    else if (gd[1] === "chime") { for (var ch = 0; ch < 4; ch++) prize.add(mesh(new T.CylinderGeometry(0.03, 0.03, 0.3 + ch * 0.08, 6), pm, -0.12 + ch * 0.08, 0, 0)); }
    else if (gd[1] === "map") prize.add(mesh(new T.BoxGeometry(0.5, 0.02, 0.36), pm));
    else prize.add(mesh(new T.CylinderGeometry(0.15, 0.2, 0.3, 12), pm));
    g.userData = { lid: lid2, prize: prize };
    gifts.push(g);
  });
  K.round(W, 0, 5, 1.2);
  var stR1 = K.reveal(W, { items: gifts, at: [0, 10.6], face: [0, 0.6, 5], cam: [0, 7.5, 14.5, 0, 0.4, 4.6], lift: 1.2, color: "#ffd0f0", sfx: "pop",
    on: function (it, k) { var u = it.userData; u.lid.position.set(0, 0.72 + Math.sin(Math.min(1, k * 1.5) * Math.PI / 2) * 0.8, k * 0.6); u.lid.rotation.x = k * 1.2; u.prize.visible = k > 0.3; u.prize.scale.setScalar(Math.max(0.01, C.easeOut((k - 0.3) / 0.7))); u.prize.position.y = 0.9 + k * 0.4; },
    off: function (it) { var u = it.userData; u.lid.position.set(0, 0.72, 0); u.lid.rotation.x = 0; u.prize.visible = false; },
  });
  W.ticks.push(function (t) { gifts.forEach(function (g, k) { if (g.userData.prize.visible) g.userData.prize.rotation.y = t * 1.2 + k; }); });

  // ======================================================================== RETURN B. Earth listens: a hologram globe, twelve places light up
  var holo = new T.Group(); holo.position.set(0, 4.6, -9); scene.add(holo);
  var globeM = new T.MeshStandardMaterial({ map: K.earthTex(), transparent: true, opacity: 0.85, emissive: "#3a8ac8", emissiveIntensity: 0.6, roughness: 0.5 });
  var globe = mesh(new T.SphereGeometry(2.6, 48, 32), globeM); holo.add(globe);
  var gridM = new T.MeshBasicMaterial({ color: "#7ad8ff", wireframe: true, transparent: true, opacity: 0.18 }); holo.add(new T.Mesh(new T.SphereGeometry(2.66, 24, 16), gridM));
  var base = mesh(new T.CylinderGeometry(1.4, 1.8, 0.5, 24), std("#3a4252", { m: 0.6 }), 0, 0.25, -9); scene.add(base); K.round(W, 0, -9, 1.9);
  var beamH = C.glowSprite("#7ad8ff", 6, 0.35); beamH.position.set(0, 2, -9); beamH.scale.set(3, 6, 1); scene.add(beamH);
  var CITIES = [[33.4, -112], [29.8, -95.4], [51.5, -0.1], [6.5, 3.4], [30, 31.2], [19, 72.8], [39.9, 116.4], [35.7, 139.7], [-33.9, 151.2], [-22.9, -43.2], [19.4, -99.1], [-1.3, 36.8]];
  var pins = CITIES.map(function (c) {
    var la = c[0] * Math.PI / 180, lo = c[1] * Math.PI / 180;
    // the earth texture maps longitude -180..180 across u = 0..1; three's sphere u starts at -x and goes around
    var p = V(-Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)).multiplyScalar(2.7);
    var pin = new T.Group(); pin.position.copy(p); globe.add(pin);
    var dot = mesh(C.sphere(0.09, 8, 6), std("#ffd36b", { e: "#ffb020", ei: 0 })); pin.add(dot);
    var ring = C.glowSprite("#ffd36b", 0.9, 0); pin.add(ring);
    pin.userData = { dot: dot, ring: ring };
    return pin;
  });
  var spinG = 0.15;
  W.ticks.push(function (t, dt) { globe.rotation.y += dt * spinG; pins.forEach(function (p, k) { if (p.userData.dot.material.emissiveIntensity > 0) p.userData.ring.material.opacity = 0.5 + Math.sin(t * 4 + k) * 0.35; }); });
  var stR2 = K.reveal(W, { items: pins, at: [0, -3.2], face: [0, 4.6, -9], cam: [3, 5.6, -1.4, 0, 4.4, -9], lift: 0, color: "#ffd36b", sfx: false,
    on: function (it, k) { it.userData.dot.material.emissiveIntensity = k * 2; it.userData.ring.material.opacity = k * 0.8; },
    off: function (it) { it.userData.dot.material.emissiveIntensity = 0; it.userData.ring.material.opacity = 0; },
    onHit: function (i, it) { var lo = CITIES[(i - 1) % 12][1] * Math.PI / 180, g0 = globe.rotation.y, want = -lo - Math.PI / 2; while (want - g0 > Math.PI) want -= Math.PI * 2; while (g0 - want > Math.PI) want += Math.PI * 2; spinG = 0; tw(0.5, function (q) { globe.rotation.y = C.lerp(g0, want, C.ease(q)); }); },
    reset: function () { spinG = 0.15; }, done: function () { spinG = 0.15; },
  });
  // the sfx "chord" needs notes: give it a little rising arpeggio per city
  stR2.enc.hit = (function (h) { return function (i) { AUDIO.sfx("chord", [[60, 64, 67], [62, 66, 69], [64, 67, 71], [65, 69, 72]][(i - 1) % 4]); return h(i); }; })(stR2.enc.hit);

  function show(set) {
    var ret = set === "return";
    gifts.forEach(function (g) { g.visible = ret; }); holo.visible = ret; base.visible = ret; beamH.visible = ret;
    ansL.forEach(function (l) { l.visible = !ret; });
    erid.position.set(ret ? 70 : 60, ret ? -30 : -10, ret ? -220 : -190); erid.scale.setScalar(ret ? 0.6 : 1); eridAtmo.position.copy(erid.position); eridAtmo.scale.setScalar(ret ? 48 : 80);
    earth.visible = earthAtmo.visible = ret; sun.visible = !ret;
  }
  W.sets = {
    ship: { stages: [stA, stB, stC, stD], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-18, 10], [18, 12], [-4, 2], [18, -10], [-19, -12], [8, 14]], hatSpot: [20, 6],
      enter: function () { show("ship"); ECHO.on(false); CAST.eridMode(false); },
      setStage: function (s) { ansL.forEach(function (l, k) { l.visible = s >= 1; }); },
      look: { bloom: 0.7, vig: 0.4, warm: -0.02 } },
    return: { stages: [stR1, stR2], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-18, 10], [18, 12], [-12, 6], [12, 8]], hatSpot: [-19, -12],
      enter: function () { show("return"); ECHO.on(false); CAST.eridMode(false); plants.forEach(function (p) { p.visible = true; p.scale.copy(p.userData.s0 || V(1, 1, 1)); }); pods.forEach(function (p) { p.userData.lidPiv.rotation.z = 1.6; }); },
      setStage: function () { },
      look: { bloom: 0.7, vig: 0.4, warm: 0.02 } },
  };
  W.stages = W.sets.ship.stages; W.spawn = W.sets.ship.spawn; W.letterSpots = W.sets.ship.letterSpots; W.hatSpot = W.sets.ship.hatSpot; W.setStage = W.sets.ship.setStage; W.look = W.sets.ship.look;
  W.objs = { ship: ship, erid: erid, earth: earth, sun: sun, path: path, RX: RX, comet: comet, plants: plants, pods: pods, gifts: gifts, globe: globe, show: show };
  return W;
});
