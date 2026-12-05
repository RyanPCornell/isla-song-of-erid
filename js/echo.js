// ============================================================================
//  ECHO-VISION (new in the Song of Erid)
//  Erid is almost dark: Eridians see with sound. Isla's helmet turns sound into
//  light. Every surface in an Erid world gets a little shader patch: a ring of
//  light sweeps outward from each sound (a ping, a spelled word, a hum), and
//  surfaces glow in their own colour as it passes, with sonar contour lines.
//    ECHO.attach(scene)        patch every standard material in the scene
//    ECHO.pulse(pos, colour, o) start a ring {speed, life, power, width}
//    ECHO.tick(t)              advance (called by the worlds that use it)
// ============================================================================
window.ECHO = (function () {
  var T = THREE, N = 8;
  var U = {
    uEchoP: { value: [] }, uEchoC: { value: [] }, uEchoT: { value: 0 }, uEchoOn: { value: 0 }, uEchoAmb: { value: 0.0 },
  };
  for (var i = 0; i < N; i++) { U.uEchoP.value.push(new T.Vector4(0, -999, 0, -99)); U.uEchoC.value.push(new T.Vector4(0.5, 1, 0.9, 1)); }
  var slot = 0, now = 0;

  var VERT_HEAD = "varying vec3 vEW;\n";
  var VERT_BODY = [
    "#include <begin_vertex>",
    "{ vec4 ewp = vec4(transformed, 1.0);",
    "#ifdef USE_INSTANCING",
    "  ewp = instanceMatrix * ewp;",
    "#endif",
    "  vEW = (modelMatrix * ewp).xyz; }",
  ].join("\n");
  var FRAG_HEAD = "#define ECHO_N " + N + "\nuniform vec4 uEchoP[ECHO_N]; uniform vec4 uEchoC[ECHO_N]; uniform float uEchoT; uniform float uEchoOn; uniform float uEchoAmb; varying vec3 vEW;\n";
  var FRAG_BODY = [
    "#include <emissivemap_fragment>",
    "if (uEchoOn > 0.5) {",
    "  vec3 echo = vec3(0.0);",
    "  float lines = 0.55 + 0.45 * smoothstep(0.82, 1.0, abs(fract(vEW.y * 1.6) - 0.5) * 2.0);",
    "  for (int i = 0; i < ECHO_N; i++) {",
    "    vec4 p = uEchoP[i]; vec4 c = uEchoC[i];",
    "    float age = uEchoT - p.w; float life = c.w;",
    "    if (age < 0.0 || age > life) continue;",
    "    float sp = 16.0 * (1.0 + step(10.0, life) * 0.5);",
    "    float r = age * sp; float d = length(vEW - p.xyz);",
    "    float fade = 1.0 - age / life; fade *= fade;",
    "    float ring = exp(-pow((d - r) / 1.6, 2.0));",
    "    float fill = (1.0 - smoothstep(0.0, r + 0.01, d)) * 0.22;",
    "    echo += c.rgb * (ring * 1.5 * lines + fill) * fade;",
    "  }",
    "  vec3 own = diffuseColor.rgb * 1.6 + 0.12;",
    "  totalEmissiveRadiance += echo * own + diffuseColor.rgb * uEchoAmb;",
    "}",
  ].join("\n");

  function patch(m) {
    if (!m || !m.isMeshStandardMaterial || m.userData.echo) return;
    m.userData.echo = true;
    var prev = m.onBeforeCompile;
    m.onBeforeCompile = function (sh, r) {
      if (prev) prev(sh, r);
      ["uEchoP", "uEchoC", "uEchoT", "uEchoOn", "uEchoAmb"].forEach(function (k) { sh.uniforms[k] = U[k]; });
      sh.vertexShader = VERT_HEAD + sh.vertexShader.replace("#include <begin_vertex>", VERT_BODY);
      sh.fragmentShader = FRAG_HEAD + sh.fragmentShader.replace("#include <emissivemap_fragment>", FRAG_BODY);
    };
    var k = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : function () { return ""; };
    m.customProgramCacheKey = function () { return k() + "|echo"; };
    m.needsUpdate = true;
  }
  function attach(root) {
    root.traverse(function (o) {
      if (!o.material || o.userData.noEcho) return;
      (Array.isArray(o.material) ? o.material : [o.material]).forEach(patch);
    });
  }
  // a new ring of light; c = colour, o = { life (s), power }
  function pulse(pos, color, o) {
    o = o || {};
    var col = new T.Color(color || "#7af0d0"), pw = o.power == null ? 1 : o.power;
    var s = slot; slot = (slot + 1) % N;
    U.uEchoP.value[s].set(pos.x, pos.y, pos.z, now);
    U.uEchoC.value[s].set(col.r * pw, col.g * pw, col.b * pw, o.life || 3.2);
  }
  function tick(t) { now = t; U.uEchoT.value = t; }
  function on(v, amb) { U.uEchoOn.value = v ? 1 : 0; if (amb != null) U.uEchoAmb.value = amb; if (!v) clear(); }
  function clear() { U.uEchoP.value.forEach(function (p) { p.w = -99; }); }
  return { attach: attach, patch: patch, pulse: pulse, tick: tick, on: on, clear: clear, U: U };
})();
