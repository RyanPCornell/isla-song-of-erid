// ============================================================================
//  CHAPTERS 1 and 12: THE BACKYARD, SCOTTSDALE
//  Isla's backyard at dusk: the back of the house with a lit patio, a little
//  pool, gravel and desert plants, a block wall, Camelback Mountain on the
//  horizon, and the radio dish on its concrete pad.
//    yard: A. Building the Dish  B. Aiming (math)  C. Tuning the Receiver  D. The Song in the Static
//    fair: A. Tik Meets Earth Animals  B. The Last Bee
// ============================================================================
KIT.register("yard", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("yard"), r = C.rng(480), i;
  var B0 = W.B0 = K.base({
    fog: "#c88a80", fogNear: 70, fogFar: 220,
    sky: { top: "#3a3a8a", mid: "#e88a6a", bot: "#ffd8a0", sunDir: V(-0.8, 0.08, -0.3), sun: "#ffb070", sunSize: 1.4, stars: 0.3 },
    env: ["#8a8ac8", "#e8a888", "#8a6a50"],
    light: { sky: "#ffd8c0", ground: "#8a6a50", hemi: 0.42, sun: "#ff9a6a", sunI: 1.0, sunPos: V(-40, 14, -10), shadowR: 34 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return x > -19 && x < 19 && z > -12.6 && z < 17; };
  var ground = W.ground = C.terrain(260, 120, function (x, z) { var d = Math.max(Math.abs(x) - 20, Math.abs(z - 2) - 16, 0); return d > 0 ? C.fbm(x * 0.02, z * 0.02) * 6 * Math.min(1, d / 30) : 0; },
    function (x, z) { var n = C.noise(x * 0.5, z * 0.5); if (Math.abs(x) < 20 && z > -9 && z < 18) { if (Math.abs(x) < 3.5 && z > 2) return n > 0.5 ? "#c0ae96" : "#b8a690"; return n > 0.6 ? "#a8866a" : n > 0.3 ? "#9c7c60" : "#927258"; } return n > 0.5 ? "#a8805a" : "#98704e"; });
  scene.add(ground); W.floors = [ground];
  var B = K.Batch({ r: 0.85 });
  // ---- the back of the house, with a covered patio
  B.add(new T.BoxGeometry(40, 7, 6), V(0, 3.5, -17), null, 1, "#e8d4b4");
  B.add(new T.BoxGeometry(42, 0.5, 8), V(0, 7.2, -16.5), [0.08, 0, 0], 1, "#a85a3a");
  B.add(new T.BoxGeometry(24, 0.25, 6), V(-2, 3.4, -11.2), null, 1, "#c8a888");   // patio cover
  [-13, -6, 2, 9].forEach(function (x) { B.add(new T.BoxGeometry(0.4, 3.4, 0.4), V(x, 1.7, -8.6), null, 1, "#e8d8c0"); K.box(W, x, -8.6, 0.5, 0.5); });
  B.add(new T.BoxGeometry(24, 0.12, 6), V(-2, 0.06, -11.2), null, 1, "#d8c8b0");   // patio slab
  for (i = 0; i < 4; i++) K.window2(scene, -14 + i * 7, 2.4, -13.95, 3, 2.2, 0, "#ffd890");
  B.add(new T.BoxGeometry(2, 3, 0.2), V(13, 1.5, -13.9), null, 1, "#7a4a2a");   // back door
  // patio table, chairs and the old radio
  B.add(new T.CylinderGeometry(1.2, 1.2, 0.08, 20), V(-7, 1.0, -11), null, 1, "#f0ece4"); B.add(new T.CylinderGeometry(0.08, 0.08, 1, 8), V(-7, 0.5, -11), null, 1, "#5a5a60"); K.round(W, -7, -11, 1.4);
  [[-8.6, -11], [-5.4, -11]].forEach(function (p) { K.chair(B, p[0], p[1], p[0] < -7 ? Math.PI / 2 : -Math.PI / 2, "#3a6a8a"); });
  // ---- the pool
  B.add(new T.BoxGeometry(9.4, 0.3, 5.4), V(-11, 0.12, 6), null, 1, "#e8e0d0");
  var pool = mesh(new T.PlaneGeometry(8.4, 4.4), std("#3ab8d8", { r: 0.05, m: 0.3, e: "#0a5a7a", ei: 0.4 }), -11, 0.29, 6); pool.rotation.x = -Math.PI / 2; scene.add(pool); K.box(W, -11, 6, 9.4, 5.4);
  // ---- block wall around the yard, with Camelback beyond
  [[0, -13.8, 40, 0], [-20, 2, 32, 1], [20, 2, 32, 1], [-11, 18, 18, 0], [11, 18, 18, 0]].forEach(function (w) {
    if (w[1] === -13.8) return;
    B.add(new T.BoxGeometry(w[3] ? 0.5 : w[2], 2, w[3] ? w[2] : 0.5), V(w[0], 1, w[1]), null, 1, "#c8a888");
    B.add(new T.BoxGeometry(w[3] ? 0.7 : w[2], 0.15, w[3] ? w[2] : 0.7), V(w[0], 2.05, w[1]), null, 1, "#b08a6a");
  });
  B.add(new T.BoxGeometry(4, 2, 0.5), V(0, 1, 18.6), null, 1, "#6a4a30");   // the side gate
  // Camelback Mountain and the far hills
  [[-60, -120, 40, 22, "#a86a5a"], [-20, -130, 30, 30, "#9a5a4a"], [40, -140, 70, 18, "#b07a64"], [120, -60, 50, 14, "#b88a70"], [-130, -20, 60, 16, "#b07a64"]].forEach(function (m) {
    B.add(new T.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), V(m[0], 0, m[1]), null, [m[2], m[3], m[2] * 0.5], m[4]);
  });
  // desert plants: palo verde, saguaro, agave, barrel cactus, bougainvillea
  function paloverde(x, z, s) {
    B.add(new T.CylinderGeometry(0.12 * s, 0.2 * s, 2.2 * s, 6), V(x, 1.1 * s, z), [0, 0, 0.15], 1, "#8ab84a");
    for (var k = 0; k < 6; k++) B.add(new T.SphereGeometry(1.1 * s, 10, 8), V(x + Math.cos(k) * 1.3 * s, 2.6 * s + (k % 2) * 0.4, z + Math.sin(k) * 1.3 * s), null, [1, 0.55, 1], k % 2 ? "#a8c860" : "#98b850");
    K.round(W, x, z, 0.5);
  }
  paloverde(-15, -4, 1.3); paloverde(15, 10, 1.1); paloverde(16, -6, 1.2);
  [[-16, 13, 1.6], [12, -2, 1.3], [-4, 15, 1.1]].forEach(function (c) { K.addCactus(B, c[0], c[1], c[2]); K.round(W, c[0], c[1], 0.7); });
  for (i = 0; i < 14; i++) { var ax = (r() - 0.5) * 34, az = 4 + r() * 13; if (Math.abs(ax) < 4 || (ax < -5 && az < 10)) continue; for (var l = 0; l < 7; l++) { var a = l / 7 * 6.28; B.add(new T.ConeGeometry(0.12, 1.1, 4), V(ax + Math.cos(a) * 0.25, 0.4, az + Math.sin(a) * 0.25), [Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7], 1, "#6a9a7a"); } }
  for (i = 0; i < 30; i++) { var bx = (r() - 0.5) * 36, bz = -8 + r() * 25; if (Math.abs(bx) < 5 && bz > -4 && bz < 4) continue; K.addRock(B, bx, 0, bz, 0.2 + r() * 0.3, ["#a88a6a", "#8a7058"][i % 2], r); }
  for (i = 0; i < 16; i++) B.add(new T.SphereGeometry(0.45, 8, 6), V(-19.4, 2.2 + (i % 3) * 0.4, -10 + i * 1.6), null, 1, i % 3 ? "#e83a8a" : "#c82a7a");   // bougainvillea on the wall
  // string lights over the patio
  var bulbs = [];
  for (i = 0; i < 18; i++) { var bl = C.glowSprite("#ffd890", 0.9, 0.9); var bxp = -13 + i * 1.3; bl.position.set(bxp, 3.1 - Math.sin(i / 17 * Math.PI) * 0.4, -8.4); scene.add(bl); bulbs.push(bl); }
  // ---- the dish pad
  B.add(new T.CylinderGeometry(1.9, 1.9, 0.2, 24), V(4, 0.1, -1), null, 1, "#9a968e");
  scene.add(B.build());
  K.round(W, 4, -1, 1.6);

  // ======================================================================== A. the backyard dish, built piece by piece
  var dish = new T.Group(); dish.position.set(4, 0.2, -1); scene.add(dish);
  var frameM = std("#b8bcc4", { m: 0.7, r: 0.35 }), petalM = std("#e8ecf0", { m: 0.35, r: 0.4, side: T.DoubleSide });
  var pole = mesh(new T.CylinderGeometry(0.12, 0.16, 2.6, 10), frameM, 0, 1.3, 0); dish.add(pole);
  var yaw = new T.Group(); yaw.position.y = 2.6; dish.add(yaw);
  var yoke = mesh(new T.BoxGeometry(1.2, 0.3, 0.3), frameM, 0, 0, 0); yaw.add(yoke);
  var tilt = new T.Group(); yaw.add(tilt); tilt.rotation.x = -0.25; yaw.rotation.y = 0.6;
  var D = 3.2, f = D * 0.4, petals = [];
  for (i = 0; i < 8; i++) {
    var pts = []; for (var k2 = 0; k2 <= 12; k2++) { var x = 0.15 + k2 / 12 * (D / 2 - 0.15); pts.push(new T.Vector2(x, x * x / (4 * f))); }
    var pm = new T.Mesh(new T.LatheGeometry(pts, 6, i / 8 * Math.PI * 2, Math.PI * 2 / 8 * 0.97), petalM); pm.castShadow = true;
    pm.rotation.x = Math.PI / 2; pm.position.z = 0.2; tilt.add(pm); petals.push(pm);
  }
  var feed = mesh(new T.CylinderGeometry(0.12, 0.09, 0.3, 12), std("#5a6070", { m: 0.6 }), 0, 0, 0.2 + f * 0.9); feed.rotation.x = Math.PI / 2; tilt.add(feed);
  var struts = new T.Group(); tilt.add(struts);
  for (i = 0; i < 3; i++) { var aa = i / 3 * 6.28 + 0.5, from = V(Math.cos(aa) * 1.4, Math.sin(aa) * 1.4, 0.2 + 1.96 / (4 * f)), to = V(0, 0, 0.2 + f * 0.9), len = from.distanceTo(to);
    var st = mesh(new T.CylinderGeometry(0.02, 0.02, len, 5), frameM); st.position.copy(from).add(to).multiplyScalar(0.5); st.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize()); struts.add(st); }
  var cable = C.thread([V(4, 0.25, -1), V(-1, 0.1, -5), V(-6, 0.15, -9), V(-7, 1.05, -11)], "#3a3a44", { r: 0.04, core: "#2a2a30", op: 0.9 }); scene.add(cable);
  var dishGlow = C.glowSprite("#9ad8ff", 2.2, 0); dishGlow.position.set(0, 0, 0.2 + f * 0.9); tilt.add(dishGlow);
  var partsA = [pole, yoke].concat(petals).concat([feed, struts]);
  var stA = K.reveal(W, { items: partsA, at: [4, 4.4], face: [4, 1.8, -1], cam: [9.5, 4.6, 6.5, 3.6, 2, -1.2], color: "#ffe68a", sfx: "place",
    done: function () { cable.visible = true; }, reset: function () { cable.visible = false; } });

  // ======================================================================== B. aiming (math): the dish turns, then tips up
  var stB = K.stage(W, { at: [4, 4.4], face: [4, 2.4, -1], cam: [-1.5, 3.8, 6.5, 4, 2.6, -1.5],
    target: function () { var p = V(); dishGlow.getWorldPosition(p); return p; },
    hit: function (i) {
      var y0 = yaw.rotation.y, x0 = tilt.rotation.x, y1 = i === 1 ? -1.2 : yaw.rotation.y, x1 = i === 2 ? -1.05 : i === 3 ? -1.0 : x0;
      AUDIO.sfx("hum");
      return tw(1.1, function (k) { yaw.rotation.y = C.lerp(y0, y1, C.ease(k)); tilt.rotation.x = C.lerp(x0, x1, C.ease(k)); dishGlow.material.opacity = Math.sin(k * Math.PI) * 0.8; });
    },
    reset: function () { yaw.rotation.y = 0.6; tilt.rotation.x = -0.25; }, done: function () { yaw.rotation.y = -1.2; tilt.rotation.x = -1.0; },
  });

  // ======================================================================== C. tuning: twelve LEDs on the old radio, and a dial that turns
  var radio = new T.Group(); radio.position.set(-7, 1.04, -11); radio.rotation.y = 0.3; scene.add(radio);
  radio.add(mesh(new T.BoxGeometry(1.2, 0.6, 0.45), std("#6a4a30", { r: 0.6 }), 0, 0.3, 0));
  radio.add(mesh(new T.BoxGeometry(0.5, 0.42, 0.02), std("#2a2a2a", { r: 0.9 }), -0.28, 0.3, 0.23));
  var dial = mesh(new T.CylinderGeometry(0.11, 0.11, 0.06, 16), std("#d8c8a0", { m: 0.6 }), 0.36, 0.3, 0.25); dial.rotation.x = Math.PI / 2; radio.add(dial);
  dial.add(mesh(new T.BoxGeometry(0.02, 0.1, 0.02), std("#2a2a2a"), 0, 0.03, 0.05));
  radio.add(mesh(new T.CylinderGeometry(0.01, 0.01, 1.2, 4), frameM, 0.45, 0.9, -0.1));
  var leds = [];
  for (i = 0; i < 12; i++) { var led = mesh(new T.BoxGeometry(0.05, 0.08, 0.02), std(i < 8 ? "#5aff8a" : i < 11 ? "#ffd84a" : "#ff5a4a", { e: i < 8 ? "#3aff6a" : i < 11 ? "#ffc020" : "#ff3a2a", ei: 0 }), 0.03 + (i % 6) * 0.065, 0.48 - Math.floor(i / 6) * 0.1, 0.23); radio.add(led); leds.push(led); }
  var wave = new T.Group(); wave.position.set(-7, 2.4, -10.6); scene.add(wave);   // a glowing sine wave above the radio, getting cleaner
  var wPts = []; for (i = 0; i < 80; i++) wPts.push(V(0, 0, 0));
  var wGeo = new T.BufferGeometry().setFromPoints(wPts), wLine = new T.Line(wGeo, new T.LineBasicMaterial({ color: "#9af0ff", transparent: true, opacity: 0 })); wave.add(wLine);
  var clean = 0;
  W.ticks.push(function (t) {
    if (wLine.material.opacity <= 0) return;
    var a = wGeo.attributes.position;
    for (var q = 0; q < 80; q++) { var x = (q / 79 - 0.5) * 3; a.setXYZ(q, x, Math.sin(x * 5 + t * 4) * 0.25 * clean + (Math.random() - 0.5) * 0.5 * (1 - clean), 0); }
    a.needsUpdate = true;
  });
  var stC = K.reveal(W, { items: leds, at: [-7, -7.6], face: [-7, 1.4, -11], cam: [-8.7, 2.7, -7.0, -7, 1.45, -11], lift: 0.1, color: "#9af0ff", sfx: "tick",
    on: function (it, k) { it.material.emissiveIntensity = k * 2.2; },
    off: function (it) { it.material.emissiveIntensity = 0; },
    onHit: function (i) { var d0 = dial.rotation.y; wLine.material.opacity = 0.9; tw(0.6, function (k) { dial.rotation.y = d0 + k * 0.4; clean = Math.min(1, (i - 1 + k) / 12); }); },
    reset: function () { dial.rotation.y = 0; clean = 0; wLine.material.opacity = 0; }, done: function () { clean = 1; wLine.material.opacity = 0.9; },
  });

  // ======================================================================== D. the song in the static: twelve notes float up into the night
  var SONG = [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [65, 69, 72], [64, 67, 71], [62, 65, 69], [60, 64, 67], [67, 71, 74], [69, 72, 76], [72, 76, 79]];
  var notes = [];
  for (i = 0; i < 12; i++) {
    var nt = C.letterSprite(["♪", "♫", "♩"][i % 3], ["#9af0ff", "#ffd36b", "#ff9ad0", "#c8a8ff"][i % 4], 1.1);
    var a3 = i / 11 * Math.PI;
    nt.position.set(4 + Math.cos(a3) * 7, 5 + Math.sin(a3) * 5 + i * 0.25, -6 - i * 0.6); scene.add(nt); notes.push(nt);
    var halo = C.glowSprite(["#9af0ff", "#ffd36b", "#ff9ad0", "#c8a8ff"][i % 4], 2.4, 0.6); nt.add(halo);
  }
  var stD = K.reveal(W, { items: notes, at: [1.5, 6], face: [4, 6, -8], cam: [0, 2.2, 12, 4, 6.5, -6], lift: 0, color: "#c8f0ff", sfx: false,
    onHit: function (i) { AUDIO.sfx("chord", SONG[(i - 1) % 12]); dishGlow.material.opacity = 0.9; tw(0.8, function (k) { dishGlow.material.opacity = 0.9 * (1 - k); }); },
  });
  W.ticks.push(function (t) { notes.forEach(function (n, k) { if (n.visible) n.position.y += Math.sin(t * 1.5 + k) * 0.003; }); });

  // ======================================================================== the fair: tables, balloons, a banner, the pets, the podium
  var fair = new T.Group(); scene.add(fair);
  var FB = K.Batch({ r: 0.8 });
  [[-12, 0], [-12, 10], [12, 4], [12, 13], [-4, 12]].forEach(function (p, k) {
    FB.add(new T.BoxGeometry(3.4, 0.1, 1.4), V(p[0], 1, p[1]), null, 1, "#f4f0e8"); FB.add(new T.BoxGeometry(3.2, 1, 1.2), V(p[0], 0.5, p[1]), null, 1, ["#3a6ac8", "#c83a6a", "#3ab87a", "#e8a03a", "#7a5ac8"][k]);
    FB.add(new T.BoxGeometry(1.8, 1.2, 0.05), V(p[0], 1.7, p[1] - 0.4), [-0.1, 0, 0], 1, "#ffffff");   // trifold poster
    FB.add(new T.BoxGeometry(0.9, 1.1, 0.05), V(p[0] - 1.3, 1.65, p[1] - 0.3), [-0.1, 0.5, 0], 1, "#fff4d0"); FB.add(new T.BoxGeometry(0.9, 1.1, 0.05), V(p[0] + 1.3, 1.65, p[1] - 0.3), [-0.1, -0.5, 0], 1, "#fff4d0");
  });
  FB.add(new T.BoxGeometry(3, 1, 2), V(0, 0.5, -6.6), null, 1, "#8a5a3a"); FB.add(new T.CylinderGeometry(0.03, 0.03, 1.4, 6), V(0, 1.7, -6.2), null, 1, "#2a2a30");   // podium and mic
  fair.add(FB.build());
  var banner = new T.Mesh(new T.PlaneGeometry(10, 1.6), new T.MeshStandardMaterial({ map: C.textTex("CUL-DE-SAC SCIENCE FAIR", { w: 1024, h: 160, size: 84, color: "#c83a6a", bg: "#fff8e8" }), side: T.DoubleSide }));
  banner.position.set(-2, 5.2, -8.4); fair.add(banner);
  var balloons = [];
  for (i = 0; i < 12; i++) {
    var bcol = ["#ff5a8a", "#ffd84a", "#5ab8ff", "#7ae08a", "#c87aff"][i % 5];
    var bg = new T.Group(); bg.position.set(-14 + (i % 6) * 5.6, 0, -6 + Math.floor(i / 6) * 22); fair.add(bg);
    var bb = mesh(C.sphere(0.5, 16, 12), std(bcol, { r: 0.25, e: bcol, ei: 0.15 }), 0, 3.4, 0); bb.scale.y = 1.15; bg.add(bb);
    bg.add(C.thread([V(0, 0.1, 0), V(0.1, 1.5, 0), V(0, 2.8, 0)], "#ffffff", { r: 0.01 }));
    balloons.push(bb);
  }
  W.ticks.push(function (t) { if (!fair.visible) return; balloons.forEach(function (b, k) { b.position.y = 3.4 + Math.sin(t * 1.3 + k) * 0.15; }); });

  // the pets: twelve animals for Tik to meet (a simple, friendly animal builder)
  function critter(o) {
    var g = new T.Group(), fur = std(o.c, { r: 0.9 }), dk = std(o.d || "#2a2018", { r: 0.6 });
    if (o.bird) {
      var bd = mesh(C.sphere(0.22 * o.s, 14, 10), fur, 0, 0.3 * o.s, 0); bd.scale.set(0.9, 0.9, 1.25); g.add(bd);
      var hd = mesh(C.sphere(0.13 * o.s, 12, 10), o.head ? std(o.head) : fur, 0, 0.5 * o.s, 0.2 * o.s); g.add(hd);
      var bk = mesh(new T.ConeGeometry(0.04 * o.s, 0.12 * o.s, 6), std("#e8a040"), 0, 0.49 * o.s, 0.35 * o.s); bk.rotation.x = Math.PI / 2; g.add(bk);
      if (o.tail) { var tl = mesh(new T.BoxGeometry(0.06 * o.s, 0.04 * o.s, 0.7 * o.s), dk, 0, 0.36 * o.s, -0.5 * o.s); tl.rotation.x = -0.4; g.add(tl); }
      [-1, 1].forEach(function (s) { g.add(mesh(C.sphere(0.025 * o.s, 6, 4), dk, s * 0.08 * o.s, 0.53 * o.s, 0.3 * o.s)); });
      return g;
    }
    if (o.ape) {
      var ab = mesh(C.sphere(0.35, 14, 10), fur, 0, 0.7, 0); ab.scale.y = 1.2; g.add(ab);
      var ah = mesh(C.sphere(0.25, 14, 10), fur, 0, 1.25, 0.05); g.add(ah); g.add(mesh(C.sphere(0.17, 12, 8), std("#d8b898"), 0, 1.2, 0.2));
      [-1, 1].forEach(function (s) { g.add(mesh(C.sphere(0.08, 8, 6), std("#d8b898"), s * 0.25, 1.28, 0)); g.add(mesh(C.sphere(0.03, 6, 4), dk, s * 0.08, 1.3, 0.28)); var arm = mesh(new T.CylinderGeometry(0.07, 0.06, 0.7, 8), fur, s * 0.38, 0.6, 0.05); arm.rotation.z = s * 0.3; g.add(arm); });
      return g;
    }
    var L = o.len || 1, H = o.h || 0.45, s2 = o.s || 1;
    var body = mesh(new T.CylinderGeometry(0.2 * s2, 0.2 * s2, L * 0.8, 12), fur, 0, H + 0.1, 0); body.rotation.x = Math.PI / 2; g.add(body);
    g.add(mesh(C.sphere(0.2 * s2, 12, 10), fur, 0, H + 0.1, L * 0.4)); g.add(mesh(C.sphere(0.2 * s2, 12, 10), fur, 0, H + 0.1, -L * 0.4));
    if (o.wrinkle) for (var w = 0; w < 4; w++) { var wr = mesh(new T.TorusGeometry(0.21 * s2, 0.03, 6, 14), fur, 0, H + 0.1, -0.2 + w * 0.14); g.add(wr); }
    var head = new T.Group(); head.position.set(0, H + 0.32 * s2, L * 0.5 + 0.12); g.add(head);
    head.add(mesh(C.sphere(0.2 * s2, 14, 10), o.cat ? fur : fur));
    var snout = mesh(C.sphere(0.12 * s2, 10, 8), o.muzzle ? std(o.muzzle) : fur, 0, -0.05, 0.17 * s2); snout.scale.z = o.cat ? 0.6 : 1.3; head.add(snout);
    head.add(mesh(C.sphere(0.04 * s2, 6, 4), dk, 0, -0.02, 0.32 * s2 * (o.cat ? 0.7 : 1)));
    if (o.beard) head.add(mesh(C.sphere(0.1 * s2, 8, 6), std("#c8c8c8"), 0, -0.15, 0.2 * s2));
    [-1, 1].forEach(function (s) {
      head.add(mesh(C.sphere(0.035 * s2, 8, 6), dk, s * 0.09 * s2, 0.06, 0.16 * s2));
      var ear = o.cat || o.pointy ? mesh(new T.ConeGeometry(0.07 * s2, 0.18 * s2, 4), o.d && o.pointy ? dk : fur, s * 0.12 * s2, 0.2 * s2, 0) : mesh(C.sphere(0.09 * s2, 8, 6), o.d ? dk : fur, s * 0.17 * s2, 0.02, 0);
      if (!(o.cat || o.pointy)) ear.scale.set(0.5, 1.5, 0.9); head.add(ear);
      [L * 0.32, -L * 0.32].forEach(function (z) { g.add(mesh(new T.CylinderGeometry(0.05 * s2, 0.045 * s2, H + 0.05, 6), o.legs ? std(o.legs) : fur, s * 0.12 * s2, H / 2, z)); });
    });
    if (o.spots) for (var sp2 = 0; sp2 < 5; sp2++) g.add(mesh(C.sphere(0.08, 6, 4), std(o.spots), (sp2 % 2 ? 1 : -1) * 0.16, H + 0.2, -0.3 + sp2 * 0.15));
    var tail = mesh(new T.CylinderGeometry(0.03 * s2, 0.04 * s2, o.cat ? 0.7 : 0.35, 6), fur, 0, H + 0.3, -L * 0.5 - 0.1); tail.rotation.x = o.cat ? -0.3 : -0.9; g.add(tail);
    g.userData.head = head;
    return g;
  }
  var PETS = [
    ["Dachshund", { c: "#9a5a2a", len: 1.3, h: 0.2, d: "#6a3a1a" }], ["Schnauzer", { c: "#8a8a90", len: 0.9, h: 0.4, beard: true, pointy: true, d: "#5a5a60" }],
    ["Doberman", { c: "#2a1e1a", len: 1.1, h: 0.7, s: 1.15, muzzle: "#a8642a", legs: "#a8642a", pointy: true }], ["Shar-Pei", { c: "#c8905a", len: 0.9, h: 0.4, wrinkle: true, s: 1.2 }],
    ["Calico Cat", { c: "#f4ece0", len: 0.7, h: 0.3, cat: true, s: 0.8, spots: "#e8902a" }], ["Quail", { bird: true, c: "#9a7a5a", s: 1, head: "#5a4a3a" }],
    ["Pheasant", { bird: true, c: "#b8642a", s: 1.6, head: "#2a7a5a", tail: true }], ["Chickadee", { bird: true, c: "#e8e0d0", s: 0.8, head: "#1a1a1a" }],
    ["Chimpanzee", { ape: true, c: "#3a2a20" }], ["Albino Rabbit", { c: "#ffffff", len: 0.6, h: 0.25, s: 0.8, pointy: true, d: "#ffb0c0" }],
    ["Caesar the Beagle", { c: "#f0e0c8", len: 1, h: 0.45, spots: "#8a5a2a", d: "#8a5a2a" }], ["Romerillo (a desert flower)", null],
  ];
  var pets = PETS.map(function (pd, k) {
    var g = new T.Group(), a = (k / 12) * Math.PI * 1.6 + Math.PI * 1.2, rr = 6.5;
    g.position.set(Math.cos(a) * rr, 0, 4 + Math.sin(a) * rr * 0.7); g.rotation.y = Math.atan2(-g.position.x, 6 - g.position.z);
    if (pd[1]) g.add(critter(pd[1]));
    else { for (var f2 = 0; f2 < 7; f2++) { var st2 = mesh(new T.CylinderGeometry(0.02, 0.02, 0.6, 4), std("#5a8a3a"), Math.cos(f2) * 0.2, 0.3, Math.sin(f2) * 0.2); g.add(st2); g.add(mesh(C.sphere(0.09, 8, 6), std("#ffffff", { e: "#fff8c0", ei: 0.2 }), Math.cos(f2) * 0.22, 0.62, Math.sin(f2) * 0.22)); } }
    var tag = K.label(pd[0], "#fff4c8", 2.4); tag.position.y = 1.7; g.add(tag);
    fair.add(g); return g;
  });
  var stF1 = K.reveal(W, { items: pets, at: [0, 7.5], face: [0, 0.6, 3], cam: [0, 7, 15, 0, 0.4, 3], lift: 1, color: "#ffd0e8", sfx: "boing" });
  // the last bee: every word lights a star on the banner, and a balloon floats up
  var bstars = [];
  for (i = 0; i < 12; i++) { var bs = C.letterSprite("★", "#ffd84a", 0.7); bs.position.set(-6.6 + i * 0.84, 6.4, -8.3); fair.add(bs); bstars.push(bs); }
  var stF2 = K.reveal(W, { items: bstars, at: [0, -3.4], face: [0, 2, -7], cam: [3, 3.6, 4.5, -1, 3.6, -8], lift: 0, color: "#ffe68a", sfx: "star" });

  // ======================================================================== time of day, and the two sets
  function setTime(tm) {
    if (tm === "night") K.retime(W, { top: "#0a0a2a", mid: "#1a1a4a", bot: "#3a2a5a", stars: 1.6, sunSize: 0, hemi: 0.35, hemiC: "#8a9ae8", sunI: 0.35, sunC: "#9ab0ff", fog: "#1a1a3a" });
    else if (tm === "day") K.retime(W, { top: "#3a8ae8", mid: "#a8d4ff", bot: "#ffe8c8", stars: 0, sunSize: 1, hemi: 0.7, hemiC: "#fff4e0", sunI: 1.4, sunC: "#fff0d4", fog: "#e8d8c0" });
    else K.retime(W, { top: "#3a3a8a", mid: "#e88a6a", bot: "#ffd8a0", stars: 0.3, sunSize: 1.4, hemi: 0.42, hemiC: "#ffd8c0", sunI: 1.0, sunC: "#ff9a6a", fog: "#c88a80" });
    bulbs.forEach(function (b) { b.material.opacity = tm === "day" ? 0.25 : 0.95; });
  }
  W.setTime = setTime;
  W.sets = {
    yard: { stages: [stA, stB, stC, stD], spawn: { x: 0, z: 10, face: Math.PI }, letterSpots: [[-14, 2], [14, -2], [-8, 14], [10, 15], [-2, -6], [16, 6]], hatSpot: [17, -10],
      enter: function () { fair.visible = false; dish.visible = true; ECHO.on(false); CAST.eridMode(false); },
      setStage: function (s) { setTime(s >= 3 ? "night" : "dusk"); notes.forEach(function (n) { n.visible = s >= 3 && n.visible; }); },
      look: { bloom: 0.5, vig: 0.35, warm: 0.04 } },
    fair: { stages: [stF1, stF2], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-15, 6], [15, -4], [-8, 15], [8, 15], [-3, -5], [16, 9], [-16, -8]], hatSpot: [-17, 15],
      enter: function () { fair.visible = true; dish.visible = true; partsA.forEach(function (o) { o.visible = true; o.scale.setScalar(1); }); cable.visible = true; yaw.rotation.y = -1.2; tilt.rotation.x = -1.0; notes.forEach(function (n) { n.visible = false; }); ECHO.on(false); CAST.eridMode(false); },
      setStage: function () { setTime("day"); },
      look: { bloom: 0.4, vig: 0.28 } },
  };
  W.stages = W.sets.yard.stages; W.spawn = W.sets.yard.spawn; W.letterSpots = W.sets.yard.letterSpots; W.hatSpot = W.sets.yard.hatSpot;
  W.objs = { dish: dish, yaw: yaw, tilt: tilt, dishGlow: dishGlow, notes: notes, fair: fair, setTime: setTime, radio: radio, pets: pets, cable: cable, partsA: partsA };
  return W;
});
