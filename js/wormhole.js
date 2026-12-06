// ============================================================================
//  THE WORMHOLE (cutscene props)
//  WORMHOLE.sphere(r): a spherical wormhole. Looking into it, you see the sky on
//    the other side, bent around the edge like light through a glass marble, with
//    a bright ring where the bending is strongest. setSide(0) shows Erid's side
//    (amber clouds, a dim orange star, the planet); setSide(1) shows Earth's side.
//  WORMHOLE.tunnel(): the ride through: a long twisting tube of flowing colour,
//    star streaks and bright rings, with rings of sound and music notes inside.
//  WORMHOLE.beacon(): one Xenonite beacon of the ring that opens it.
// ============================================================================
window.WORMHOLE = (function () {
  var C = CORE, T = THREE, V = function (x, y, z) { return new T.Vector3(x || 0, y || 0, z || 0); };

  var NOISE = [
    "float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }",
    "float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);",
    "  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }",
    "float fbm(vec3 p){ float a=0.5, s=0.0; for(int k=0;k<4;k++){ s+=a*n3(p); p*=2.03; a*=0.5; } return s; }",
  ].join("\n");

  // ---------------------------------------------------------------- the sphere
  function sphere(r) {
    var g = new T.Group();
    var mat = new T.ShaderMaterial({
      uniforms: { t: { value: 0 }, side: { value: 0 }, open: { value: 1 }, ctr: { value: V() } },
      vertexShader: "varying vec3 vN; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",
      fragmentShader: [
        "uniform float t; uniform float side; uniform float open; varying vec3 vN; varying vec3 vW;",
        NOISE,
        "vec3 rot(vec3 v, vec3 a, float an){ return v*cos(an) + cross(a,v)*sin(an) + a*dot(a,v)*(1.0-cos(an)); }",
        "uniform vec3 ctr;",
        "vec3 sky(vec3 d, vec3 A){",
        "  vec3 R = normalize(cross(A, vec3(0.0,1.0,0.0))); vec3 Up = normalize(cross(R, A));",
        "  float n = fbm(d*2.2 + vec3(0.0, t*0.03, 0.0));",
        "  float m = fbm(d*4.5 - vec3(t*0.02));",
        "  vec3 deepA = vec3(0.025,0.01,0.02), midA = vec3(0.55,0.24,0.10), hiA = vec3(0.45,0.20,0.62);",
        "  vec3 deepB = vec3(0.005,0.012,0.05), midB = vec3(0.10,0.26,0.70), hiB = vec3(0.40,0.75,0.95);",
        "  vec3 deep = mix(deepA, deepB, side), mid = mix(midA, midB, side), hi = mix(hiA, hiB, side);",
        "  vec3 col = mix(deep, mid, smoothstep(0.5, 0.95, n)*0.8) + hi * smoothstep(0.62, 0.95, m) * 0.3;",
        "  for (int L = 0; L < 2; L++) { float sc = L == 0 ? 60.0 : 130.0; vec3 p = d*sc; vec3 c = floor(p); vec3 f = fract(p)-0.5; float hs = h3(c + float(L)*17.0);",
        "    vec3 o = vec3(h3(c+1.3), h3(c+2.7), h3(c+5.1)) - 0.5;",
        "    col += mix(vec3(1.0,0.85,0.7), vec3(0.8,0.9,1.0), h3(c+9.0)) * step(0.9, hs) * smoothstep(0.16, 0.0, length(f - o*0.55)) * (L == 0 ? 2.6 : 1.4); }",
        "  vec3 sd = normalize(A - R*0.42 + Up*0.3); float sg = max(dot(d, sd), 0.0);",
        "  col += mix(vec3(1.0,0.55,0.2), vec3(1.0,0.97,0.9), side) * (pow(sg, 2200.0)*4.0 + pow(sg, 60.0)*0.5);",
        "  vec3 pd = normalize(A + R*0.2 - Up*0.12); float pc = dot(d, pd);",
        "  if (pc > 0.968) { vec3 o2 = d - pd*pc; float x = dot(o2, R)/0.25, y = dot(o2, Up)/0.25; float zz = sqrt(max(0.0, 1.0 - x*x - y*y));",
        "    float b = sin(y*16.0 + sin(x*3.0 + t*0.2)*1.2 + n*3.0);",
        "    float lit = 0.12 + 0.8*max(dot(vec3(x, y, zz), normalize(vec3(-0.55, 0.45, 0.7))), 0.0);",
        "    vec3 pl = mix(mix(vec3(0.55,0.30,0.15), vec3(0.85,0.62,0.38), 0.5+0.5*b), mix(vec3(0.10,0.28,0.70), vec3(0.75,0.8,0.85), smoothstep(0.45,0.75,n)), side);",
        "    col = mix(col, pl * lit, smoothstep(0.968, 0.9695, pc)); col += mix(vec3(1.0,0.6,0.3), vec3(0.5,0.75,1.0), side) * exp(-pow(pc-0.968,2.0)/0.000004)*0.5; }",
        "  return col; }",
        "void main(){",
        "  vec3 N = normalize(vN); vec3 I = normalize(vW - cameraPosition); float mu = clamp(dot(-I, N), 0.0, 1.0);",
        "  vec3 A = normalize(ctr - cameraPosition);",
        "  vec3 ax = cross(I, N); float al = length(ax); ax = al > 1e-4 ? ax/al : vec3(0,1,0);",
        "  float bend = pow(1.0-mu, 2.2) * 4.2;",
        "  vec3 d = rot(I, ax, bend);",
        "  vec3 col = sky(d, A);",
        "  float ring = exp(-pow(mu-0.13, 2.0)/0.0005) + 0.6*exp(-pow(mu-0.045, 2.0)/0.0002);",
        "  float sw = 0.5+0.5*sin(dot(cross(N, A), vec3(1.0))*14.0 + t*2.0);",
        "  col += mix(vec3(1.0,0.86,0.66), vec3(0.75,0.9,1.0), side) * ring * (1.4 + 0.8*sw);",
        "  col *= 0.15 + 0.85*smoothstep(0.0, 0.04, mu);",
        "  gl_FragColor = vec4(col * open, 1.0); }",
      ].join("\n"),
    });
    var ball = new T.Mesh(new T.SphereGeometry(r, 96, 64), mat); g.add(ball);
    // a soft halo, and a slowly turning swirl of light around the rim
    var halo = C.glowSprite("#ffd0a0", r * 3.2, 0.16); g.add(halo);
    var swirl = new T.Sprite(new T.SpriteMaterial({ map: swirlTex(), color: "#ffffff", transparent: true, opacity: 0.32, blending: T.AdditiveBlending, depthWrite: false }));
    swirl.scale.set(r * 3.1, r * 3.1, 1); g.add(swirl);
    // ripples of bent space when it opens
    var ripples = [];
    for (var i = 0; i < 3; i++) {
      var rp = new T.Mesh(new T.TorusGeometry(1, 0.035, 8, 96), new T.MeshBasicMaterial({ color: ["#ffffff", "#ffd8a0", "#bfe8ff"][i], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
      g.add(rp); ripples.push(rp);
    }
    var rip = -1;
    g.userData = {
      ball: ball, mat: mat, halo: halo, swirl: swirl, r: r,
      setSide: function (s) { mat.uniforms.side.value = s; halo.material.color.set(s ? "#bfe0ff" : "#ffd0a0"); },
      ripple: function () { rip = 0; },
      tick: function (t, dt, camPos) {
        mat.uniforms.t.value = t; g.getWorldPosition(mat.uniforms.ctr.value); swirl.material.rotation = t * 0.12;
        if (rip >= 0) { rip += dt; ripples.forEach(function (rp, k) { var q = Math.max(0, rip - k * 0.25) / 2.2; rp.visible = q > 0 && q < 1; rp.scale.setScalar(r * (1 + q * 5)); rp.material.opacity = (1 - q) * 0.9; }); if (rip > 3) { rip = -1; ripples.forEach(function (rp) { rp.visible = false; }); } }
        if (camPos) ripples.forEach(function (rp) { rp.lookAt(camPos); });
      },
    };
    return g;
  }
  var SW = null;
  function swirlTex() {
    if (SW) return SW;
    var cv = document.createElement("canvas"); cv.width = cv.height = 512; var g = cv.getContext("2d");
    var cx = 256, cy = 256;
    for (var arm = 0; arm < 7; arm++) {
      for (var k = 0; k < 140; k++) {
        var q = k / 140, a = arm / 7 * Math.PI * 2 + q * 3.2, rr = 120 + q * 120;
        var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        var gr = g.createRadialGradient(x, y, 0, x, y, 10 + q * 10);
        var col = ["255,210,150", "190,220,255", "255,170,220", "160,255,230"][arm % 4];
        gr.addColorStop(0, "rgba(" + col + "," + (0.16 * (1 - q)) + ")"); gr.addColorStop(1, "rgba(" + col + ",0)");
        g.fillStyle = gr; g.fillRect(x - 24, y - 24, 48, 48);
      }
    }
    var gr2 = g.createRadialGradient(cx, cy, 100, cx, cy, 256); gr2.addColorStop(0, "rgba(0,0,0,1)"); gr2.addColorStop(0.2, "rgba(0,0,0,0)"); gr2.addColorStop(1, "rgba(0,0,0,0)");
    SW = new T.CanvasTexture(cv); return SW;
  }

  // ---------------------------------------------------------------- the tunnel
  function tunnel(base, length, radius) {
    base = base || V(4000, 0, 0); length = length || 1800; radius = radius || 22;
    var pts = [], N = 26;
    for (var i = 0; i <= N; i++) {
      var q = i / N;
      pts.push(V(base.x + Math.sin(q * 7.1) * 46 + Math.sin(q * 17) * 12, base.y + Math.cos(q * 5.3) * 38 + Math.sin(q * 13) * 10, base.z - q * length));
    }
    var curve = new T.CatmullRomCurve3(pts);
    var g = new T.Group();
    var mat = new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { t: { value: 0 }, crazy: { value: 0 }, glowTo: { value: 0 }, hue: { value: 0 }, flow: { value: 1 } },
      vertexShader: [
        "uniform float t; uniform float crazy; varying vec2 vUv;",
        "void main(){ vUv = uv; vec3 p = position;",
        "  float w = sin(uv.x*90.0 + t*3.0)*1.6 + sin(uv.y*6.2832*3.0 + uv.x*60.0 - t*2.2)*1.4;",
        "  p += normal * w * (0.35 + crazy*1.6);",
        "  gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }",
      ].join("\n"),
      fragmentShader: [
        "uniform float t; uniform float crazy; uniform float glowTo; uniform float hue; uniform float flow; varying vec2 vUv;",
        "float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }",
        "vec3 pal(float x){ return 0.5 + 0.5*cos(6.2832*(x + vec3(0.0, 0.33, 0.67))); }",
        "void main(){",
        "  float u = vUv.x*420.0 + t*flow*14.0; float v = vUv.y;",
        "  float tw = v*6.2832*(1.0 + crazy*1.5) + u*0.035*(1.0+crazy*2.0) + sin(u*0.05 + t)*1.5*crazy;",
        "  float bands = 0.5+0.5*sin(tw*7.0 + u*0.25);",
        "  vec3 col = pal(fract(v*2.0 + u*0.004 + t*0.05 + hue)) * (0.18 + 0.55*pow(bands, 3.0));",
        "  col = mix(col, vec3(1.0,0.62,0.25)*(0.3+0.7*bands), 0.35*(1.0-crazy));",
        "  vec2 cell = floor(vec2(u*0.7, v*90.0)); vec2 f = fract(vec2(u*0.7, v*90.0));",
        "  float st = step(0.93, h2(cell)) * smoothstep(0.5, 0.0, abs(f.y-0.5)) * smoothstep(0.0, 0.3, f.x) * smoothstep(1.0, 0.4, f.x);",
        "  col += vec3(1.0,0.96,0.9) * st * 1.8;",
        "  float ring = pow(0.5+0.5*sin(u*0.18), 40.0);",
        "  col += pal(fract(u*0.01 + hue + 0.5)) * ring * 1.3;",
        "  col = mix(col, vec3(1.0,0.72,0.38)*1.6, smoothstep(0.86, 1.0, vUv.x)*glowTo);",
        "  gl_FragColor = vec4(col, 1.0); }",
      ].join("\n"),
    });
    var tube = new T.Mesh(new T.TubeGeometry(curve, 700, radius, 48, false), mat); tube.frustumCulled = false; g.add(tube);
    // rings of sound to fly through, and music notes drifting past
    var rings = [], notes = [];
    for (var k = 1; k < 30; k++) {
      var q2 = k / 30, p = curve.getPointAt(q2), tg = curve.getTangentAt(q2);
      var rg = new T.Mesh(new T.TorusGeometry(radius * 0.62, 0.22, 8, 64), new T.MeshBasicMaterial({ color: ["#7af0d0", "#ffb060", "#c8a8ff", "#ff9ad0", "#ffe68a"][k % 5], transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false }));
      rg.position.copy(p); rg.lookAt(p.clone().add(tg)); g.add(rg); rings.push(rg);
    }
    for (k = 0; k < 90; k++) {
      var q3 = Math.random(), p3 = curve.getPointAt(q3), a = Math.random() * 6.28, rr = radius * (0.3 + Math.random() * 0.5);
      var n = C.letterSprite(["♪", "♫", "♩"][k % 3], ["#ffe68a", "#9af0ff", "#ffb0d8", "#c8a8ff"][k % 4], 1.4 + Math.random());
      n.position.copy(p3).add(V(Math.cos(a) * rr, Math.sin(a) * rr, 0)); g.add(n); notes.push(n);
    }
    var end = C.glowSprite("#ffb060", radius * 3, 0); end.position.copy(curve.getPointAt(1)); g.add(end);
    g.userData = {
      curve: curve, mat: mat, rings: rings, notes: notes, end: end,
      tick: function (t, dt) {
        mat.uniforms.t.value = t;
        rings.forEach(function (rg, i) { rg.rotation.z = t * (i % 2 ? 1.2 : -1.2); var s = 1 + Math.sin(t * 4 + i) * 0.08; rg.scale.set(s, s, 1); });
        notes.forEach(function (n, i) { n.material.rotation = Math.sin(t * 2 + i) * 0.4; });
      },
    };
    return g;
  }

  // ---------------------------------------------------------------- a Xenonite beacon
  function beacon(color) {
    var g = new T.Group();
    var cm = C.std("#e8c080", { m: 0.3, r: 0.15, e: color || "#ffb060", ei: 0.15, flat: true });
    var cr = new T.Mesh(new T.OctahedronGeometry(1.2, 0), cm); cr.scale.set(0.8, 1.6, 0.8); g.add(cr);
    var band = new T.Mesh(new T.TorusGeometry(1.4, 0.12, 8, 32), C.std("#c8ccd4", { m: 0.9, r: 0.2 })); band.rotation.x = Math.PI / 2; g.add(band);
    var gl = C.glowSprite(color || "#ffb060", 7, 0.15); g.add(gl);
    g.userData = { cr: cr, mat: cm, glow: gl, setOn: function (v) { cm.emissiveIntensity = 0.15 + v * 1.8; gl.material.opacity = 0.12 + v * 0.45; gl.scale.setScalar(6 + v * 3); } };
    return g;
  }

  return { sphere: sphere, tunnel: tunnel, beacon: beacon };
})();
