// ============================================================================
//  CHAPTERS 9 and 10: THE AMMONIA SEA, AND THE GREAT TOWER
//  A dark beach on a glowing sea of ammonia. A stone dock, Captain Tide's
//  boat, a dark lighthouse on a rocky point. Out at sea (z far negative) the
//  storm. In the tower set, the Great Tower rises from the sea beyond the beach.
//    sea:   A. The Sound-Sail Boat  B. The Storm Crossing (ride)  C. The Singing Lighthouse
//    tower: A. The Climb  B. The Harmony Equation (math)  C. The Great Chord (battle)  D. The Song Returns
// ============================================================================
KIT.register("sea", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("sea"), r = C.rng(909), i;
  var B0 = W.B0 = K.base({
    fog: "#0e1418", fogNear: 50, fogFar: 200,
    sky: { top: "#030508", mid: "#0c1418", bot: "#1e2a2a", sunDir: V(-0.3, 0.2, -1), sun: "#ffb070", sunSize: 0.2, stars: 0 },
    env: ["#2a3a3a", "#1a2424", "#0a0e10"],
    light: { sky: "#9ae0d0", ground: "#1a1a14", hemi: 0.2, sun: "#ffc8a0", sunI: 0.2, sunPos: V(-20, 30, -20), shadowR: 36 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  function hFn(x, z) {
    var beach = (z + 8) * 0.14;   // the beach slopes down into the sea at z = -8
    var side = Math.max(Math.abs(x) - 24, 0) * 0.4;
    return Math.max(-3, beach) + side + C.fbm(x * 0.08, z * 0.08) * 0.5 + (z > 18 ? (z - 18) * 0.6 : 0);
  }
  W.heightAt = function (x, z) { return Math.max(0, hFn(x, z)); };
  W.walkable = function (x, z) { return Math.abs(x) < 24 && z > -6.5 && z < 20; };
  var ground = W.ground = C.terrain(240, 140, hFn, function (x, z) { var h = hFn(x, z), n = C.noise(x * 0.3, z * 0.3); if (h < 0.4) return "#3a4a44"; return n > 0.6 ? "#5a5248" : n > 0.3 ? "#4e4840" : "#463e38"; });
  scene.add(ground); W.floors = [ground];
  // the sea: a big plane of slow, glowing ammonia waves
  var seaM = std("#1a5a5a", { r: 0.15, m: 0.3, e: "#0a3a3a", ei: 0.5 });
  var sea = new T.Mesh(new T.PlaneGeometry(1200, 1200, 120, 120), seaM); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.05, -400); sea.receiveShadow = true; scene.add(sea);
  var sp = sea.geometry.attributes.position, s0 = sp.array.slice(), storm = 0;
  W.ticks.push(function (t) {
    for (var q = 0; q < sp.count; q++) { var x = s0[q * 3], y = s0[q * 3 + 1]; sp.setZ(q, Math.sin(x * 0.12 + t * 1.1) * (0.25 + storm * 1.4) + Math.cos(y * 0.1 + t * 0.8) * (0.2 + storm * 1.2)); }
    sp.needsUpdate = true; sea.geometry.computeVertexNormals();
  });
  // glowing foam along the shore
  var foam = C.field({ n: 160, r: 26, y0: 0.05, y1: 0.4, size: 0.2, color: "#7af0d0", op: 0.7, wander: 0.5, vy: 0, pulse: true }); foam.position.set(0, 0, -9); foam.scale.set(1, 1, 0.12); scene.add(foam); W.ticks.push(function (t, dt) { foam.userData.tick(t, dt); });
  var B = K.Batch({ r: 0.95 });
  for (i = 0; i < 30; i++) { var bx = (r() - 0.5) * 50, bz = -4 + r() * 24; if (Math.abs(bx) < 22 && bz < 18 && r() < 0.7) continue; K.addRock(B, bx, W.heightAt(bx, bz), bz, 0.5 + r() * 1.4, ["#5a5248", "#4a443c"][i % 2], r); }
  for (i = 0; i < 16; i++) { var cx = (r() - 0.5) * 46, cz = -3 + r() * 22; CAST.addCrystals(B, cx, W.heightAt(cx, cz), cz, 0.3 + r() * 0.3, ["#7af0d0", "#9ad8ff"][i % 2], r); }
  // sea stacks far out
  for (i = 0; i < 14; i++) { var sa = r() * Math.PI - Math.PI, srr = 60 + r() * 90, sx = Math.cos(sa) * srr, sz = -20 + Math.sin(sa) * srr * 0.8; var sh2 = 6 + r() * 14; B.add(new T.ConeGeometry(2 + r() * 3, sh2, 6), V(sx, sh2 / 2 - 1, sz), [0, r() * 3, 0], 1, "#3e3a36"); }
  scene.add(B.build());
  function ping(p, col, pw) { ECHO.pulse(p, col || "#7af0d0", { life: 3.2, power: pw || 1.3 }); }
  function wp(o) { var p = V(); o.getWorldPosition(p); return p; }
  W.onWord = function () { var isla = __isla.isla(); ping(isla.position.clone().add(V(0, 1, 0)), "#ffe68a", 1.3); };

  // ---- the far song towers of Erid (all silent, until the very end)
  var farT = [];
  for (i = 0; i < 12; i++) { var fa = Math.PI * 1.08 + i / 11 * Math.PI * 0.84, frr = 120 + (i % 3) * 30, fx = Math.cos(fa) * frr, fz = Math.sin(fa) * frr; var ft = CAST.buildSongTower(14 + (i % 4) * 4, { song: ["#ffb060", "#7af0d0", "#c8a8ff", "#ff8ad0"][i % 4] }); ft.position.set(fx, -1, fz); ft.scale.setScalar(1.6); scene.add(ft); ft.userData.setSong(0); farT.push(ft); }

  var seaG = new T.Group(); scene.add(seaG);
  var towerG = new T.Group(); scene.add(towerG);
  var obsSea = [], obsTower = [];
  W.obstacles = obsSea;

  // ======================================================================== SEA A. the sound-sail boat, piece by piece, at the dock
  var DB = K.Batch({ r: 0.9 });
  DB.add(new T.BoxGeometry(3, 0.4, 12), V(0, 0.4, -12), null, 1, "#5e564c");
  for (i = 0; i < 6; i++) [-1.4, 1.4].forEach(function (x) { DB.add(new T.CylinderGeometry(0.2, 0.25, 3, 6), V(x, -0.8, -7 - i * 2), null, 1, "#3e3832"); });
  seaG.add(DB.build());
  var boat = CAST.buildBoat(); boat.position.set(3.8, 0.2, -13); seaG.add(boat);
  var bp = boat.userData.parts;
  var parts = boat.children.slice();   // hull, deck, bow, mast, sail, lamp
  var extra = new T.Group(); boat.add(extra);
  function add(o) { extra.add(o); parts.push(o); return o; }
  var xen = std("#d8a860", { m: 0.3, r: 0.3 }), dark = std("#3a3236");
  add(mesh(new T.BoxGeometry(0.15, 1.4, 1.0), dark, 0, 0.3, -4.7));   // rudder
  add(mesh(new T.BoxGeometry(2.6, 0.3, 0.5), xen, 0, 1.0, 2));   // bench
  add(mesh(new T.BoxGeometry(2.6, 0.3, 0.5), xen, 0, 1.0, -2));   // bench
  (function () { var co = mesh(new T.TorusGeometry(0.35, 0.1, 8, 16), std("#c8b890"), 1, 0.85, 3.4); co.rotation.x = Math.PI / 2; add(co); })();   // rope
  add(mesh(new T.BoxGeometry(0.1, 1.2, 0.1), dark, -1, 0.9, 3.6));   // anchor post
  (function () { var fl = new T.Mesh(new T.PlaneGeometry(1, 0.6), new T.MeshStandardMaterial({ color: "#ff8ad0", emissive: "#ff5ab8", emissiveIntensity: 0.5, side: T.DoubleSide })); fl.position.set(0.5, 9.9, -0.4); add(fl); })();   // flag
  parts.forEach(function (p) { p.userData.s0 = p.scale.clone(); });
  var stS1 = K.reveal(W, { items: parts, at: [-2.5, -4.5], face: [3.8, 2, -13], cam: [-6, 6, -1, 3.8, 3, -14], lift: 0.6, color: "#7af0d0", sfx: "place",
    onHit: function (i, it) { ping(wp(it), "#7af0d0", 1.2); } });

  // ======================================================================== SEA B. the storm crossing: the boat sails out (z far negative)
  var path = []; for (i = 0; i <= 14; i++) path.push(V(3.8 - Math.sin(i * 0.8) * 9 - (i > 0 ? 6 : 0), 0.3, -13 - i * 28));
  var rain = C.field({ n: 700, r: 30, y0: 0, y1: 22, size: 0.09, color: "#bfe8ff", op: 0, wander: 0.1, vy: -14 }); scene.add(rain);
  var boltT = 0, riding = false;
  var stS2 = K.ride(W, {
    path: path, craft: boat, n: 12, at: [-1, -5.5], face: [4, 2, -30], camBack: 13, camUp: 6, camSide: -3, lookAhead: 10, lookUp: 3, hazSide: 3.6, swayAmt: 2, roll: 0.06, castUp: 4,
    hazard: function (k) { var g = new T.Group(); if (k % 3 === 2) { var sp2 = mesh(new T.CylinderGeometry(0.4, 1.6, 7, 10, 1, true), new T.MeshStandardMaterial({ color: "#7af0d0", transparent: true, opacity: 0.45, emissive: "#3ab8a0", emissiveIntensity: 0.6, side: T.DoubleSide, depthWrite: false }), 0, 3.5, 0); g.add(sp2); g.userData.spin = 2; } else { var rk = mesh(new T.ConeGeometry(1.4 + (k % 2) * 0.6, 5 + (k % 3), 6), std("#3e3a36", { r: 1, flat: true }), 0, 2, 0); g.add(rk); } return g; },
    begin: function () { riding = true; storm = 1; rain.material.opacity = 0.6; AUDIO.sfx("rain"); AUDIO.sfx("thunder"); },
    tick: function (t, dt, p, live) {
      bp.billow(live ? 0.6 + Math.sin(t * 2) * 0.3 : 0.3, t);
      if (live) { B0.sky.position.copy(stS2.enc.cam.pos); rain.position.set(boat.position.x, 0, boat.position.z - 6); boltT -= dt; if (boltT < 0) { boltT = 1.8 + Math.random() * 2.5; var bxp = boat.position.x + (Math.random() - 0.5) * 60, bzp = boat.position.z - 30 - Math.random() * 40; C.bolt(scene, V(bxp, 40, bzp), V(bxp + (Math.random() - 0.5) * 8, 0, bzp), "#e8fbff", 0.35); if (window.FX) FX.flash && FX.flash(0.25); AUDIO.sfx("thunder"); ping(V(bxp, 2, bzp), "#e8fbff", 2); } }
      else B0.sky.position.set(0, 0, 0);
    },
    onDodge: function (k) { ping(boat.position.clone().add(V(0, 5, 0)), "#7af0d0", 1.4); },
    win: function () { riding = false; storm = 0.15; rain.material.opacity = 0; AUDIO.sfx("fanfare"); return wait(0.6); },
    reset: function () { storm = 0; rain.material.opacity = 0; boat.position.set(3.8, 0.2, -13); boat.rotation.set(0, 0, 0); },
    done: function () { storm = 0; rain.material.opacity = 0; boat.position.set(3.8, 0.2, -13); boat.rotation.set(0, 0, 0); },
  });
  W.ticks.push(function (t, dt) { if (riding) rain.userData.tick(t, dt); });
  // after the ride, park the boat back at the dock (the next stage's explore uses the same beach)
  stS2.enc.win = (function (w) { return function () { return w().then(function () { boat.position.set(3.8, 0.2, -13); boat.rotation.set(0, 0, 0); B0.sky.position.set(0, 0, 0); }); }; })(stS2.enc.win);

  // ======================================================================== SEA C. the singing lighthouse on the rocky point
  var LX = 16, LZ = -16;
  var LB = K.Batch({ r: 1 }); LB.add(new T.CylinderGeometry(6, 8, 4, 10), V(LX, 0, LZ), null, 1, "#4a443c"); seaG.add(LB.build());
  var light = CAST.buildSongTower(26.4, { song: "#7ab8ff", stone: "#8a8278" }); light.position.set(LX, 2, LZ); seaG.add(light); light.userData.setSong(0);
  var lu = light.userData;
  var beam = new T.Mesh(new T.ConeGeometry(4, 40, 20, 1, true), new T.MeshBasicMaterial({ color: "#bfe8ff", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
  beam.rotation.z = Math.PI / 2; beam.position.set(LX - 20, 2 + lu.top, LZ); var beamPiv = new T.Group(); beamPiv.position.set(LX, 0, LZ); seaG.add(beamPiv); beam.position.set(-20, 2 + lu.top, 0); beamPiv.add(beam);
  W.ticks.push(function (t, dt) { beamPiv.rotation.y += dt * 0.5; });
  var stS3 = K.reveal(W, { items: lu.rings, at: [9, -5], face: [LX, 10, LZ], cam: [2, 6, 3, LX, 12, LZ], lift: 0, color: "#7ab8ff", sfx: false,
    target: function (k) { return wp(lu.rings[k % 12]).add(V(-2, 0, 1)); },
    on: function (it, k) { it.material.emissiveIntensity = k * 1.6; }, off: function (it) { it.material.emissiveIntensity = 0; },
    onHit: function (i, it) { AUDIO.sfx("chord", [55 + i, 62 + i, 67 + i]); ping(wp(it), "#7ab8ff", 1.4); },
    reset: function () { lu.setSong(0); beam.material.opacity = 0; },
    done: function () { lu.setSong(1); beam.material.opacity = 0.22; },
    win: function () { lu.setSong(1); beam.material.opacity = 0.22; ping(wp(lu.crys), "#bfe8ff", 2.5); AUDIO.sfx("swell"); return wait(1); },
  });
  // the Great Tower, far off across the sea (in the sea set)
  var farGreat = CAST.buildSongTower(30, { song: "#ffe68a" }); farGreat.position.set(-30, -2, -330); farGreat.scale.setScalar(3); seaG.add(farGreat); farGreat.userData.setSong(0);
  obsSea = W.obstacles;

  // ======================================================================== TOWER: the Great Tower on its rock, just off the beach
  W.obstacles = [];
  var GX = 0, GZ = -24;
  var TB = K.Batch({ r: 1 });
  TB.add(new T.CylinderGeometry(9, 12, 6, 12), V(GX, 0, GZ), null, 1, "#4a443c");
  TB.add(new T.BoxGeometry(4, 0.6, 16), V(GX, 0.5, GZ + 12), [0.08, 0, 0], 1, "#5a5248");   // the stone bridge
  towerG.add(TB.build());
  var great = CAST.buildSongTower(39.6, { song: "#ffe68a", stone: "#6a5e54", crystal: "#fff4d0" }); great.position.set(GX, 3, GZ); great.scale.setScalar(1.4); towerG.add(great);
  var gu = great.userData; gu.setSong(0); gu.crust.visible = false;
  // the spiral of stairs: twelve landings with lanterns
  var landings = [];
  for (i = 0; i < 12; i++) {
    var la = i * 1.1 + 0.4, ly = 3 + 2 + i * (gu.top * 1.4 - 6) / 12, lrr = (3.4 - i / 12 * 1.8) * 1.4;
    var ld = new T.Group(); ld.position.set(GX + Math.cos(la) * lrr, ly, GZ + Math.sin(la) * lrr); towerG.add(ld);
    ld.add(mesh(new T.BoxGeometry(1.4, 0.2, 1.4), std("#7a6c60"))); var lc = mesh(new T.OctahedronGeometry(0.25, 0), std("#fff4d0", { e: "#ffd36b", ei: 0, flat: true }), 0, 0.5, 0); lc.scale.y = 1.6; ld.add(lc);
    var lgl = C.glowSprite("#ffd36b", 2.2, 0); lgl.position.y = 0.5; ld.add(lgl); ld.userData = { c: lc, gl: lgl }; landings.push(ld);
  }
  var stT1 = K.reveal(W, { items: landings, at: [3, -2], face: [GX, 14, GZ], cam: [16, 14, 12, GX, 22, GZ], lift: 0.6, color: "#ffd36b", sfx: "tick",
    on: function (it, k) { it.userData.c.material.emissiveIntensity = k * 2; it.userData.gl.material.opacity = k * 0.8; },
    off: function (it) { it.userData.c.material.emissiveIntensity = 0; it.userData.gl.material.opacity = 0; },
    onHit: function (i, it) { ping(wp(it), "#ffd36b", 1.2); } });
  // the great crystal at the top, wrapped in twelve plates of crust
  var topP = V(GX, 3 + gu.top * 1.4, GZ);
  var plates = [];
  for (i = 0; i < 12; i++) {
    var pa = i / 12 * 6.28, py = (i % 3 - 1) * 1.4;
    var pl = mesh(new T.DodecahedronGeometry(1.1, 0), std("#7a7a80", { r: 1, flat: true }), topP.x + Math.cos(pa) * 1.5, topP.y + py, topP.z + Math.sin(pa) * 1.5); pl.scale.set(0.8, 1.3, 0.5); pl.lookAt(topP.x, topP.y + py, topP.z); towerG.add(pl); pl.userData.home = pl.position.clone(); plates.push(pl);
  }
  // math: four numbers around the crystal
  var nums = ["240 beats", "180 beats", "10 loud", "12 notes"].map(function (s, k) { var l = K.label(s, ["#ffe68a", "#9af0ff", "#ffb0d8", "#a8ff8a"][k], 4.2); var a = -0.6 + k * 0.4; l.position.set(GX + Math.sin(a) * 9, topP.y - 3 + (k % 2) * 1.6, GZ + Math.cos(a) * 9); towerG.add(l); return l; });
  var stT2 = K.reveal(W, { items: nums, at: [3, -2], face: [GX, 20, GZ], cam: [10, topP.y - 4, GZ + 22, GX, topP.y - 2, GZ], lift: 0, color: "#ffe68a", sfx: "bell" });
  var stT3 = K.stage(W, { at: [3, -2], face: [GX, 20, GZ], cam: [9, topP.y - 2, GZ + 16, GX, topP.y, GZ],
    begin: function () { AUDIO.sfx("rumble"); return wait(0.4); },
    target: function (k) { return plates[k % 12].position.clone(); },
    hit: function (i) {
      var p = plates[(i - 1) % 12], from = p.position.clone(), dir = from.clone().sub(topP).setY(0).normalize();
      AUDIO.sfx("chord", [[60, 64, 67, 72], [62, 67, 71, 74], [64, 67, 72, 76], [65, 69, 72, 77]][(i - 1) % 4]); AUDIO.sfx("shatter");
      ping(topP.clone(), "#ffe68a", 1.8); gu.mat.emissiveIntensity = i / 12 * 1.2;
      return tw(0.9, function (k) { p.position.copy(from).addScaledVector(dir, k * 10).add(V(0, -k * k * 14, 0)); p.rotation.x += 0.2; }).then(function () { p.visible = false; C.burst(scene, from, { color: "#a8a0b0", n: 30, speed: 3 }); });
    },
    miss: function () { AUDIO.sfx("rumble"); if (window.FX) FX.shake(0.35); ping(topP.clone(), "#7a7a80", 0.8); return wait(0.6); },
    win: function () { gu.setSong(1); gu.crust.visible = false; ping(topP.clone(), "#fff4d0", 3); AUDIO.sfx("swell"); return wait(1.2); },
    reset: function () { plates.forEach(function (p) { p.visible = true; p.position.copy(p.userData.home); }); gu.setSong(0); gu.crust.visible = false; },
    done: function () { plates.forEach(function (p) { p.visible = false; }); gu.setSong(1); gu.crust.visible = false; },
  });
  // D. the song returns: the far towers light up, one by one
  var stT4 = K.reveal(W, { items: farT, at: [3, -2], face: [0, 10, -100], cam: [0, 26, 22, 0, 6, -100], lift: 20, color: "#ffe68a", sfx: false,
    target: function (k) { return farT[k % 12].position.clone().add(V(0, 30, 0)); },
    on: function (it, k) { it.userData.setSong(k); }, off: function (it) { it.userData.setSong(0); },
    onHit: function (i, it) { AUDIO.sfx("chord", [[60, 64, 67], [62, 66, 69], [64, 68, 71], [65, 69, 72]][(i - 1) % 4].map(function (m) { return m + Math.floor((i - 1) / 4) * 2; })); ping(it.position.clone().add(V(0, 30, 0)), ["#ffb060", "#7af0d0", "#c8a8ff", "#ff8ad0"][(i - 1) % 4], 2.2); },
    win: function () { AUDIO.sfx("fanfare"); return wait(1); } });
  obsTower = W.obstacles;

  ECHO.attach(scene);
  var attachT = 0, lastStep = V(999, 0, 999), stepT = 0, singT = 0;
  W.ticks.push(function (t, dt) {
    ECHO.tick(t); attachT += dt; if (attachT > 1.5) { attachT = 0; ECHO.attach(scene); }
    var isla = window.__isla && __isla.isla && __isla.isla(); stepT += dt; singT += dt;
    if (isla && isla.parent === scene && stepT > 0.9 && (isla.position.distanceTo(lastStep) > 2.2 || stepT > 3.2)) { stepT = 0; lastStep.copy(isla.position); ping(isla.position.clone().add(V(0, 0.3, 0)), "#7af0d0", 0.9); }
    if (singT > 3) { singT = 0; if (lu.song() > 0.5 && seaG.visible) ping(wp(lu.crys), "#7ab8ff", 0.8); if (gu.song() > 0.5 && towerG.visible) ping(topP.clone(), "#ffe68a", 1); }
  });
  function show(set) {
    var tw2 = set === "tower"; seaG.visible = !tw2; towerG.visible = tw2; W.obstacles = tw2 ? obsTower : obsSea;
    ECHO.on(true, 0.08); CAST.eridMode(true); storm = 0;
  }
  W.sets = {
    sea: { stages: [stS1, stS2, stS3], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-18, 8], [18, 12], [-10, -4], [20, -3], [-20, 16]], hatSpot: [-16, -2],
      enter: function () { show("sea"); }, setStage: function () { }, look: { bloom: 0.9, vig: 0.5, warm: -0.04 } },
    tower: { stages: [stT1, stT2, stT3, stT4], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-18, 8], [18, 12], [-12, -4], [14, -4], [-20, 16], [20, 4], [6, 16]], hatSpot: [-3, -6],
      enter: function () { show("tower"); }, setStage: function (s) { nums.forEach(function (n) { n.visible = s >= 1; }); }, look: { bloom: 1.0, vig: 0.5, warm: 0.04 } },
  };
  show("sea");
  W.stages = W.sets.sea.stages; W.spawn = W.sets.sea.spawn; W.letterSpots = W.sets.sea.letterSpots; W.hatSpot = W.sets.sea.hatSpot; W.setStage = W.sets.sea.setStage; W.look = W.sets.sea.look;
  W.objs = { nums: nums, boat: boat, light: light, great: great, farT: farT, path: path, show: show, topP: topP, sea: sea, setStorm: function (v) { storm = v; } };
  return W;
});
