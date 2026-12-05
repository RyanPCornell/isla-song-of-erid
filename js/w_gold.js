// ============================================================================
//  CHAPTER 2: GOLDSTONE, THE MOJAVE DESERT, AT NIGHT
//  The Deep Space Network's giant dishes under a sky full of stars, a trailer
//  with a big outdoor screen, Joshua trees, and a campfire.
//    gold: A. Point the Great Dish  B. The Campfire  C. Decode in Base Six (math)  D. Rocky's Message
// ============================================================================
KIT.register("gold", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("gold"), r = C.rng(912), i;
  var B0 = W.B0 = K.base({
    fog: "#1a1c34", fogNear: 70, fogFar: 260,
    sky: { top: "#04061a", mid: "#141a3c", bot: "#3a2a4a", sunDir: V(0.3, -0.2, -1), sun: "#ffffff", sunSize: 0, stars: 2.2 },
    env: ["#2a3a6a", "#3a3050", "#1a1414"],
    light: { sky: "#8a9ae8", ground: "#3a2a2a", hemi: 0.5, sun: "#b8c8ff", sunI: 0.75, sunPos: V(30, 50, 20), shadowR: 40 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky);
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 25 && z > -24 && z < 22; };
  var ground = W.ground = C.terrain(340, 140, function (x, z) { var d = Math.max(Math.abs(x) - 30, Math.abs(z) - 30, 0); return d > 0 ? C.fbm(x * 0.012, z * 0.012) * 26 * Math.min(1, d / 60) : 0; },
    function (x, z) { var n = C.noise(x * 0.3, z * 0.3); if (Math.abs(x - 12) < 3 && z > -6 && z < 22) return "#4a4a52"; return n > 0.6 ? "#8a7058" : n > 0.3 ? "#7c6450" : "#705a48"; });
  scene.add(ground); W.floors = [ground];
  var B = K.Batch({ r: 0.9 });
  // the far mountains, dark against the stars
  for (i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2 + 0.3, rr = 150 + r() * 30; B.add(new T.ConeGeometry(30 + r() * 30, 16 + r() * 22, 6), V(Math.cos(a) * rr, 6, Math.sin(a) * rr), [0, r() * 3, 0], [1, 1, 0.7], ["#2a2234", "#322840", "#241e30"][i % 3]); }
  // the service road
  B.add(new T.BoxGeometry(6, 0.05, 40), V(12, 0.03, 0), null, 1, "#3a3a42");
  for (i = 0; i < 8; i++) B.add(new T.BoxGeometry(0.2, 0.06, 1.6), V(12, 0.05, -16 + i * 5), null, 1, "#d8c86a");
  // Joshua trees: shaggy trunks and spiky leaf balls
  function joshua(x, z, s) {
    B.add(new T.CylinderGeometry(0.22 * s, 0.32 * s, 2.4 * s, 7), V(x, 1.2 * s, z), null, 1, "#5a4a3a");
    for (var k = 0; k < 3; k++) {
      var aa = k * 2.1 + x, len = (1.2 + (k % 2) * 0.5) * s, bx = x + Math.cos(aa) * len * 0.5, bz = z + Math.sin(aa) * len * 0.5, by = 2.4 * s + len * 0.35;
      B.add(new T.CylinderGeometry(0.14 * s, 0.2 * s, len, 6), V(bx, by, bz), [Math.sin(aa) * 0.7, 0, -Math.cos(aa) * 0.7], 1, "#5a4a3a");
      var tx = x + Math.cos(aa) * len, tz = z + Math.sin(aa) * len, ty = 2.4 * s + len * 0.75;
      for (var l = 0; l < 12; l++) { var la = l / 12 * 6.28; B.add(new T.ConeGeometry(0.05 * s, 0.7 * s, 3), V(tx + Math.cos(la) * 0.2 * s, ty + Math.sin(l) * 0.15 * s, tz + Math.sin(la) * 0.2 * s), [Math.sin(la) * 1.2, 0, -Math.cos(la) * 1.2], 1, l % 2 ? "#5a7a4a" : "#4a6a3a"); }
    }
    K.round(W, x, z, 0.6 * s);
  }
  [[-20, 14, 1.3], [18, 16, 1.1], [-22, -6, 1.2], [22, -2, 1.4], [-14, -18, 1], [6, 18, 0.9], [-30, 30, 1.6], [34, 24, 1.5], [-40, -10, 1.8], [40, -36, 1.6]].forEach(function (j) { joshua(j[0], j[1], j[2]); });
  for (i = 0; i < 40; i++) { var cx = (r() - 0.5) * 70, cz = (r() - 0.5) * 60; if (Math.abs(cx) < 8 && Math.abs(cz) < 10) continue; if (Math.abs(cx - 12) < 4) continue; B.add(new T.SphereGeometry(0.5 + r() * 0.4, 7, 5), V(cx, 0.3, cz), null, [1, 0.6, 1], ["#4a5a3a", "#3a4a30", "#5a5a3a"][i % 3]); }
  for (i = 0; i < 30; i++) K.addRock(B, (r() - 0.5) * 60, 0, (r() - 0.5) * 50, 0.2 + r() * 0.5, ["#6a5a4a", "#5a4a40"][i % 2], r);
  // the trailer with the big outdoor screen
  B.add(new T.BoxGeometry(5, 3, 10), V(18, 1.8, -8), null, 1, "#d8d8dc"); B.add(new T.BoxGeometry(5.2, 0.3, 10.2), V(18, 3.4, -8), null, 1, "#a8a8b0");
  K.box(W, 18, -8, 5, 10);
  for (i = 0; i < 3; i++) K.window2(scene, 15.45, 2.2, -11 + i * 3, 1.4, 0.9, -Math.PI / 2, "#ffd890");
  B.add(new T.BoxGeometry(0.4, 6, 0.4), V(10.5, 3, -14), null, 1, "#3a3a42"); B.add(new T.BoxGeometry(0.4, 6, 0.4), V(10.5, 3, -2), null, 1, "#3a3a42");
  K.round(W, 10.5, -14, 0.4); K.round(W, 10.5, -2, 0.4);
  scene.add(B.build());

  // ---- the three dishes: the Great Dish (seventy meters) and two smaller ones
  var big = CAST.buildDish({ d: 26, h: 15, tower: true, lattice: true, color: "#e8ecf0", glow: "#ffd36b" });
  big.position.set(0, 0, -40); scene.add(big);
  var bu = big.userData; bu.yaw.rotation.y = 0.9; bu.tilt.rotation.x = -0.25;
  var smalls = [[-34, -22, -0.6], [34, -28, 0.7]].map(function (p) { var d = CAST.buildDish({ d: 11, h: 7, tower: true, lattice: true }); d.position.set(p[0], 0, p[1]); d.userData.tilt.rotation.x = -0.9; d.userData.yaw.rotation.y = p[2]; scene.add(d); return d; });
  // red warning lights on top of the big dish, and its floodlit base
  var redL = C.glowSprite("#ff3a3a", 3, 0.9); redL.position.set(0, 0, bu.feedZ + 0.6); bu.tilt.add(redL);
  var flood = new T.PointLight("#ffe0b0", 1.4, 50, 2); flood.position.set(0, 4, -28); scene.add(flood);
  // Rocky's star: a bright little point, and the beam that finds it
  var star = C.glowSprite("#ffd36b", 9, 0.9); star.position.set(-130, 95, -30); scene.add(star);
  var star2 = C.glowSprite("#ffffff", 3, 1); star.add(star2);
  var beamM = new T.MeshBasicMaterial({ color: "#ffd36b", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false });
  var beam = new T.Mesh(new T.CylinderGeometry(0.15, 1.2, 1, 10, 1, true), beamM); scene.add(beam);
  function placeBeam() {
    var a = V(); bu.glow.getWorldPosition(a); var b = star.position.clone(), len = a.distanceTo(b);
    beam.scale.set(1, len, 1); beam.position.copy(a).add(b).multiplyScalar(0.5); beam.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  }
  W.ticks.push(function (t) { star.material.opacity = 0.75 + Math.sin(t * 2.3) * 0.2; redL.material.opacity = Math.sin(t * 2) > 0 ? 0.9 : 0.1; if (beamM.opacity > 0) placeBeam(); });
  // the target pose: point the dish's +z at the star
  var aim = (function () { var dx = star.position.x - big.position.x, dz = star.position.z - big.position.z, dy = star.position.y - 15; return { y: Math.atan2(dx, dz), x: -Math.atan2(dy, Math.hypot(dx, dz)) }; })();
  var Y0 = 0.9, X0 = -0.25;
  // twelve degree marks around the base
  var marks = [];
  for (i = 0; i < 12; i++) { var ma = C.lerp(Y0, aim.y, i / 11); var mk = mesh(new T.BoxGeometry(0.5, 0.1, 1.6), std("#ffd36b", { e: "#ffb020", ei: 0 }), Math.sin(ma) * 9, 0.08, -40 + Math.cos(ma) * 9); mk.rotation.y = ma; scene.add(mk); marks.push(mk); }
  var stA = K.stage(W, { at: [4, -20], face: [0, 10, -40], cam: [16, 6, -10, -8, 15, -40],
    target: function () { var p = V(); bu.glow.getWorldPosition(p); return p; },
    hit: function (i) {
      var y0 = bu.yaw.rotation.y, x0 = bu.tilt.rotation.x, k1 = Math.min(1, i / 12), y1 = C.lerp(Y0, aim.y, k1), x1 = C.lerp(X0, aim.x, k1);
      AUDIO.sfx("hum"); marks[Math.min(11, i - 1)].material.emissiveIntensity = 1.6;
      return tw(1.0, function (q) { bu.yaw.rotation.y = C.lerp(y0, y1, C.ease(q)); bu.tilt.rotation.x = C.lerp(x0, x1, C.ease(q)); bu.glow.material.opacity = Math.sin(q * Math.PI) * 0.7; }).then(function () {
        if (i >= 12) { beamM.opacity = 0.35; placeBeam(); AUDIO.sfx("chord", [60, 64, 67, 72]); C.burst(scene, star.position, { color: "#ffd36b", n: 60, speed: 8, grav: 0 }); }
      });
    },
    reset: function () { bu.yaw.rotation.y = Y0; bu.tilt.rotation.x = X0; beamM.opacity = 0; marks.forEach(function (m) { m.material.emissiveIntensity = 0; }); },
    done: function () { bu.yaw.rotation.y = aim.y; bu.tilt.rotation.x = aim.x; beamM.opacity = 0.3; marks.forEach(function (m) { m.material.emissiveIntensity = 1.2; }); },
  });

  // ======================================================================== B. the campfire under the dishes
  var FX0 = -6, FZ0 = -2, camp = new T.Group(); camp.position.set(FX0, 0, FZ0); scene.add(camp);
  var stones = new T.Group(); camp.add(stones);
  for (i = 0; i < 10; i++) { var sa = i / 10 * 6.28; stones.add(mesh(new T.DodecahedronGeometry(0.28, 0), std("#5a5250", { r: 1, flat: true }), Math.cos(sa) * 1.0, 0.15, Math.sin(sa) * 1.0)); }
  K.round(W, FX0, FZ0, 1.3);
  var flames = new T.Group(); flames.position.y = 0.2; camp.add(flames);
  var fireM = [std("#ffd36b", { e: "#ffb020", ei: 2.2, op: 0.9 }), std("#ff7a2a", { e: "#ff5a10", ei: 2, op: 0.85 })];
  for (i = 0; i < 7; i++) { var fl = mesh(new T.ConeGeometry(0.22, 1.0, 6), fireM[i % 2], Math.cos(i) * 0.25, 0.5, Math.sin(i) * 0.25); fl.castShadow = false; fl.userData.ph = i; flames.add(fl); }
  var fireGlow = C.glowSprite("#ffa040", 6, 0.6); fireGlow.position.y = 1; camp.add(fireGlow);
  var fireLight = new T.PointLight("#ff9a4a", 2.2, 16, 2); fireLight.position.y = 1.4; camp.add(fireLight);
  var fireK = 0.35;
  W.ticks.push(function (t) {
    flames.children.forEach(function (f) { var u = f.userData.ph; f.scale.set(fireK, fireK * (0.8 + Math.sin(t * 9 + u * 2) * 0.25), fireK); f.position.y = fireK * 0.5; });
    fireLight.intensity = (1.2 + fireK * 1.6) * (0.9 + Math.sin(t * 13) * 0.06 + Math.sin(t * 7.3) * 0.05);
    fireGlow.material.opacity = 0.35 + fireK * 0.3; fireGlow.scale.setScalar(4 + fireK * 3);
    if (Math.random() < 0.15 * fireK) C.burst(scene, V(FX0, 0.8 + fireK, FZ0), { color: "#ffb040", n: 1, speed: 0.6, grav: -1.2, life: 1.4, size: 0.25 });
  });
  // the twelve good things around the fire
  function item(fn, ang, rad, y) { var g = new T.Group(); fn(g); g.position.set(Math.cos(ang) * rad, y || 0, Math.sin(ang) * rad); g.rotation.y = -ang + Math.PI / 2; camp.add(g); return g; }
  function log(g) { var l = mesh(new T.CylinderGeometry(0.16, 0.18, 1.6, 8), std("#6a4428", { r: 0.95 }), 0, 0.2, 0); l.rotation.z = Math.PI / 2; g.add(l); }
  function stool(c) { return function (g) { g.add(mesh(new T.CylinderGeometry(0.35, 0.3, 0.45, 12), std(c, { r: 0.7 }), 0, 0.22, 0)); }; }
  function blanket(c) { return function (g) { var b = mesh(new T.BoxGeometry(1.4, 0.06, 1), std(c, { r: 1 }), 0, 0.03, 0); g.add(b); var b2 = mesh(new T.BoxGeometry(1.2, 0.06, 0.4), std(c, { r: 1 }), 0, 0.1, -0.3); b2.rotation.x = 0.3; g.add(b2); }; }
  function mug(c) { return function (g) { g.add(mesh(new T.CylinderGeometry(0.1, 0.09, 0.2, 12), std(c), 0, 0.1, 0)); var h = C.glowSprite("#ffffff", 0.5, 0.25); h.position.y = 0.35; g.add(h); }; }
  var stuff = [
    item(log, 0.4, 1.6), item(log, 2.6, 1.6),
    item(stool("#c83a3a"), 0.9, 2.4), item(stool("#3a6ac8"), 2.1, 2.4), item(stool("#3ab87a"), 3.6, 2.4),
    item(blanket("#d86a3a"), 4.6, 2.6), item(blanket("#6a4ac8"), 5.5, 2.6),
    item(mug("#ffd36b"), 0.9, 2.4, 0.46), item(mug("#ffffff"), 2.1, 2.4, 0.46),
    item(function (g) { for (var k = 0; k < 3; k++) { var st = mesh(new T.CylinderGeometry(0.015, 0.015, 1.4, 4), std("#a8845a"), k * 0.15, 0.4, 0); st.rotation.x = 0.9; g.add(st); g.add(mesh(new T.CylinderGeometry(0.06, 0.06, 0.1, 8), std("#fff8f0"), k * 0.15, 0.9, 0.55)); } }, 1.5, 1.8),
    item(function (g) { g.add(mesh(new T.CylinderGeometry(0.12, 0.12, 0.5, 10), std("#3a5a3a", { m: 0.5 }), 0, 0.25, 0)); g.add(mesh(new T.CylinderGeometry(0.06, 0.06, 0.12, 8), std("#c8c8c8", { m: 0.8 }), 0, 0.56, 0)); }, 3.1, 1.9),
    item(function (g) { g.add(mesh(new T.CylinderGeometry(0.1, 0.12, 0.5, 8), std("#2a2a30", { m: 0.6 }), 0, 0.25, 0)); var lg = mesh(C.sphere(0.12, 10, 8), std("#ffe8a0", { e: "#ffc860", ei: 2 }), 0, 0.6, 0); g.add(lg); var gg = C.glowSprite("#ffd070", 1.4, 0.6); gg.position.y = 0.6; g.add(gg); }, 5.0, 1.8),
  ];
  var stB = K.reveal(W, { items: stuff, at: [FX0 + 3.6, FZ0 + 3.6], face: [FX0, 0.5, FZ0], cam: [FX0 + 6, 3.4, FZ0 + 7, FX0, 0.6, FZ0], lift: 0.6, color: "#ffc060", sfx: "place",
    onHit: function (i) { var f0 = fireK; tw(0.8, function (k) { fireK = C.lerp(f0, 0.35 + i / 12 * 0.75, k); }); },
    reset: function () { fireK = 0.35; }, done: function () { fireK = 1.1; } });

  // ======================================================================== the big screen (the decoded numbers, then the message)
  var cv = document.createElement("canvas"); cv.width = 1024; cv.height = 640;
  var cx2 = cv.getContext("2d"), scrTex = new T.CanvasTexture(cv);
  var screen = new T.Mesh(new T.PlaneGeometry(11.6, 7.2), new T.MeshStandardMaterial({ map: scrTex, emissive: "#ffffff", emissiveMap: scrTex, emissiveIntensity: 0.9, roughness: 0.6 }));
  screen.position.set(10.3, 4.2, -8); screen.rotation.y = -Math.PI / 2; scene.add(screen);
  var MSG = ["HELLO. HELLO. EARTH.", "THIS IS ROCKY.", "ROCKY REMEMBER ISLA. AND GRACE.", "ERID GOING QUIET.", "TEN TOWERS SILENT.", "GRAY CRUST ON CRYSTALS.", "ERIDIANS CANNOT HEAR EACH OTHER.", "SHIPS LOST IN STORMS.", "ROCKY MATH NOT ENOUGH.", "NEED SMALL HUMAN. NEED ISLA.", "PLEASE COME.", "ROCKY FRIEND. ♫"];
  var NUMS = [["10", "6"], ["23", "15"], ["44", "28"], ["14", "10"]];
  function drawScreen(mode, n) {
    var g = cx2, w = 1024, h = 640;
    var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1a2a"); gr.addColorStop(1, "#04101a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(120,220,255,0.12)"; g.lineWidth = 1; for (var y = 0; y < h; y += 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = "#7ad8ff"; g.font = "bold 30px monospace"; g.fillText(mode === "msg" ? "DSS-14 GOLDSTONE  ·  DECODED MESSAGE" : mode === "num" ? "BASE SIX  →  OUR NUMBERS" : "DSS-14 GOLDSTONE  ·  SIGNAL", 30, 48);
    g.fillRect(30, 62, w - 60, 3);
    if (mode === "msg") {
      g.font = "bold 36px monospace";
      for (var k = 0; k < n; k++) { g.fillStyle = k === n - 1 ? "#ffffff" : "#9af0d0"; g.fillText(MSG[k], 40, 112 + k * 44); }
      if (n < 12) { g.fillStyle = "rgba(154,240,208,0.35)"; for (var q = n; q < 12; q++) g.fillText(MSG[q].replace(/[A-Z.]/g, function () { return "▓░▒"[Math.floor(Math.random() * 3)]; }), 40, 112 + q * 44); }
    } else if (mode === "num") {
      g.font = "bold 64px monospace";
      for (var m = 0; m < 4; m++) { var yy = 160 + m * 120; g.fillStyle = "#ffd36b"; g.fillText(NUMS[m][0] + "₆", 120, yy); g.fillStyle = "#7ad8ff"; g.fillText("→", 400, yy); g.fillStyle = m < n ? "#ffffff" : "rgba(255,255,255,0.18)"; g.fillText(m < n ? NUMS[m][1] : "?", 560, yy); }
    } else {   // the raw signal: a chord wave
      g.strokeStyle = "#9af0d0"; g.lineWidth = 4; g.beginPath();
      for (var x = 0; x < w - 60; x += 4) { var v = Math.sin(x * 0.05) * 60 + Math.sin(x * 0.08) * 40 + Math.sin(x * 0.12) * 25; if (x) g.lineTo(30 + x, 340 + v); else g.moveTo(30 + x, 340 + v); }
      g.stroke();
    }
    scrTex.needsUpdate = true;
  }
  drawScreen("wave", 0);
  var scrP = function (k, n) { return V(10.2, 7.3 - (k + 0.5) / n * 6.4, -8); };
  var stC = K.stage(W, { at: [4, -8], face: [10.3, 4, -8], cam: [-2, 4.6, -5, 10, 4.2, -8.4],
    begin: function () { drawScreen("num", 0); return wait(0.3); },
    target: function (k) { return V(10.2, 6.2 - k * 1.3, -8 + 1.5); },
    hit: function (i) { drawScreen("num", i); AUDIO.sfx("bell"); return wait(0.4); },
    reset: function () { drawScreen("wave", 0); }, done: function () { drawScreen("num", 4); },
  });
  var stD = K.stage(W, { at: [4, -8], face: [10.3, 4, -8], cam: [-2, 4.6, -5, 10, 4.2, -8.4],
    begin: function () { drawScreen("msg", 0); return wait(0.3); },
    target: function (k) { return scrP(k, 12).add(V(0, 0, 3)); },
    hit: function (i) { drawScreen("msg", i); AUDIO.sfx("chord", [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72]][(i - 1) % 4]); return wait(0.35); },
    reset: function () { drawScreen("wave", 0); }, done: function () { drawScreen("msg", 12); },
  });

  W.sets = {
    gold: { stages: [stA, stB, stC, stD], spawn: { x: 0, z: 18, face: Math.PI }, letterSpots: [[-18, 4], [20, 12], [-12, -16], [16, -20], [-2, 10], [22, 2]], hatSpot: [16, 0],
      enter: function () { ECHO.on(false); CAST.eridMode(false); },
      setStage: function (s) { if (s >= 3) drawScreen("num", 4); else if (s < 2) drawScreen("wave", 0); },
      look: { bloom: 0.75, vig: 0.45, warm: -0.02 } },
  };
  W.stages = W.sets.gold.stages; W.spawn = W.sets.gold.spawn; W.letterSpots = W.sets.gold.letterSpots; W.hatSpot = W.sets.gold.hatSpot; W.setStage = W.sets.gold.setStage; W.look = W.sets.gold.look;
  W.objs = { big: big, star: star, beam: beam, placeBeam: placeBeam, camp: camp, screen: screen, drawScreen: drawScreen, aim: aim, smalls: smalls };
  return W;
});
