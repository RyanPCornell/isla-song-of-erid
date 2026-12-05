// ============================================================================
//  CHAPTER 8: THE CRYSTAL CAVERNS, DEEP UNDER ERID
//  A huge cave of crystals as tall as houses, many of them smothered in a soft
//  gray crust (the Hush: dust from a giant moth's wings). Echo-vision is on.
//  At the back, the Hushwing guards her nest.
//    caves: A. Into the Deep  B. The Quiet Rot  C. The Hushwing (battle)  D. A Lullaby
// ============================================================================
KIT.register("caves", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("caves"), r = C.rng(808), i;
  var B0 = W.B0 = K.base({
    fog: "#0c0814", fogNear: 30, fogFar: 90,
    sky: { top: "#04020a", mid: "#0a0614", bot: "#120a1e", sunDir: V(0, -1, 0), sun: "#000000", sunSize: 0, stars: 0 },
    env: ["#3a2a5a", "#2a1a3a", "#0a0610"],
    light: { sky: "#b8a0ff", ground: "#1a1020", hemi: 0.2, sun: "#c8b0ff", sunI: 0.18, sunPos: V(0, 30, 10), shadowR: 30 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  function hFn(x, z) { var d = Math.hypot(x / 26, z / 24); return C.fbm(x * 0.09, z * 0.09) * 0.7 + (d > 1 ? (d - 1) * 30 : 0); }
  W.heightAt = hFn;
  W.walkable = function (x, z) { return Math.hypot(x / 24, z / 22) < 1; };
  var ground = W.ground = C.terrain(120, 100, hFn, function (x, z) { var n = C.noise(x * 0.3, z * 0.3); return n > 0.6 ? "#3e3448" : n > 0.3 ? "#352c40" : "#2e2638"; });
  scene.add(ground); W.floors = [ground];
  var B = K.Batch({ r: 0.95 });
  // the cave dome
  var dome = new T.Mesh(new T.SphereGeometry(40, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), std("#2a2234", { r: 1, side: T.BackSide, flat: true }));
  var dp = dome.geometry.attributes.position; for (i = 0; i < dp.count; i++) { var vx = dp.getX(i), vy = dp.getY(i), vz = dp.getZ(i); var k = 1 + (C.noise(vx * 0.1, vz * 0.1 + vy * 0.1) - 0.5) * 0.3; dp.setXYZ(i, vx * k, vy * k * 0.55, vz * k); }
  dome.geometry.computeVertexNormals(); dome.receiveShadow = true; scene.add(dome);
  // stalactites and stalagmites
  for (i = 0; i < 46; i++) { var a = r() * 6.28, rr = 6 + r() * 26, x = Math.cos(a) * rr, z = Math.sin(a) * rr, hh = 2 + r() * 6; B.add(new T.ConeGeometry(0.4 + r() * 0.8, hh, 6), V(x, 21 - hh / 2 - (rr / 40) * 8, z), [Math.PI, 0, 0], 1, ["#3a3046", "#443852"][i % 2]); }
  for (i = 0; i < 30; i++) { var a2 = r() * 6.28, rr2 = 24 + r() * 10, x2 = Math.cos(a2) * rr2, z2 = Math.sin(a2) * rr2, h2 = 2 + r() * 5; B.add(new T.ConeGeometry(0.6 + r(), h2, 6), V(x2, hFn(x2, z2) + h2 / 2 - 0.3, z2), null, 1, ["#3a3046", "#4a3e58"][i % 2]); }
  // giant crystals around the walls: some clean and glowing, many crusted gray
  var bigLights = [];
  for (i = 0; i < 16; i++) {
    var ca = i / 16 * 6.28 + 0.2, cr = 27 + (i % 3) * 3, cx = Math.cos(ca) * cr, cz = Math.sin(ca) * cr, clean = i % 4 === 0;
    var col = ["#c8a8ff", "#7af0d0", "#ffb0e0"][i % 3];
    CAST.addCrystals(B, cx, hFn(cx, cz) - 0.5, cz, 2.2 + (i % 3) * 0.8, clean ? col : "#6a6470", r);
    if (clean) { var bg = C.glowSprite(col, 14, 0.4); bg.position.set(cx, hFn(cx, cz) + 4, cz); scene.add(bg); var pl = new T.PointLight(col, 1.2, 26, 2); pl.position.set(cx * 0.85, 5, cz * 0.85); scene.add(pl); bigLights.push(bg); }
  }
  scene.add(B.build());
  // drifting gray dust (the Hush), thick near the back
  var dust = C.field({ n: 220, r: 24, y0: 0.3, y1: 9, size: 0.14, color: "#a8a0b8", op: 0.5, wander: 0.4, vy: -0.03 }); dust.position.set(0, 0, -6); scene.add(dust); W.ticks.push(function (t, dt) { dust.userData.tick(t, dt); });

  function ping(p, col, pw) { ECHO.pulse(p, col || "#c8a8ff", { life: 3.2, power: pw || 1.3 }); }
  function wp(o) { var p = V(); o.getWorldPosition(p); return p; }
  W.onWord = function () { var isla = __isla.isla(); ping(isla.position.clone().add(V(0, 1, 0)), "#ffe68a", 1.3); };

  // ======================================================================== A. into the deep: twelve lantern-crystals down the tunnel
  var lanterns = [];
  for (i = 0; i < 12; i++) {
    var lx = 8 + Math.sin(i * 0.75) * 6, lz = 15 - i * 2.4, lg = new T.Group(); lg.position.set(lx, hFn(lx, lz), lz); scene.add(lg);
    lg.add(mesh(new T.CylinderGeometry(0.08, 0.12, 1.4, 6), std("#4a3e58"), 0, 0.7, 0));
    var lc = mesh(new T.OctahedronGeometry(0.3, 0), std("#e8dcff", { e: "#c8a8ff", ei: 0, flat: true, r: 0.2 }), 0, 1.6, 0); lc.scale.y = 1.6; lg.add(lc);
    var lgl = C.glowSprite("#c8a8ff", 2.6, 0); lgl.position.y = 1.6; lg.add(lgl); lg.userData = { c: lc, gl: lgl }; lanterns.push(lg);
  }
  var stA = K.reveal(W, { items: lanterns, at: [0, 12], face: [8, 1, 2], cam: [-6, 9, 19, 8, 0, 1], lift: 1.6, color: "#c8a8ff", sfx: "hum",
    on: function (it, k) { it.userData.c.material.emissiveIntensity = k * 2; it.userData.gl.material.opacity = k * 0.8; },
    off: function (it) { it.userData.c.material.emissiveIntensity = 0; it.userData.gl.material.opacity = 0; },
    onHit: function (i, it) { ping(wp(it).add(V(0, 1.6, 0)), "#c8a8ff", 1.5); } });

  // ======================================================================== B. the quiet rot: twelve crusted crystals cleaned
  var GX = -12, GZ = 0, crusted = [];
  for (i = 0; i < 12; i++) {
    var ga = i / 12 * 6.28, gx = GX + Math.cos(ga) * 4.6, gz = GZ + Math.sin(ga) * 3.6, cg = new T.Group(); cg.position.set(gx, hFn(gx, gz), gz); cg.rotation.y = ga; scene.add(cg);
    var colr = ["#c8a8ff", "#7af0d0", "#ffb0e0"][i % 3];
    var cm = std(colr, { e: colr, ei: 0, flat: true, r: 0.15, m: 0.1 });
    var cry = mesh(new T.OctahedronGeometry(0.6, 0), cm, 0, 1.2, 0); cry.scale.set(0.7, 2.2, 0.7); cry.rotation.z = (i % 2 ? 0.15 : -0.1); cg.add(cry);
    var crust = mesh(new T.IcosahedronGeometry(0.75, 1), std("#7a7480", { r: 1, flat: true }), 0, 1.2, 0); crust.scale.set(0.85, 2.0, 0.85); cg.add(crust);
    var cgl = C.glowSprite(colr, 3.4, 0); cgl.position.y = 1.4; cg.add(cgl);
    cg.userData = { cm: cm, crust: crust, gl: cgl }; crusted.push(cg); K.round(W, gx, gz, 0.6);
  }
  var stB = K.reveal(W, { items: crusted, at: [GX + 5.5, GZ + 7.5], face: [GX, 1.2, GZ], cam: [GX + 6, 6, GZ + 12, GX, 1, GZ], lift: 2.2, color: "#e8e0f0", sfx: "needles",
    on: function (it, k) { var u = it.userData; u.crust.scale.set(0.85, 2, 0.85).multiplyScalar(Math.max(0.001, 1 - k)); u.crust.visible = k < 1; u.cm.emissiveIntensity = k * 1.2; u.gl.material.opacity = k * 0.6; },
    off: function (it) { var u = it.userData; u.crust.visible = true; u.crust.scale.set(0.85, 2, 0.85); u.cm.emissiveIntensity = 0; u.gl.material.opacity = 0; },
    onHit: function (i, it) { var p = wp(it).add(V(0, 1.2, 0)); C.burst(scene, p, { color: "#b8b0c8", n: 50, speed: 2.5, grav: 0.6, life: 1.6 }); ping(p, ["#c8a8ff", "#7af0d0", "#ffb0e0"][(i - 1) % 3], 1.3); } });

  // ======================================================================== C. the frightened Hushwing
  var HX = 0, HZ = -12;
  var hush = CAST.buildHushwing(2.1); hush.position.set(HX, hFn(HX, HZ), HZ); scene.add(hush); K.tickable(W, hush); K.round(W, HX, HZ, 5);
  var calm = 0;
  var stC = K.stage(W, { at: [1, 1.5], face: [HX, 4, HZ], cam: [7, 4.2, 8, HX, 5.2, HZ],
    begin: function () { hush.userData.mode = "fear"; AUDIO.sfx("roar"); return wait(0.4); },
    target: function () { return hush.position.clone().add(V(0, 5, 2.6)); },
    hit: function (i) {
      calm = i / 12; var p = hush.position.clone().add(V(0, 5, 2.6));
      AUDIO.sfx("chord", [[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 55, 59]][(i - 1) % 4]);
      ping(p, "#c8b8ff", 1.6);
      for (var q = 0; q < 6; q++) { var n = C.letterSprite(["♪", "♫"][q % 2], "#e8dcff", 0.6); n.position.copy(p).add(V((Math.random() - 0.5) * 3, Math.random() * 2, 2)); scene.add(n); (function (n) { var y0 = n.position.y; tw(1.4, function (k) { n.position.y = y0 + k * 1.5; n.material.opacity = 1 - k; }).then(function () { scene.remove(n); }); })(n); }
      if (i >= 8) hush.userData.mode = "calm";
      return wait(0.5);
    },
    miss: function () { hush.userData.mode = "fly"; AUDIO.sfx("whoosh"); if (window.FX) FX.shake(0.4); C.burst(scene, hush.position.clone().add(V(0, 4, 2)), { color: "#a8a0b8", n: 80, speed: 6, grav: 0.4, life: 1.8 }); return wait(0.7).then(function () { hush.userData.mode = calm >= 0.66 ? "calm" : "fear"; }); },
    win: function () { hush.userData.mode = "calm"; ping(hush.position.clone().add(V(0, 4, 0)), "#e8dcff", 2.2); AUDIO.sfx("swell"); return wait(1); },
    reset: function () { calm = 0; hush.userData.mode = "fear"; }, done: function () { calm = 1; hush.userData.mode = "calm"; },
  });

  // ======================================================================== D. the lullaby: twelve babies in the nest fall asleep
  var NX = 0, NZ = -19.5;
  var NB = K.Batch({ r: 1 });
  for (i = 0; i < 40; i++) { var na = i / 40 * 6.28; NB.add(new T.CylinderGeometry(0.12, 0.12, 2.6, 5), V(NX + Math.cos(na) * 3.4, hFn(NX, NZ) + 0.5 + (i % 3) * 0.2, NZ + Math.sin(na) * 2.4), [0.3, na, 1.3], 1, ["#a8a0b8", "#8a8298", "#c8c0d8"][i % 3]); }
  NB.add(new T.CylinderGeometry(3.2, 2.6, 0.5, 24), V(NX, hFn(NX, NZ) + 0.2, NZ), null, [1, 1, 0.72], "#d8d0e8");
  scene.add(NB.build());
  var babies = [];
  for (i = 0; i < 12; i++) {
    var bb = CAST.buildHushwing(0.24), ba = i / 12 * 6.28; bb.position.set(NX + Math.cos(ba) * 2, hFn(NX, NZ) + 0.4, NZ + Math.sin(ba) * 1.3); bb.rotation.y = -ba + Math.PI / 2 + Math.PI; scene.add(bb); K.tickable(W, bb);
    bb.userData.mode = "fly"; babies.push(bb);
  }
  var zz = [];
  var stD = K.reveal(W, { items: babies, at: [7, -11], face: [NX, 1, NZ], cam: [8, 6.5, -6, NX, 0.6, NZ], lift: 1, color: "#e8dcff", sfx: false,
    on: function (it, k) { it.visible = true; it.userData.mode = k > 0.5 ? "calm" : "fly"; it.userData.parts.glow.material.opacity = 0.2 + k * 0.4; },
    off: function (it) { it.visible = true; it.userData.mode = "fly"; },
    onHit: function (i, it) { AUDIO.sfx("chord", [[64, 67, 72], [62, 65, 71], [60, 64, 67], [59, 62, 67]][(i - 1) % 4]); var p = wp(it).add(V(0, 1, 0)); ping(p, "#e8dcff", 0.9); var z = C.letterSprite("z", "#c8b8ff", 0.5); z.position.copy(p); scene.add(z); zz.push(z); } });
  stD.reset = (function (f) { return function () { f(); zz.forEach(function (z) { scene.remove(z); }); zz = []; }; })(stD.reset);
  W.ticks.push(function (t) { zz.forEach(function (z, k) { z.position.y += Math.sin(t * 2 + k) * 0.002; z.material.opacity = 0.5 + Math.sin(t * 1.5 + k) * 0.4; }); });

  ECHO.attach(scene);
  var attachT = 0;
  W.ticks.push(function (t, dt) { ECHO.tick(t); attachT += dt; if (attachT > 1.5) { attachT = 0; ECHO.attach(scene); } });
  var lastStep = V(999, 0, 999), stepT = 0;
  W.ticks.push(function (t, dt) {
    var isla = window.__isla && __isla.isla && __isla.isla(); stepT += dt;
    if (isla && isla.parent === scene && stepT > 0.9 && (isla.position.distanceTo(lastStep) > 2.2 || stepT > 3.2)) { stepT = 0; lastStep.copy(isla.position); ping(isla.position.clone().add(V(0, 0.3, 0)), "#c8a8ff", 0.9); }
    bigLights.forEach(function (b, k) { b.material.opacity = 0.3 + Math.sin(t * 0.8 + k) * 0.1; });
  });
  W.sets = {
    caves: { stages: [stA, stB, stC, stD], spawn: { x: 0, z: 18, face: Math.PI }, letterSpots: [[-18, 10], [18, -2], [-6, -8], [14, -14], [-18, -8], [2, 8]], hatSpot: [-6, -16],
      enter: function () { ECHO.on(true, 0.08); CAST.eridMode(true); },
      setStage: function (s) { hush.userData.mode = s >= 3 ? "calm" : "fear"; },
      look: { bloom: 0.95, vig: 0.6, warm: -0.03 } },
  };
  W.stages = W.sets.caves.stages; W.spawn = W.sets.caves.spawn; W.letterSpots = W.sets.caves.letterSpots; W.hatSpot = W.sets.caves.hatSpot; W.setStage = W.sets.caves.setStage; W.look = W.sets.caves.look;
  W.objs = { hush: hush, babies: babies, crusted: crusted, lanterns: lanterns, hFn: hFn };
  return W;
});
