// ============================================================================
//  CHAPTER 3: ASTRONAUT SCHOOL (the training hall in Houston)
//  One enormous hall: the giant training pool with a sunken spaceship mockup,
//  the centrifuge with its long spinning arm, and the suit room.
//    train: A. The Giant Pool  B. The Centrifuge (battle)  C. Suiting Up
// ============================================================================
KIT.register("train", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("train"), r = C.rng(303), i;
  var B0 = W.B0 = K.base({
    fog: "#c8d8e8", fogNear: 70, fogFar: 200,
    sky: { top: "#5a8ad8", mid: "#a8c8f0", bot: "#e8f0f8", sunDir: V(0.4, 0.6, -0.5), sun: "#ffffff", sunSize: 0.6, stars: 0 },
    env: ["#e8f0ff", "#c8d4e4", "#8a96a8"],
    light: { sky: "#f4f8ff", ground: "#8a96a8", hemi: 0.5, sun: "#fff4e8", sunI: 0.85, sunPos: V(16, 40, 24), shadowR: 36 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 25 && z > -21 && z < 21; };
  var ground = W.ground = C.terrain(200, 40, function () { return 0; }, function (x, z) { if (Math.abs(x) < 27 && z > -24 && z < 24) return (Math.floor(x / 3) + Math.floor(z / 3)) % 2 ? "#aab2c0" : "#9ea8b6"; return "#7a8494"; });
  scene.add(ground); W.floors = [ground];
  var B = K.Batch({ r: 0.6 });
  // the hall: a tall back wall with big windows, side walls, roof trusses
  B.add(new T.BoxGeometry(56, 14, 0.6), V(0, 7, -24), null, 1, "#b8c4d4");
  B.add(new T.BoxGeometry(56, 1.4, 0.7), V(0, 0.7, -23.9), null, 1, "#2a4a9a");
  [-27.5, 27.5].forEach(function (x) { B.add(new T.BoxGeometry(0.6, 14, 50), V(x, 7, 0), null, 1, "#aebacc"); B.add(new T.BoxGeometry(0.7, 1.4, 50), V(x, 0.7, 0), null, 1, "#2a4a9a"); });
  for (i = 0; i < 6; i++) K.window2(scene, -20 + i * 8, 9, -23.6, 5.4, 4, 0, "#cfe6ff");
  for (i = 0; i < 7; i++) B.add(new T.BoxGeometry(56, 0.5, 0.5), V(0, 14, -21 + i * 7), null, 1, "#9aa4b4");
  // painted stripes on the floor, and the mission banner
  B.add(new T.BoxGeometry(50, 0.04, 0.4), V(0, 0.02, 2), null, 1, "#3a6ac8");
  var banner = new T.Mesh(new T.PlaneGeometry(20, 2.4), new T.MeshStandardMaterial({ map: C.textTex("ASTRONAUT TRAINING CENTER", { w: 1024, h: 120, size: 70, color: "#ffffff", bg: "#2a4a9a" }) }));
  banner.position.set(0, 4.6, -23.6); scene.add(banner);
  // the mission patch on the wall: a thimble and a little star
  var patch = new T.Mesh(new T.CircleGeometry(1.8, 40), new T.MeshStandardMaterial({ map: K.paint(256, 256, function (g, w, h) {
    g.fillStyle = "#1a2a6a"; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = "#ffd36b"; g.lineWidth = 10; g.stroke();
    g.fillStyle = "#d8a860"; g.beginPath(); g.moveTo(88, 180); g.lineTo(100, 86); g.quadraticCurveTo(128, 60, 156, 86); g.lineTo(168, 180); g.closePath(); g.fill();
    g.fillStyle = "#ffffff"; g.font = "bold 36px sans-serif"; g.textAlign = "center"; g.fillText("★", 190, 70); g.font = "bold 22px sans-serif"; g.fillText("THIMBLE", 128, 222);
  }) }));
  patch.position.set(14, 4.6, -23.6); scene.add(patch);
  // lockers and benches along the right wall
  for (i = 0; i < 10; i++) B.add(new T.BoxGeometry(0.9, 2.4, 0.7), V(26.6, 1.2, 4 + i * 1.6), null, 1, i % 2 ? "#3a6ac8" : "#4a7ad8");
  K.box(W, 26.6, 11.5, 1.2, 16);
  B.add(new T.BoxGeometry(1, 0.4, 6), V(23.5, 0.3, 14), null, 1, "#a87a4a"); K.box(W, 23.5, 14, 1.2, 6.2);

  // ======================================================================== A. the giant pool, with a spaceship mockup inside
  var PX = -11, PZ = -10, PW = 18, PD = 12;
  B.add(new T.BoxGeometry(PW + 1, 1.2, PD + 1), V(PX, 0.6, PZ), null, 1, "#5a8ab8");
  [[0, -PD / 2 - 0.35, PW + 1.4, 0.7], [0, PD / 2 + 0.35, PW + 1.4, 0.7], [-PW / 2 - 0.35, 0, 0.7, PD], [PW / 2 + 0.35, 0, 0.7, PD]].forEach(function (q) { B.add(new T.BoxGeometry(q[2], 0.16, q[3]), V(PX + q[0], 1.28, PZ + q[1]), null, 1, "#eef0f4"); });
  K.box(W, PX, PZ, PW + 1, PD + 1);
  scene.add(B.build());
  var waterM = new T.MeshStandardMaterial({ color: "#3ab8e8", transparent: true, opacity: 0.42, roughness: 0.05, metalness: 0.2, emissive: "#0a4a7a", emissiveIntensity: 0.35, depthWrite: false });
  var water = new T.Mesh(new T.PlaneGeometry(PW, PD, 30, 20), waterM); water.rotation.x = -Math.PI / 2; water.position.set(PX, 1.21, PZ); scene.add(water);
  var wpos = water.geometry.attributes.position, w0 = wpos.array.slice();
  W.ticks.push(function (t) { for (var q = 0; q < wpos.count; q++) wpos.setZ(q, Math.sin(w0[q * 3] * 0.8 + t * 1.6) * 0.04 + Math.cos(w0[q * 3 + 1] * 0.7 + t * 1.2) * 0.04); wpos.needsUpdate = true; });
  // the mockup: a white module lying in the water, with twelve task panels
  var mock = new T.Group(); mock.position.set(PX, 0.9, PZ); scene.add(mock);
  var mod = mesh(new T.CylinderGeometry(2, 2, 10, 24), std("#f4f6fa", { m: 0.3, r: 0.4 })); mod.rotation.z = Math.PI / 2; mock.add(mod);
  [-5, 5].forEach(function (x) { var cap = mesh(C.sphere(2, 20, 12), std("#e8ecf2", { m: 0.3, r: 0.4 }), x, 0, 0); cap.scale.x = 0.4; mock.add(cap); });
  var rails = std("#ffd36b", { m: 0.4, r: 0.4 });
  for (i = 0; i < 6; i++) { var hr = mesh(new T.TorusGeometry(0.35, 0.05, 6, 16, Math.PI), rails, -4 + i * 1.6, 2.0, 0.4); mock.add(hr); }
  var tasks = [];
  var TASKC = ["#ff7a5a", "#ffd36b", "#7ae08a", "#5ab8ff", "#c87aff", "#ff8ad0"];
  for (i = 0; i < 12; i++) {
    var ta = (i % 2 ? 0.55 : -0.25) + 0.2, tx = -4.4 + Math.floor(i / 2) * 1.75;
    var pn = new T.Group(); pn.position.set(tx, Math.sin(ta) * 2.02, Math.cos(ta) * 2.02); pn.rotation.x = -ta; mock.add(pn);
    pn.add(mesh(new T.BoxGeometry(0.9, 0.08, 0.7), std("#3a4252", { m: 0.5 })));
    var lt = mesh(new T.BoxGeometry(0.5, 0.1, 0.36), std(TASKC[i % 6], { e: TASKC[i % 6], ei: 0 }), 0, 0.05, 0); pn.add(lt); pn.userData.lt = lt;
    var gl = C.glowSprite(TASKC[i % 6], 1.6, 0); gl.position.y = 0.3; pn.add(gl); pn.userData.gl = gl;
    tasks.push(pn);
  }
  var diving = 0;
  var stA = K.reveal(W, { items: tasks, at: [PX + 2, PZ + 8.6], face: [PX, 1, PZ], cam: [PX + 6, 9, PZ + 15, PX, 0.8, PZ], lift: 0.2, color: "#9af0ff", sfx: "splash",
    on: function (it, k) { it.userData.lt.material.emissiveIntensity = k * 1.8; it.userData.gl.material.opacity = k * 0.8; },
    off: function (it) { it.userData.lt.material.emissiveIntensity = 0; it.userData.gl.material.opacity = 0; },
    onHit: function (i, it) { var p = V(); it.getWorldPosition(p); for (var b = 0; b < 3; b++) C.burst(scene, p.clone().add(V(0, 0.2, 0)), { color: "#e8fbff", n: 6, speed: 0.6, grav: -2.2, life: 1.4, size: 0.22 }); },
  });

  // ======================================================================== B. the centrifuge: a long arm, a capsule, and a G-meter
  var CX = 11, CZ = -10, CR = 7.4;
  var cen = new T.Group(); cen.position.set(CX, 0, CZ); scene.add(cen);
  cen.add(mesh(new T.CylinderGeometry(9, 9, 0.2, 48), std("#4a5464", { m: 0.3, r: 0.5 }), 0, 0.1, 0));
  var fence = mesh(new T.TorusGeometry(9.2, 0.08, 6, 64), std("#ffd36b", { m: 0.5 }), 0, 1.1, 0); fence.rotation.x = Math.PI / 2; cen.add(fence);
  for (i = 0; i < 16; i++) { var fa = i / 16 * 6.28; cen.add(mesh(new T.CylinderGeometry(0.05, 0.05, 1.1, 5), std("#ffd36b"), Math.cos(fa) * 9.2, 0.55, Math.sin(fa) * 9.2)); }
  K.round(W, CX, CZ, 9.4);
  cen.add(mesh(new T.CylinderGeometry(1.2, 1.5, 3, 16), std("#5a6474", { m: 0.6, r: 0.35 }), 0, 1.5, 0));
  var arm = new T.Group(); arm.position.y = 2.6; cen.add(arm);
  var beam1 = mesh(new T.BoxGeometry(CR * 2, 0.5, 0.8), std("#e8ecf2", { m: 0.5, r: 0.3 })); arm.add(beam1);
  var capsule = new T.Group(); capsule.position.x = CR; arm.add(capsule);
  var capM = mesh(C.sphere(1.3, 24, 16), std("#f4f6fa", { m: 0.4, r: 0.3 })); capM.scale.set(1.3, 1, 1); capsule.add(capM);
  var capWin = mesh(new T.CircleGeometry(0.55, 24), std("#9ad8ff", { e: "#3a8ac8", ei: 0.8, m: 0.6, r: 0.1 }), 0, 0.2, 1.31); capsule.add(capWin);
  var capL = C.glowSprite("#ff5a4a", 1.6, 0.9); capL.position.set(0, 1.3, 0); capsule.add(capL);
  var counter = mesh(new T.BoxGeometry(1.6, 1.2, 1.6), std("#3a4252", { m: 0.6 }), -CR, 0, 0); arm.add(counter);
  // the G-meter on a stand: twelve segments, green to red; every word calms one
  var gm = new T.Group(); gm.position.set(CX - 10.5, 0, CZ + 6.5); gm.rotation.y = 0.6; scene.add(gm); K.round(W, CX - 10.5, CZ + 6.5, 0.8);
  gm.add(mesh(new T.BoxGeometry(0.2, 3, 0.2), std("#3a4252", { m: 0.6 }), 0, 1.5, 0));
  gm.add(mesh(new T.BoxGeometry(2.4, 3.4, 0.25), std("#1a2030", { m: 0.4 }), 0, 4.4, 0));
  var gLbl = K.label("G-METER", "#ffe68a", 2.2); gLbl.position.set(0, 6.5, 0.2); gm.add(gLbl);
  var segs = [];
  for (i = 0; i < 12; i++) { var c = i < 4 ? "#5aff8a" : i < 8 ? "#ffd84a" : "#ff5a4a"; var sg = mesh(new T.BoxGeometry(1.8, 0.2, 0.06), std(c, { e: c, ei: 1.4 }), 0, 2.9 + i * 0.26, 0.15); gm.add(sg); segs.push(sg); }
  var spin = 0.4, wob = 0, calm = 0;
  W.ticks.push(function (t, dt) {
    arm.rotation.y += dt * spin; capsule.rotation.z = -Math.min(0.9, spin * 0.35);
    wob = Math.max(0, wob - dt * 1.5); arm.position.y = 2.6 + Math.sin(t * 30) * wob * 0.15;
    capL.material.opacity = Math.sin(t * 8) > 0 ? 0.9 : 0.2;
  });
  function setCalm(k) { calm = k; segs.forEach(function (s, q) { s.material.emissiveIntensity = q >= 12 - k ? 0.05 : 1.4; s.material.opacity = 1; }); }
  var stB = K.stage(W, { at: [CX - 4, CZ + 12], face: [CX, 2.5, CZ], cam: [CX - 9, 7.5, CZ + 19, CX - 2, 2.6, CZ],
    begin: function () { var s0 = spin; return tw(1.2, function (k) { spin = C.lerp(s0, 3.2, k); }); },
    target: function () { var p = V(); capsule.getWorldPosition(p); return p; },
    hit: function (i) {
      setCalm(i); AUDIO.sfx("flash");
      var p = V(); capsule.getWorldPosition(p); C.burst(scene, p, { color: "#9af0ff", n: 40, speed: 4, grav: 0 });
      var s0 = spin; return tw(0.5, function (k) { spin = C.lerp(s0, 3.2 - i / 12 * 2.6, k); });
    },
    miss: function () { wob = 1; AUDIO.sfx("hit"); var s0 = spin; return tw(0.5, function (k) { spin = s0 + Math.sin(k * Math.PI) * 1.2; }); },
    win: function () { var s0 = spin; return tw(1.4, function (k) { spin = C.lerp(s0, 0.15, k); }).then(function () { AUDIO.sfx("fanfare"); return wait(0.4); }); },
    reset: function () { spin = 0.4; setCalm(0); }, done: function () { spin = 0.15; setCalm(12); },
  });
  setCalm(0);

  // ======================================================================== C. suiting up: Isla's purple spacesuit, piece by piece, on a stand
  var SX = 0, SZ = 8;
  var sroom = new T.Group(); sroom.position.set(SX, 0, SZ); scene.add(sroom);
  sroom.add(mesh(new T.CylinderGeometry(1.6, 1.8, 0.3, 32), std("#3a4252", { m: 0.5 }), 0, 0.15, 0));
  var ringL = mesh(new T.TorusGeometry(1.7, 0.05, 6, 48), std("#9ad8ff", { e: "#7ab8ff", ei: 1.4 }), 0, 0.32, 0); ringL.rotation.x = Math.PI / 2; sroom.add(ringL);
  K.round(W, SX, SZ, 1.8);
  var su = new T.Group(); su.position.y = 0.3; sroom.add(su);
  var PURP = std("#9a6ad8", { r: 0.5, m: 0.15 }), WHT = std("#f4f2f8", { r: 0.5 }), GRY = std("#5a6474", { m: 0.5 });
  function part(geo, mat, x, y, z, rx, rz) { var m = mesh(geo, mat, x, y, z); if (rx) m.rotation.x = rx; if (rz) m.rotation.z = rz; su.add(m); return m; }
  var suitParts = [
    part(new T.BoxGeometry(0.34, 0.24, 0.5), GRY, -0.2, 0.12, 0.05), part(new T.BoxGeometry(0.34, 0.24, 0.5), GRY, 0.2, 0.12, 0.05),   // boots
    part(new T.CylinderGeometry(0.15, 0.14, 0.75, 12), PURP, -0.2, 0.62, 0), part(new T.CylinderGeometry(0.15, 0.14, 0.75, 12), PURP, 0.2, 0.62, 0),   // legs
    part(new T.CylinderGeometry(0.42, 0.36, 0.8, 16), WHT, 0, 1.38, 0),   // torso
    part(new T.CylinderGeometry(0.11, 0.1, 0.7, 10), PURP, -0.55, 1.35, 0, 0, 0.25), part(new T.CylinderGeometry(0.11, 0.1, 0.7, 10), PURP, 0.55, 1.35, 0, 0, -0.25),   // arms
    part(C.sphere(0.14, 12, 10), GRY, -0.64, 0.98, 0.02), part(C.sphere(0.14, 12, 10), GRY, 0.64, 0.98, 0.02),   // gloves
    part(new T.BoxGeometry(0.62, 0.7, 0.3), WHT, 0, 1.45, -0.38),   // backpack
    part(new T.TorusGeometry(0.3, 0.07, 8, 24), GRY, 0, 1.82, 0, Math.PI / 2),   // collar
    part(C.sphere(0.48, 28, 20), new T.MeshStandardMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.35, roughness: 0.02, metalness: 0.5, depthWrite: false }), 0, 2.2, 0),   // the bubble helmet
  ];
  var nameTag = K.label("ISLA", "#ffe68a", 1.2); nameTag.position.set(0, 1.55, 0.42); suitParts[4].add(nameTag); nameTag.position.set(0, 0.15, 0.42);
  var stC = K.reveal(W, { items: suitParts, at: [SX - 3.6, SZ + 2.4], face: [SX, 1.4, SZ], cam: [SX + 4.2, 2.9, SZ + 4.6, SX - 0.4, 1.3, SZ], lift: 0.1, color: "#d8b8ff", sfx: "place" });
  W.ticks.push(function (t) { su.rotation.y = Math.sin(t * 0.5) * 0.4; ringL.material.emissiveIntensity = 1 + Math.sin(t * 3) * 0.4; });

  W.sets = {
    train: { stages: [stA, stB, stC], spawn: { x: 0, z: 18, face: Math.PI }, letterSpots: [[-20, 10], [20, 6], [-6, 16], [4, 0], [-22, -19]], hatSpot: [22, 18],
      enter: function () { ECHO.on(false); CAST.eridMode(false); },
      setStage: function (s) { },
      look: { bloom: 0.35, vig: 0.32, warm: 0.02 } },
  };
  W.stages = W.sets.train.stages; W.spawn = W.sets.train.spawn; W.letterSpots = W.sets.train.letterSpots; W.hatSpot = W.sets.train.hatSpot; W.setStage = W.sets.train.setStage; W.look = W.sets.train.look;
  W.objs = { mock: mock, arm: arm, capsule: capsule, suit: su, setSpin: function (v) { spin = v; } };
  return W;
});
