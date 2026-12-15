import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './water.css';

gsap.registerPlugin(ScrollTrigger);

export const waterMarkup = `
  <svg class="water-filter-defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="bionex-liquid-refraction" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".003 .005" numOctaves="1" seed="7" result="liquid-noise"/>
        <feDisplacementMap class="water-displacement" in="SourceGraphic" in2="liquid-noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>
  <div class="water-environment" aria-hidden="true">
    <div class="water-refraction"></div>
    <canvas class="water-canvas"></canvas>
    <div class="water-haze"></div>
  </div>
  <button class="water-toggle" type="button" aria-label="Pause water animation" aria-pressed="false" hidden>
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 7c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 17c3-4 5 4 8 0s5 4 8 0 4 0 4 0" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>
    <span>Pause water</span>
  </button>
`;

// Continuous curved wave highlights across clear glass. No cellular pattern,
// tint, blur, or duplicated content. The SVG adds slight backdrop refraction.
const vertexSource = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * .5 + .5;
    gl_Position = vec4(a_position, 0., 1.);
  }
`;
const fragmentSource = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_depth;

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y + u_depth * .7) * 3.;
    float swell = sin(p.x * 1.5 + p.y * .75
                  + sin(p.y * 1.1 - u_time * .16) * .9 + u_time * .18);
    float crosswave = sin(p.y * 1.9 - p.x * .55
                      + sin(p.x * .8 + u_time * .12) * .65 - u_time * .14);
    float sheen = pow(.5 + .5 * swell, 24.);
    float reflection = pow(.5 + .5 * crosswave, 32.);
    float highlight = sheen * .16 + reflection * .10;
    float shadow = (.5 + .5 * swell) * .012;
    float alpha = highlight + shadow;
    vec3 color = vec3(highlight / max(alpha, .001));
    gl_FragColor = vec4(color, alpha);
  }
`;

function createLightField(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: true, premultipliedAlpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: 'low-power', preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const shaders = [];
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Water shader unavailable');
    return shader;
  };
  let program;
  let buffer;
  const dispose = () => {
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    shaders.forEach(shader => gl.deleteShader(shader));
  };
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Water program unavailable');
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'u_resolution');
    const time = gl.getUniformLocation(program, 'u_time');
    const depth = gl.getUniformLocation(program, 'u_depth');
    const resize = () => {
      // Bound the pixel count on Retina and mobile screens. This single layer
      // renders at 30 fps; the rest of the page keeps native scrolling.
      const ratio = Math.min(1.25, devicePixelRatio || 1, Math.sqrt(700000 / (innerWidth * innerHeight)));
      canvas.width = Math.round(innerWidth * ratio);
      canvas.height = Math.round(innerHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    };
    return {
      resize,
      draw(seconds, progress) {
        gl.uniform1f(time, seconds);
        gl.uniform1f(depth, progress);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}

export function initWater(app) {
  const canvas = app.querySelector('.water-canvas');
  const toggle = app.querySelector('.water-toggle');
  const displacement = app.querySelector('.water-displacement');
  const hasVideo = Boolean(app.querySelector('video[data-background-video]'));
  const field = createLightField(canvas);
  const media = gsap.matchMedia();
  let userPaused = false;
  let graphicsLost = false;
  let seconds = 0;
  app.classList.add('underwater');
  app.dataset.water = field ? 'ready' : 'fallback';

  media.add({ all: 'all', reduce: '(prefers-reduced-motion: reduce)' }, context => {
    const reduce = context.conditions.reduce;
    const state = { depth: .1 };
    let frame = 0;
    let previous = 0;
    let lastDraw = 0;
    let active = true;
    const draw = () => {
      if (!graphicsLost) field?.draw(seconds, state.depth);
    };
    const updateDepth = () => {
      app.style.setProperty('--water-depth', state.depth.toFixed(4));
      app.dataset.waterDepth = state.depth.toFixed(3);
      // Keep the backdrop map stable while the light flows. Updating SVG noise
      // every frame would repaint the entire viewport, especially on laptops.
      const scale = reduce ? '0' : (1.5 + state.depth).toFixed(1);
      if (displacement.getAttribute('scale') !== scale) displacement.setAttribute('scale', scale);
      if (userPaused) draw();
    };
    const render = timestamp => {
      if (!active) return;
      if (timestamp - lastDraw >= 32) {
        seconds += previous ? Math.min((timestamp - previous) / 1000, .06) : 0;
        draw();
        lastDraw = timestamp;
        previous = timestamp;
      }
      frame = requestAnimationFrame(render);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      const paused = reduce || userPaused || graphicsLost || document.hidden || document.body.classList.contains('menu-open');
      app.dataset.water = !field || graphicsLost ? 'fallback' : reduce ? 'static' : paused ? 'paused' : 'running';
      toggle.hidden = reduce || ((!field || graphicsLost) && !hasVideo);
      toggle.setAttribute('aria-pressed', String(userPaused));
      const subject = hasVideo ? 'background' : 'water';
      toggle.setAttribute('aria-label', `${userPaused ? 'Resume' : 'Pause'} ${subject} animation`);
      toggle.querySelector('span').textContent = `${userPaused ? 'Resume' : 'Pause'} ${subject}`;
      app.dataset.ambientPaused = String(userPaused);
      if (reduce) displacement.setAttribute('scale', '0');
      if (field && !paused) { previous = 0; frame = requestAnimationFrame(render); }
    };
    const resize = () => { if (!graphicsLost) { field?.resize(); draw(); } };
    const onToggle = () => {
      userPaused = !userPaused;
      sync();
      document.dispatchEvent(new Event('bionex:ambient'));
    };
    const onContextLost = event => {
      event.preventDefault();
      graphicsLost = true;
      sync();
    };
    if (!reduce) {
      gsap.to(state, {
        depth: 1, ease: 'none', onUpdate: updateDepth,
        scrollTrigger: {
          id: 'bionex-water-depth', start: 0,
          end: () => ScrollTrigger.maxScroll(window), scrub: .8,
          invalidateOnRefresh: true,
        },
      });
    }
    resize(); updateDepth(); sync();
    toggle.addEventListener('click', onToggle);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('bionex:menu', sync);
    canvas.addEventListener('webglcontextlost', onContextLost);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      toggle.removeEventListener('click', onToggle);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('bionex:menu', sync);
      canvas.removeEventListener('webglcontextlost', onContextLost);
    };
  }, app);
  return () => {
    media.revert();
    field?.dispose();
    app.classList.remove('underwater');
    app.style.removeProperty('--water-depth');
    delete app.dataset.water;
    delete app.dataset.waterDepth;
    delete app.dataset.ambientPaused;
  };
}
