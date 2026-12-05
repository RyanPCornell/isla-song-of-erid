// ============================================================================
//  CHAPTERS 5, 6 and 7: ERID
//  A hot, heavy, nearly lightless world. Isla's helmet turns sound into light
//  (ECHO, in echo.js): every footstep, word and song draws rings of light
//  across the dark rock. Far away, the crystal song towers glow, a few still
//  singing, most of them silent.
//  One map, three sets (only one set's buildings are shown at a time):
//    land:    A. The Landing Pad  B. Rocky's Family  C. Echo Tag (battle)
//    city:    A. The Market of Sounds  B. Eridian School  C. The Secret of Harmony (math)  D. The First Silent Tower
//    council: A. The Council Hall  B. Basalt's Doubts (battle)  C. The Vote
// ============================================================================
KIT.register("erid", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("erid"), r = C.rng(5150), i;
  var B0 = W.B0 = K.base({
    fog: "#1a0e08", fogNear: 40, fogFar: 150,
    sky: { top: "#050302", mid: "#140a06", bot: "#2e1a0e", sunDir: V(0.2, 0.3, -1), sun: "#ff9a50", sunSize: 0.25, stars: 0 },
    env: ["#3a2418", "#2a1a10", "#140a06"],
    light: { sky: "#ffb080", ground: "#2a1a10", hemi: 0.16, sun: "#ff9a60", sunI: 0.14, sunPos: V(20, 30, -30), shadowR: 40 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  function hFn(x, z) {
    var d = Math.max(Math.abs(x) - 28, Math.abs(z) - 24, 0);
    return C.fbm(x * 0.07 + 3, z * 0.07) * 0.5 + (d > 0 ? Math.pow(d / 12, 1.4) * 4 + C.fbm(x * 0.03, z * 0.03) * d * 0.4 : 0);
  }
  W.heightAt = function (x, z) { return hFn(x, z); };
  var zone = "land";
  W.walkable = function (x, z) { return Math.abs(x) < 25 && z > -21 && z < 20; };
  var ground = W.ground = C.terrain(320, 160, hFn, function (x, z) {
    var n = C.noise(x * 0.25, z * 0.25), n2 = C.noise(x * 0.9 + 4, z * 0.9);
    if (n2 > 0.86) return "#7a3a1a";   // warm cracks
    return n > 0.62 ? "#5a463c" : n > 0.35 ? "#4e3c34" : "#44342e";
  });
  scene.add(ground); W.floors = [ground];
  var B = K.Batch({ r: 0.95 });
  // rock spires and boulders all around, and far cliffs
  for (i = 0; i < 26; i++) { var a = r() * 6.28, rr = 34 + r() * 50, x = Math.cos(a) * rr, z = Math.sin(a) * rr; var hh = 4 + r() * 14; B.add(new T.ConeGeometry(1.5 + r() * 3, hh, 6), V(x, hFn(x, z) + hh / 2 - 0.5, z), [r() * 0.2, r() * 3, r() * 0.2], 1, ["#4a3a32", "#3e302a", "#54423a"][i % 3]); }
  for (i = 0; i < 40; i++) { var bx = (r() - 0.5) * 56, bz = (r() - 0.5) * 46; if (Math.abs(bx) < 23 && Math.abs(bz) < 19) continue; K.addRock(B, bx, hFn(bx, bz), bz, 0.6 + r() * 1.6, ["#5a463c", "#4a3a32"][i % 2], r); }
  // little crystal clusters scattered on the ground (they ring back when the echo passes)
  for (i = 0; i < 22; i++) { var cx = (r() - 0.5) * 60, cz = (r() - 0.5) * 50; if (Math.abs(cx) < 22 && Math.abs(cz) < 18 && r() < 0.7) continue; CAST.addCrystals(B, cx, hFn(cx, cz), cz, 0.3 + r() * 0.4, ["#9af0e0", "#c8a8ff", "#ffc890"][i % 3], r); }
  scene.add(B.build());

  // ---- the far song towers: a few still singing, most gone quiet
  var farTowers = [];
  for (i = 0; i < 9; i++) {
    var ta = i / 9 * Math.PI * 2 + 0.4, trr = 78 + (i % 3) * 14, tx = Math.cos(ta) * trr, tz = Math.sin(ta) * trr;
    var tower = CAST.buildSongTower(16 + (i % 4) * 5, { song: ["#ffb060", "#7af0d0", "#c8a8ff"][i % 3] });
    tower.position.set(tx, hFn(tx, tz) - 1, tz); scene.add(tower);
    var sing = i % 3 === 0; tower.userData.setSong(sing ? 1 : 0); tower.userData.singing = sing; farTowers.push(tower);
  }
  // heat shimmer: drifting orange motes are added by the world kit
  // ---- the echo pulses: singing towers sing; Isla's footsteps ping
  var lastStep = V(999, 0, 999), stepT = 0, towerT = 0;
  W.ticks.push(function (t, dt) {
    ECHO.tick(t);
    var isla = window.__isla && __isla.isla && __isla.isla();
    stepT += dt; towerT += dt;
    if (isla && isla.parent === scene && stepT > 0.9 && (isla.position.distanceTo(lastStep) > 2.2 || stepT > 3.2)) {
      stepT = 0; lastStep.copy(isla.position); ECHO.pulse(isla.position.clone().add(V(0, 0.3, 0)), "#7af0d0", { life: 2.6, power: 0.9 });
    }
    if (towerT > 3.4) { towerT = 0; var sg = farTowers.filter(function (f) { return f.userData.singing; }); var f = sg[Math.floor(Math.random() * sg.length)]; if (f) ECHO.pulse(f.position.clone().add(V(0, f.userData.top, 0)), ["#ffb060", "#c8a8ff", "#7af0d0"][Math.floor(Math.random() * 3)], { life: 7, power: 0.55 }); }
    farTowers.forEach(function (f, k) { if (f.userData.singing) f.userData.glow.material.opacity = 0.55 + Math.sin(t * 1.3 + k) * 0.2; });
  });
  W.onWord = function () { var isla = __isla.isla(); ECHO.pulse(isla.position.clone().add(V(0, 1, 0)), "#ffe68a", { life: 3, power: 1.4 }); };
  function ping(p, col, pw) { ECHO.pulse(p, col || "#7af0d0", { life: 3.2, power: pw || 1.3 }); }
  function wp(o) { var p = V(); o.getWorldPosition(p); return p; }

  // ======================================================================== the folk: twelve Eridians shared by all three sets
  var FOLK = ["opal", "eridkid", "granite", "rocky", "eridkid2", "opal", "eridkid", "rocky", "granite", "eridkid2", "opal", "eridkid"];
  var folk = FOLK.map(function (k, n) { var e = CAST.eridian(k); e.userData.base = e.scale.x * (0.9 + (n % 3) * 0.08); e.userData.t = n; scene.add(e); return e; });
  function folkOn(it, k) { it.visible = true; var s = it.userData.base * it.userData.zs; it.scale.setScalar(Math.max(0.001, s * C.easeOut(k) * (1 + Math.sin(k * Math.PI) * 0.2))); }
  function folkOff(it) { it.visible = false; }
  W.ticks.push(function (t, dt) { folk.forEach(function (f) { if (f.visible) TEAM.animate(f, dt); }); });
  function placeFolk(list, zs, faceAt) {
    folk.forEach(function (f, k) {
      var p = list[k]; f.position.set(p[0], (p[2] || 0) + hFn(p[0], p[1]), p[1]); f.userData.zs = zs; f.scale.setScalar(f.userData.base * zs);
      f.rotation.y = Math.atan2(faceAt[0] - p[0], faceAt[1] - p[1]);
    });
  }

  var groups = {}, obs = {}, setStages = {};
  function zoneStart(name) { groups[name] = new T.Group(); scene.add(groups[name]); W.obstacles = []; return groups[name]; }
  function zoneEnd(name) { obs[name] = W.obstacles; }

  // ======================================================================== LAND
  var G = zoneStart("land"), LB = K.Batch({ r: 0.9 });
  // the landing pad: a smooth disc of fused rock, and the Thimble's lander on it
  var PX = 0, PZ = -7;
  LB.add(new T.CylinderGeometry(7, 7.3, 0.4, 40), V(PX, hFn(PX, PZ) + 0.1, PZ), null, 1, "#6a5a50");
  LB.add(new T.CylinderGeometry(5.6, 5.6, 0.42, 40), V(PX, hFn(PX, PZ) + 0.11, PZ), null, 1, "#5a4c44");
  // Rocky's family home: a stone dome with a round door, and a little garden of crystals
  var HX = 14, HZ = -15;
  LB.add(new T.SphereGeometry(5, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), V(HX, hFn(HX, HZ) - 0.2, HZ), null, [1, 0.8, 1], "#6e5c50");
  LB.add(new T.TorusGeometry(1.3, 0.25, 8, 20, Math.PI), V(HX - 1.6, hFn(HX, HZ), HZ + 4.2), [0, -0.35, 0], 1, "#8a7466");
  for (i = 0; i < 6; i++) CAST.addCrystals(LB, HX - 6 + i * 2.2, hFn(HX - 6 + i * 2.2, HZ + 5.5), HZ + 5.5 + (i % 2), 0.35, ["#7af0d0", "#ffc890"][i % 2], r);
  K.round(W, HX, HZ, 5.2);
  // echo tag arena: twelve standing stones in a ring
  var AX = -12, AZ = -5, stonesT = [];
  for (i = 0; i < 12; i++) { var sa = i / 12 * 6.28, sx = AX + Math.cos(sa) * 6.5, sz = AZ + Math.sin(sa) * 5.2, sh = 2.2 + (i % 3) * 0.7; LB.add(new T.BoxGeometry(1.3, sh, 0.9), V(sx, hFn(sx, sz) + sh / 2 - 0.2, sz), [0, sa + 0.3, (i % 2 ? 0.08 : -0.06)], 1, ["#5e4c42", "#544238"][i % 2]); K.round(W, sx, sz, 0.8); stonesT.push(V(sx, hFn(sx, sz), sz)); }
  G.add(LB.build());
  var lander = CAST.buildLander(); lander.position.set(PX, hFn(PX, PZ) + 0.3, PZ); lander.rotation.y = 0.3; G.add(lander); K.round(W, PX, PZ, 2.8);
  // A. twelve pad beacons
  var beacons = [];
  for (i = 0; i < 12; i++) {
    var ba = i / 12 * 6.28, bxp = PX + Math.cos(ba) * 6.3, bzp = PZ + Math.sin(ba) * 6.3, bc = new T.Group(); bc.position.set(bxp, hFn(PX, PZ) + 0.3, bzp); G.add(bc);
    var post = mesh(new T.OctahedronGeometry(0.28, 0), std("#bff0ff", { e: "#7af0d0", ei: 0, flat: true })); post.scale.y = 1.8; post.position.y = 0.4; bc.add(post);
    var bg = C.glowSprite("#7af0d0", 2, 0); bg.position.y = 0.5; bc.add(bg); bc.userData = { post: post, gl: bg }; beacons.push(bc);
  }
  var stL1 = K.reveal(W, { items: beacons, at: [PX + 3, PZ + 10.5], face: [PX, 1, PZ], cam: [PX + 9, 8, PZ + 17, PX, 0.6, PZ], lift: 0.6, color: "#7af0d0", sfx: "hum",
    on: function (it, k) { it.userData.post.material.emissiveIntensity = k * 2; it.userData.gl.material.opacity = k * 0.8; },
    off: function (it) { it.userData.post.material.emissiveIntensity = 0; it.userData.gl.material.opacity = 0; },
    onHit: function (i, it) { ping(wp(it), "#7af0d0", 1.6); },
  });
  // B. Rocky's family: twelve "rocks" by the door stand up and say hello in chords
  var FAM = []; for (i = 0; i < 12; i++) FAM.push([7.5 + (i % 6) * 2.1, -8 - Math.floor(i / 6) * 2.3]);
  var HELLO = [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [67, 71, 74], [65, 69, 72], [64, 67, 71], [62, 65, 69], [60, 64, 67], [72, 76, 79]];
  var stL2 = K.reveal(W, { items: folk, at: [12, 0.5], face: [12, 0.6, -9], cam: [8.5, 5, 6.5, 12.5, 0.6, -9.5], lift: 1.2, color: "#ffc890", sfx: false,
    on: folkOn, off: folkOff, onHit: function (i, it) { AUDIO.sfx("chord", HELLO[(i - 1) % 12]); ping(wp(it), "#ffc890", 1.2); it.userData.mode = "happy"; } });
  // C. echo tag: Tik hides behind the standing stones
  var tagTik = CAST.eridian("tik"); tagTik.visible = false; G.add(tagTik);
  var HIDE = [3, 8, 1, 10, 5, 0, 7, 11, 2, 9, 4, 6];
  function hideSpot(k) { var s = stonesT[HIDE[k % 12]], d = V(s.x - AX, 0, s.z - AZ).normalize(); return s.clone().addScaledVector(d, 1.1); }
  function teamTik(v) { var M = GAME.M; if (M && M.tik) M.tik.visible = v; }
  var stL3 = K.stage(W, { at: [AX + 1, AZ + 9], face: [AX, 1, AZ], cam: [AX + 6, 9, AZ + 15, AX, 0.4, AZ - 0.5],
    begin: function () { teamTik(false); tagTik.visible = false; return wait(0.3); },
    target: function (k) { return hideSpot(k).add(V(0, 0.8, 0)); },
    hit: function (i) {
      var p = hideSpot(i - 1); ping(p.clone().add(V(0, 1, 0)), "#ffe68a", 1.8);
      tagTik.visible = true; tagTik.position.copy(p); tagTik.rotation.y = Math.atan2(AX - p.x, AZ - p.z); AUDIO.sfx("giggle");
      return tw(0.9, function (k) { tagTik.position.y = p.y + Math.sin(k * Math.PI) * 0.9; tagTik.scale.setScalar(0.64 * Math.min(1, k * 4)); }).then(function () {
        if (i < 12) return tw(0.25, function (k) { tagTik.scale.setScalar(0.64 * (1 - k)); }).then(function () { tagTik.visible = false; });
      });
    },
    miss: function () { var p = hideSpot(Math.floor(Math.random() * 12)); ping(p, "#ff8ad0", 0.8); AUDIO.sfx("giggle"); return wait(0.6); },
    win: function () { tagTik.visible = true; tagTik.position.set(AX, hFn(AX, AZ), AZ); tagTik.scale.setScalar(0.64); ping(tagTik.position.clone(), "#ffe68a", 2); AUDIO.sfx("fanfare"); return tw(1.2, function (k) { tagTik.position.y = hFn(AX, AZ) + Math.abs(Math.sin(k * Math.PI * 3)) * 0.8; }).then(function () { tagTik.visible = false; teamTik(true); }); },
    reset: function () { tagTik.visible = false; teamTik(true); }, done: function () { tagTik.visible = false; teamTik(true); },
  });
  zoneEnd("land");

  // ======================================================================== CITY
  G = zoneStart("city"); var CB = K.Batch({ r: 0.9 });
  // houses: domes and stacked stone, the city wall
  for (i = 0; i < 14; i++) { var ha = i / 14 * 6.28, hr = 30 + (i % 3) * 5, hx = Math.cos(ha) * hr, hz = Math.sin(ha) * hr; CB.add(new T.SphereGeometry(3 + (i % 3), 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), V(hx, hFn(hx, hz) - 0.3, hz), null, [1, 0.8 + (i % 2) * 0.3, 1], ["#6e5c50", "#7a6658", "#64544a"][i % 3]); }
  // A. the market street: two rows of six stalls
  var stalls = [], STC = ["#ffb060", "#7af0d0", "#c8a8ff", "#ff8ad0", "#ffe68a", "#9ad8ff"];
  for (i = 0; i < 12; i++) {
    var row = Math.floor(i / 6), sxp = -19 + (i % 6) * 3, szp = row ? -13 : -4, st = new T.Group(); st.position.set(sxp, hFn(sxp, szp), szp); st.rotation.y = row ? 0 : Math.PI; G.add(st);
    CB.add(new T.BoxGeometry(2.4, 1.0, 1.2), V(sxp, hFn(sxp, szp) + 0.5, szp), null, 1, "#6a5448");
    [-1, 1].forEach(function (s) { CB.add(new T.CylinderGeometry(0.1, 0.12, 2.8, 6), V(sxp + s * 1.1, hFn(sxp, szp) + 1.4, szp + (row ? -0.5 : 0.5)), null, 1, "#4a3a32"); });
    CB.add(new T.BoxGeometry(2.8, 0.12, 1.8), V(sxp, hFn(sxp, szp) + 2.8, szp), [row ? 0.18 : -0.18, 0, 0], 1, ["#8a5a3a", "#6a4a5a", "#5a6a4a"][i % 3]);
    K.box(W, sxp, szp, 2.6, 1.4);
    var chime = new T.Group(); chime.position.set(0, 1.2, 0); st.add(chime);
    for (var cc = 0; cc < 3; cc++) { var cr = mesh(new T.OctahedronGeometry(0.2, 0), std(STC[i % 6], { e: STC[i % 6], ei: 0, flat: true, r: 0.2 }), -0.5 + cc * 0.5, 0.25, 0); cr.scale.y = 1.8; chime.add(cr); }
    var cg = C.glowSprite(STC[i % 6], 2.4, 0); cg.position.y = 0.4; chime.add(cg);
    chime.userData = { gl: cg }; stalls.push(chime);
  }
  var stC1 = K.reveal(W, { items: stalls, at: [-11.5, 1.5], face: [-11.5, 1, -8.5], cam: [-4, 7.5, 6, -12, 0.8, -9], lift: 0.4, color: "#ffc890", sfx: false,
    on: function (it, k) { it.children.forEach(function (c) { if (c.material && c.material.emissive) c.material.emissiveIntensity = k * 1.8; }); it.userData.gl.material.opacity = k * 0.8; it.rotation.y = (1 - k) * 3; },
    off: function (it) { it.children.forEach(function (c) { if (c.material && c.material.emissive) c.material.emissiveIntensity = 0; }); it.userData.gl.material.opacity = 0; },
    onHit: function (i, it) { AUDIO.sfx("chord", HELLO[(i - 1) % 12].map(function (m) { return m + 5; })); ping(wp(it), STC[(i - 1) % 6], 1.3); },
  });
  W.ticks.push(function (t) { if (zone === "city") stalls.forEach(function (s, k) { s.position.y = 1.2 + Math.sin(t * 2 + k) * 0.06; }); });
  // B. the school: twelve students (the folk, small), a teacher and a big singing slate
  var SCX = -14, SCZ = 12;
  CB.add(new T.BoxGeometry(6, 3.2, 0.5), V(SCX, hFn(SCX, SCZ + 4) + 1.6, SCZ + 4.2), null, 1, "#3a2e2a");
  K.box(W, SCX, SCZ + 4.2, 6, 0.8);
  var slate = mesh(new T.PlaneGeometry(5.4, 2.6), std("#1a2a2a", { e: "#0a3a3a", ei: 0.4 }), SCX, hFn(SCX, SCZ + 4) + 1.8, SCZ + 3.9); slate.rotation.y = Math.PI; G.add(slate);
  var teacher = CAST.eridian("granite"); teacher.position.set(SCX + 3.6, hFn(SCX + 3.6, SCZ + 2.8), SCZ + 2.8); teacher.rotation.y = Math.PI; G.add(teacher);
  var answers = [], SCH = [];
  for (i = 0; i < 12; i++) { SCH.push([SCX - 5 + (i % 6) * 2, SCZ - Math.floor(i / 6) * 2]); var an = C.letterSprite(["6", "12", "♪", "3", "♫", "36", "★", "18", "♪", "24", "♫", "60"][i], STC[i % 6], 0.7); an.visible = false; G.add(an); answers.push(an); }
  var stC2 = K.reveal(W, { items: answers, at: [SCX + 5.5, SCZ - 6], face: [SCX, 0.6, SCZ], cam: [SCX + 6, 5, SCZ - 9.5, SCX - 0.5, 0.6, SCZ + 1.2], lift: 0.1, color: "#ffe68a", sfx: "bell",
    onHit: function (i, it) { ping(wp(it), "#ffe68a", 1); var f = folk[(i - 1) % 12]; f.userData.mode = "happy"; } });
  // C. the monochord: one long string, cut in half and in thirds
  var MX = 15, MZ = 3;
  CB.add(new T.BoxGeometry(8, 0.6, 1.2), V(MX, hFn(MX, MZ) + 0.9, MZ), null, 1, "#8a6a4a");
  [-3.8, 3.8].forEach(function (dx) { CB.add(new T.BoxGeometry(0.3, 1.2, 1.2), V(MX + dx, hFn(MX, MZ) + 0.6, MZ), null, 1, "#6a4a32"); });
  K.box(W, MX, MZ, 8.4, 1.6);
  var strM = new T.MeshBasicMaterial({ color: "#ffe6a0" }), string = mesh(new T.CylinderGeometry(0.025, 0.025, 7.6, 6), strM, MX, hFn(MX, MZ) + 1.35, MZ); string.rotation.z = Math.PI / 2; G.add(string);
  var bridges = [MX, MX - 3.8 + 7.6 / 3, MX - 3.8 + 7.6 * 2 / 3].map(function (bxp) { var b = mesh(new T.BoxGeometry(0.12, 0.5, 0.6), std("#d8a860", { e: "#ffb060", ei: 0 }), bxp, hFn(MX, MZ) + 1.25, MZ); G.add(b); return b; });
  var mLabels = ["30 cm", "20 cm", "40 cm", "18 notes"].map(function (s, k) { var l = K.label(s, ["#ffe68a", "#9af0ff", "#ffb0d8", "#a8ff8a"][k], 2.8); l.position.set(MX - 4.5 + k * 3, hFn(MX, MZ) + 3.4 + (k % 2) * 0.6, MZ); G.add(l); return l; });
  var stC3 = K.reveal(W, { items: mLabels, at: [MX - 1, MZ + 6.5], face: [MX, 1.4, MZ], cam: [MX - 2, 4.4, MZ + 10.5, MX, 2.2, MZ], lift: 0, color: "#ffe68a", sfx: false,
    onHit: function (i) { var b = bridges[Math.min(2, i - 1)]; if (b) b.material.emissiveIntensity = 1.6; AUDIO.sfx("chord", [[60, 72], [60, 67], [60, 67, 72], [60, 64, 67, 72]][i - 1]); ping(string.position.clone(), "#ffe6a0", 1.2); },
    reset: function () { bridges.forEach(function (b) { b.material.emissiveIntensity = 0; }); }, done: function () { bridges.forEach(function (b) { b.material.emissiveIntensity = 1.2; }); } });
  W.ticks.push(function (t) { if (zone === "city") string.scale.x = 1 + Math.sin(t * 60) * 0.3; });
  // D. the first silent tower: twelve stone rings, each rung back to life
  var TX = 11, TZ = -15, silent = CAST.buildSongTower(26.4, { song: "#7af0d0" }); silent.position.set(TX, hFn(TX, TZ) - 0.3, TZ); G.add(silent); silent.userData.setSong(0); K.round(W, TX, TZ, 2.6);
  var tu = silent.userData;
  var stC4 = K.reveal(W, { items: tu.rings, at: [TX - 6, TZ + 9], face: [TX, 8, TZ], cam: [TX - 13, 7, TZ + 15, TX, 10, TZ], lift: 0, color: "#7af0d0", sfx: false,
    target: function (k) { return wp(tu.rings[k % 12]).add(V(0, 0, 2)); },
    on: function (it, k) { it.material.emissiveIntensity = k * 1.6; },
    off: function (it) { it.material.emissiveIntensity = 0; },
    onHit: function (i, it) { AUDIO.sfx("chord", [48 + i, 55 + i, 60 + i]); ping(wp(it), "#7af0d0", 1.4); },
    reset: function () { tu.setSong(0); }, done: function () { tu.rings.forEach(function (b) { b.material.emissiveIntensity = 1.6; }); tu.glow.material.opacity = 0.25; },
    win: function () { tu.glow.material.opacity = 0.25; tu.mat.emissiveIntensity = 0.4; ping(wp(tu.crys), "#7af0d0", 2); AUDIO.sfx("swell"); return wait(1); },
  });
  G.add(CB.build());
  zoneEnd("city");

  // ======================================================================== COUNCIL
  G = zoneStart("council"); var HB = K.Batch({ r: 0.9 });
  var CX = 0, CZ = -6;
  // the round hall: a raised ring of twelve seats, twelve tall pillars, a central dais
  HB.add(new T.CylinderGeometry(15, 15.5, 0.4, 48), V(CX, hFn(CX, CZ) + 0.05, CZ), null, 1, "#5a4a42");
  HB.add(new T.CylinderGeometry(3, 3.4, 1, 24), V(CX, hFn(CX, CZ) + 0.5, CZ), null, 1, "#7a6658");
  K.round(W, CX, CZ, 3.4);
  var seats = [], SEATP = [];
  for (i = 0; i < 12; i++) {
    var sa2 = Math.PI * 0.92 + i / 11 * Math.PI * 1.16, sxx = CX + Math.cos(sa2) * 10, szz = CZ + Math.sin(sa2) * 9; SEATP.push([sxx, szz, 1.1]);
    HB.add(new T.BoxGeometry(2, 1.1, 1.6), V(sxx, hFn(sxx, szz) + 0.55, szz), [0, -sa2 + Math.PI / 2, 0], 1, "#6e5c50");
    HB.add(new T.BoxGeometry(2, 2.4, 0.4), V(sxx + Math.cos(sa2) * 0.8, hFn(sxx, szz) + 1.2, szz + Math.sin(sa2) * 0.8), [0, -sa2 + Math.PI / 2, 0], 1, "#5e4c42");
    K.round(W, sxx, szz, 1.1);
    var pa = sa2 + 0.13, ppx = CX + Math.cos(pa) * 14, ppz = CZ + Math.sin(pa) * 13; HB.add(new T.CylinderGeometry(0.6, 0.8, 12, 8), V(ppx, hFn(ppx, ppz) + 6, ppz), null, 1, "#4e3e36"); K.round(W, ppx, ppz, 0.9);
    var seatGlow = mesh(new T.TorusGeometry(0.9, 0.06, 6, 24), std("#e8c040", { e: "#e8c040", ei: 0 }), sxx, hFn(sxx, szz) + 1.12, szz); seatGlow.rotation.x = Math.PI / 2; G.add(seatGlow);
    seatGlow.userData.f = i; seats.push(seatGlow);
  }
  G.add(HB.build());
  var basalt = CAST.eridian("basalt"); basalt.position.set(CX, hFn(CX, CZ) + 1, CZ); basalt.rotation.y = 0; G.add(basalt);
  W.ticks.push(function (t, dt) { if (zone === "council") TEAM.animate(basalt, dt); });
  // A. light the seats: each elder (the folk) appears
  var stK1 = K.reveal(W, { items: seats, at: [CX, CZ + 12], face: [CX, 1, CZ], cam: [CX + 4, 11, CZ + 23, CX, 1, CZ - 2], lift: 0.8, color: "#e8c040", sfx: false,
    on: function (it, k) { it.material.emissiveIntensity = k * 1.8; folkOn(folk[it.userData.f], k); },
    off: function (it) { it.material.emissiveIntensity = 0; folkOff(folk[it.userData.f]); },
    onHit: function (i, it) { AUDIO.sfx("chord", HELLO[(i - 1) % 12].map(function (m) { return m - 5; })); ping(wp(it), "#e8c040", 1.2); },
  });
  // B. Basalt's doubts: twelve objections hang over the hall; each word pops one
  var OBJ = ["Too small!", "Too soft!", "Too squeaky!", "No eyes? No, wait...", "Humans break things!", "Not Eridian!", "Too young!", "Towers are OURS!", "Math is wrong!", "Too loud!", "Too quiet!", "HMPH!"];
  var doubts = OBJ.map(function (s, k) { var l = K.label(s, "#ff9a6a", 3.6); var a = k / 12 * Math.PI * 2; l.position.set(CX + Math.cos(a) * 4.6, hFn(CX, CZ) + 4 + (k % 3) * 1.1, CZ + Math.sin(a) * 3.2); G.add(l); return l; });
  var bEmber = 1;
  var stK2 = K.stage(W, { at: [CX, CZ + 10], face: [CX, 2, CZ], cam: [CX - 3, 5.2, CZ + 15, CX, 3.4, CZ],
    target: function (k) { return doubts[k % 12].position.clone(); },
    hit: function (i) { var d = doubts[(i - 1) % 12]; ping(d.position.clone(), "#ffe68a", 1.3); C.burst(scene, d.position, { color: "#ffb080", n: 40, speed: 4, grav: 0 }); AUDIO.sfx("pop"); bEmber = 1 - i / 12;
      return tw(0.4, function (k) { d.scale.setScalar(Math.max(0.001, 1 - k)); d.material.opacity = 1 - k; }).then(function () { d.visible = false; }); },
    miss: function () { AUDIO.sfx("rumble"); if (window.FX) FX.shake(0.3); ping(basalt.position.clone(), "#ff5a3a", 1); var y0 = basalt.position.y; return tw(0.5, function (k) { basalt.position.y = y0 + Math.sin(k * Math.PI) * 0.6; }); },
    reset: function () { bEmber = 1; doubts.forEach(function (d) { d.visible = true; d.scale.setScalar(1); d.material.opacity = 1; }); },
    done: function () { bEmber = 0; doubts.forEach(function (d) { d.visible = false; }); },
  });
  doubts.forEach(function (d) { d.userData.s1 = d.scale.clone(); });
  stK2.reset = (function (f) { return function () { f(); doubts.forEach(function (d) { d.scale.copy(d.userData.s1); }); }; })(stK2.reset);
  stK2.enc.hit = (function (h) { return function (i) { var d = doubts[(i - 1) % 12], s = d.userData.s1.clone(); return tw(0.4, function (k) { d.scale.copy(s).multiplyScalar(Math.max(0.001, 1 - k)); }).then(function () { d.visible = false; ping(d.position.clone(), "#ffe68a", 1.3); C.burst(scene, d.position, { color: "#ffb080", n: 40, speed: 4, grav: 0 }); AUDIO.sfx("pop"); bEmber = 1 - i / 12; }); }; })(stK2.enc.hit);
  W.ticks.push(function (t) { if (zone === "council") doubts.forEach(function (d, k) { if (d.visible) d.position.y = hFn(CX, CZ) + 4 + (k % 3) * 1.1 + Math.sin(t * 1.4 + k) * 0.15; }); });
  // C. the vote: each elder raises a golden crystal
  var votes = folk.map(function (f, k) { var v = mesh(new T.OctahedronGeometry(0.3, 0), std("#ffe68a", { e: "#ffc040", ei: 1.6, flat: true })); v.scale.y = 1.7; v.visible = false; G.add(v); var vg = C.glowSprite("#ffd36b", 2, 0.7); v.add(vg); return v; });
  var stK3 = K.reveal(W, { items: votes, at: [CX, CZ + 12], face: [CX, 1, CZ], cam: [CX - 4, 10, CZ + 22, CX, 1.4, CZ - 2], lift: 0.4, color: "#ffe68a", sfx: false,
    onHit: function (i, it) { AUDIO.sfx("chord", HELLO[(i - 1) % 12]); ping(wp(it), "#ffe68a", 1.2); folk[(i - 1) % 12].userData.mode = "happy"; } });
  W.ticks.push(function (t) { if (zone === "council") votes.forEach(function (v, k) { var f = folk[k]; v.position.set(f.position.x, f.position.y + 1.7 + Math.sin(t * 2 + k) * 0.1, f.position.z); v.rotation.y = t + k; }); });
  zoneEnd("council");

  // ======================================================================== echo on everything; sets
  ECHO.attach(scene);
  var attachT = 0;
  W.ticks.push(function (t, dt) { attachT += dt; if (attachT > 1.5) { attachT = 0; ECHO.attach(scene); } });
  function showZone(name) {
    zone = name;
    Object.keys(groups).forEach(function (k) { groups[k].visible = k === name; });
    W.obstacles = obs[name];
    tagTik.visible = false;
    if (name === "land") placeFolk(FAM, 1, [12, 4]);
    else if (name === "city") placeFolk(SCH, 0.62, [SCX, SCZ + 4]);
    else placeFolk(SEATP, 1, [CX, CZ]);
    folk.forEach(function (f) { f.visible = name === "city"; });
    answers.forEach(function (a, k) { var p = SCH[k]; a.position.set(p[0], hFn(p[0], p[1]) + 1.5, p[1]); });
    ECHO.on(true, 0.07); CAST.eridMode(true);
  }
  var LOOK = { bloom: 0.9, vig: 0.55, warm: 0.04 };
  W.sets = {
    land: { stages: [stL1, stL2, stL3], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-20, 12], [20, 10], [-18, -16], [4, -18], [22, -4]], hatSpot: [-22, 4],
      enter: function () { showZone("land"); }, setStage: function (s) { folk.forEach(function (f) { f.visible = s >= 2; }); }, look: LOOK },
    city: { stages: [stC1, stC2, stC3, stC4], spawn: { x: 0, z: 14, face: Math.PI }, letterSpots: [[-22, 4], [22, 12], [2, -18], [20, -12], [-4, 6]], hatSpot: [-22, 16],
      enter: function () { showZone("city"); }, setStage: function (s) { mLabels.forEach(function (l) { l.visible = s >= 2; }); }, look: LOOK },
    council: { stages: [stK1, stK2, stK3], spawn: { x: 0, z: 16, face: Math.PI }, letterSpots: [[-20, 12], [20, 12], [-16, -18], [16, -18]], hatSpot: [-22, 18],
      enter: function () { showZone("council"); }, setStage: function (s) { folk.forEach(function (f) { f.visible = s >= 1; }); }, look: LOOK },
  };
  showZone("land");
  W.stages = W.sets.land.stages; W.spawn = W.sets.land.spawn; W.letterSpots = W.sets.land.letterSpots; W.hatSpot = W.sets.land.hatSpot; W.setStage = W.sets.land.setStage; W.look = LOOK;
  W.objs = { lander: lander, folk: folk, tagTik: tagTik, basalt: basalt, silent: silent, farTowers: farTowers, showZone: showZone, hFn: hFn, groups: groups };
  return W;
});
