import {
  BufferAttribute, BufferGeometry, Group, OrthographicCamera,
  Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three';

const VERTEX = `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aGroup;
  uniform float uMorph;
  uniform float uTime;
  uniform float uMotion;
  uniform float uPixelRatio;
  uniform float uViewport;
  uniform float uSelection;
  uniform float uHighlight;
  varying float vAlpha;
  void main() {
    float t = smoothstep(0.0, 1.0, uMorph);
    vec3 p = mix(position, aTarget, t);
    float scatter = sin(t * 3.14159265);
    vec3 noise = vec3(sin(aSeed * 71.3), cos(aSeed * 43.7), sin(aSeed * 91.1));
    p += noise * scatter * 0.45;
    p += vec3(sin(aSeed * 30.0 + uTime * .32), cos(aSeed * 51.0 + uTime * .25), 0.0) * .014 * uMotion;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((1.05 + aSeed * 1.05) * uPixelRatio * uViewport, 1.0, 4.5);
    float depth = smoothstep(-1.2, 1.5, p.z);
    float selected = 1.0 - step(.1, abs(aGroup - uSelection));
    float visibility = mix(1.0, mix(.24, 1.0, selected), uHighlight);
    vAlpha = (.24 + depth * .68) * visibility;
  }
`;
const FRAGMENT = `
  uniform float uInvert;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - .5);
    if (d > .5) discard;
    float edge = 1.0 - smoothstep(.32, .5, d);
    vec3 ink = mix(vec3(.09, .035, .98), vec3(1.0), uInvert);
    gl_FragColor = vec4(ink, edge * vAlpha * uOpacity);
  }
`;

const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
const sides = [1, -1, 1, -1, 1, -1, 0];

/** Native scroll drives one GPU point cloud, morphing through six original formations. */
export function createWorld(canvas) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    document.body.classList.add('scene-fallback');
    return { setState() {}, setMotion() {}, setSelection() {}, destroy() {} };
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0xffffff, 0);
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 3, -3, .1, 100);
  camera.position.z = 10;
  const group = new Group();
  scene.add(group);
  const mobile = innerWidth <= 700;
  const count = mobile ? 19000 : 34000;
  let seed = 8491;
  const random = () => { seed = Math.imul(seed, 1664525) + 1013904223 | 0; return (seed >>> 0) / 4294967296; };
  const arrays = Array.from({ length: 6 }, () => new Float32Array(count * 3));
  const seeds = new Float32Array(count);
  const groups = new Float32Array(count);

  const put = (array, i, x, y, z) => { const j = i * 3; array[j] = x; array[j + 1] = y; array[j + 2] = z; };
  function sphere() {
    const z = random() * 2 - 1;
    const a = random() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    return [Math.cos(a) * r, Math.sin(a) * r, z];
  }

  for (let i = 0; i < count; i++) {
    const cluster = i % 6;
    const a = cluster / 6 * Math.PI * 2;
    const [x, y, z] = sphere();
    seeds[i] = random();
    groups[i] = cluster;

    // A schematic human is immediately available while the local scan loads.
    if (i < count * .72) put(arrays[0], i, x * .87, y * 1.35 + .65, z * .85);
    else put(arrays[0], i, x * 1.9, y * .55 - 1.42, z * .65);

    // Six independent communities, still spread apart.
    const radius = .48 + .07 * Math.sin(cluster * 2);
    put(arrays[1], i, Math.cos(a) * 1.45 + x * radius, Math.sin(a) * 1.65 + y * radius, z * radius + Math.sin(a) * .25);

    // Connections become a single living torus, with six places on the surface.
    const u = a + random() * (Math.PI / 3);
    const v = random() * Math.PI * 2;
    const tube = .46;
    const major = 1.35;
    put(arrays[2], i, (major + tube * Math.cos(v)) * Math.cos(u), (major + tube * Math.cos(v)) * Math.sin(u), tube * Math.sin(v));

    // A double helix: two continuous strands and a quieter ladder of signals.
    const height = random() * 4.4 - 2.2;
    const angle = height * 2.8 + (i % 2 ? Math.PI : 0);
    const thickness = .11;
    if (i % 5) put(arrays[3], i, Math.cos(angle) * .92 + x * thickness, height + y * thickness, Math.sin(angle) * .92 + z * thickness);
    else {
      const level = Math.round(height * 5) / 5;
      const cross = random() * 2 - 1;
      put(arrays[3], i, Math.cos(level * 2.8) * cross * .92, level + y * .035, Math.sin(level * 2.8) * cross * .92);
    }

    // A blooming surface represents the possibilities of preventive care.
    const phi = Math.acos(z);
    const theta = Math.atan2(y, x);
    const bloom = 1.62 + Math.sin(phi * 7 + theta * 3) * .2 + Math.cos(theta * 5) * .1;
    put(arrays[4], i, x * bloom, y * bloom, z * bloom);

    // The interactive ecosystem: a central person with six surrounding nodes.
    if (i % 5 === 0) put(arrays[5], i, x * .7, y * .7, z * .7);
    else put(arrays[5], i, Math.cos(a) * 1.5 + x * .42, Math.sin(a) * 1.65 + y * .42, z * .42);
  }

  const attributes = arrays.map(array => new BufferAttribute(array, 3));
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', attributes[0]);
  geometry.setAttribute('aTarget', attributes[0]);
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1));
  geometry.setAttribute('aGroup', new BufferAttribute(groups, 1));
  const material = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uMorph: { value: 0 }, uTime: { value: 0 }, uMotion: { value: 1 },
      uPixelRatio: { value: renderer.getPixelRatio() }, uViewport: { value: 1 },
      uInvert: { value: 0 }, uOpacity: { value: 1 },
      uSelection: { value: 0 }, uHighlight: { value: 0 },
    },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  group.add(points);

  let state = { from: 0, to: 1, fraction: 0, active: 0, invert: false, selection: 0 };
  let destroyed = false;
  let motion = true;
  let frame = 0;
  let lastRender = 0;
  let lastTime = 0;
  let elapsed = 0;
  let pair = '';
  let contextLost = false;
  let width = innerWidth;
  let height = innerHeight;
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };

  function render() {
    if (destroyed || contextLost) return;
    let from = Math.min(state.from, 5);
    let to = Math.min(state.to, 5);
    let morph = smooth((state.fraction - .14) / .72);
    if (!motion) { from = Math.min(state.active, 5); to = from; morph = 0; }
    const nextPair = `${from}:${to}`;
    if (nextPair !== pair) {
      pair = nextPair;
      geometry.setAttribute('position', attributes[from]);
      geometry.setAttribute('aTarget', attributes[to]);
    }
    material.uniforms.uMorph.value = morph;
    material.uniforms.uInvert.value = state.invert ? 1 : 0;
    material.uniforms.uMotion.value = motion ? 1 : 0;
    material.uniforms.uTime.value = elapsed;
    material.uniforms.uSelection.value = state.selection;
    material.uniforms.uHighlight.value = state.active === 5 ? 1 : 0;
    material.uniforms.uOpacity.value = state.active === 6 ? 0 : 1;
    const small = width <= 700;
    const pose = sides[from] * (1 - morph) + sides[to] * morph;
    const aspect = width / height;
    group.position.x = small ? 0 : pose * aspect * 1.45;
    group.position.y = small ? (state.active === 0 ? .05 : -.1) : -.15;
    if (small && state.from === 5) group.position.y = .75 + state.fraction * 8;
    const size = small ? (state.active === 0 ? Math.min(.58, aspect * 1.17) : Math.min(.49, aspect * 1.05)) : 1;
    group.scale.setScalar(size);
    const turn = motion ? Math.sin(elapsed * .12) * .08 + eased.x * .11 : 0;
    group.rotation.y = (state.active === 0 ? -.16 : .08) + turn;
    group.rotation.x = motion ? eased.y * .035 : 0;
    renderer.render(scene, camera);
    canvas.dataset.frame = String(Math.floor(elapsed * 100));
  }

  function loop(time) {
    frame = 0;
    if (destroyed || !motion || document.hidden || contextLost || state.active === 6) return;
    const delta = lastTime ? Math.min((time - lastTime) / 1000, .05) : 0;
    lastTime = time;
    elapsed += delta;
    if (time - lastRender > 32) {
      eased.x += (pointer.x - eased.x) * .06;
      eased.y += (pointer.y - eased.y) * .06;
      render(); lastRender = time;
    }
    frame = requestAnimationFrame(loop);
  }

  function schedule() {
    if (!frame && motion && !document.hidden && !destroyed && !contextLost && state.active < 6) {
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    }
  }
  function resize() {
    width = innerWidth; height = innerHeight;
    const aspect = width / height;
    camera.left = -aspect * 3; camera.right = aspect * 3;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    material.uniforms.uViewport.value = Math.min(height / 850, 1.3);
    render();
  }
  function onPointer(event) {
    if (!motion || event.pointerType === 'touch' || document.body.classList.contains('index-open')) return;
    pointer.x = event.clientX / width * 2 - 1;
    pointer.y = event.clientY / height * 2 - 1;
  }
  function onVisibility() {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else schedule();
  }
  function onLost(event) {
    event.preventDefault(); contextLost = true;
    cancelAnimationFrame(frame); frame = 0;
    document.body.classList.remove('scene-ready');
    document.body.classList.add('scene-fallback');
  }
  function onRestored() {
    contextLost = false;
    document.body.classList.add('scene-ready');
    document.body.classList.remove('scene-fallback');
    render(); schedule();
  }
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  resize();
  document.body.classList.add('scene-ready');
  canvas.dataset.model = 'schematic';
  schedule();

  const modelRequest = new AbortController();
  fetch('/models/human-points.bin', { signal: modelRequest.signal })
    .then(response => {
      if (!response.ok) throw new Error('Portrait unavailable.');
      return response.arrayBuffer();
    })
    .then(buffer => {
      if (destroyed) return;
      const data = new DataView(buffer);
      if (buffer.byteLength < 8 || data.getUint32(0, true) !== 0x42584e50) throw new Error('Invalid portrait.');
      const available = data.getUint32(4, true);
      if (available < count || buffer.byteLength !== 8 + available * 6) throw new Error('Incomplete portrait.');
      for (let i = 0; i < count * 3; i++) arrays[0][i] = data.getInt16(8 + i * 2, true) / 10000;
      attributes[0].needsUpdate = true;
      canvas.dataset.model = 'ready';
      render();
    })
    .catch(() => { if (!destroyed) canvas.dataset.model = 'schematic'; });

  return {
    setState(next) {
      state = next;
      if (!motion || state.active === 6) render();
      if (state.active === 6) { cancelAnimationFrame(frame); frame = 0; }
      else schedule();
    },
    setMotion(enabled) {
      motion = enabled;
      cancelAnimationFrame(frame); frame = 0;
      render(); schedule();
    },
    setSelection(index) { state.selection = index; render(); },
    destroy() {
      destroyed = true;
      modelRequest.abort();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      geometry.dispose(); material.dispose(); renderer.dispose();
    },
  };
}
