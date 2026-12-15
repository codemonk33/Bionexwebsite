import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// A scroll-driven sequence that holds its composition while the artwork changes.
export function initStory(app) {
  const section = app.querySelector('.story');
  const canvas = section.querySelector('.story-canvas');
  const context = canvas.getContext('2d');
  const steps = [...section.querySelectorAll('.story-steps li')];
  const bars = [...section.querySelectorAll('.story-progress i')];
  const counter = section.querySelector('.story-count');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scratch = document.createElement('canvas');
  scratch.width = 600;
  scratch.height = 200;
  const sample = scratch.getContext('2d', { willReadFrequently: true });
  sample.fillStyle = '#000';
  sample.textAlign = 'center';
  sample.textBaseline = 'middle';
  sample.font = '600 105px Arial';
  sample.fillText('CARE', 300, 53, 560);
  sample.font = '600 80px Arial';
  sample.fillText('CONNECTED', 300, 145, 560);
  const pixels = sample.getImageData(0, 0, 600, 200).data;
  const textPoints = [];
  for (let y = 0; y < 200; y += 3) {
    for (let x = 0; x < 600; x += 3) {
      if (pixels[(y * 600 + x) * 4 + 3] > 128) textPoints.push([(x - 300) / 190, (y - 100) / 190]);
    }
  }
  const count = 2300;
  const symbols = ['·', '+', '=', '#', ':', '*', '%'];
  const particles = Array.from({ length: count }, (_, i) => {
    const a = (i * .61803398875) % 1;
    const b = (i * .754877666) % 1;
    const text = textPoints[Math.floor(a * textPoints.length)];
    const y = (b - .5) * 2.6;
    const turn = y * 4.6 + (i % 2) * Math.PI;
    const helix = [Math.sin(turn) * .72 + (a - .5) * .05, y];
    const angle = a * Math.PI * 2;
    const radius = .54 + .65 * Math.sqrt(b);
    const orbit = [Math.cos(angle) * radius * 1.35, Math.sin(angle) * radius * .72];
    return { text, helix, orbit, a, b, symbol: symbols[i % symbols.length] };
  });
  const state = { shape: 0 };
  let current = 0;
  let width = 0;
  let height = 0;
  let timeline;
  let activeStep = -1;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(force = false) {
    if (!force && app.dataset.ambientPaused === 'true') return;
    current = reduced.matches ? 0 : state.shape;
    const phase = current;
    const stage = Math.min(1, Math.floor(phase));
    const f = phase - stage;
    const active = current < .5 ? 0 : current < 1.5 ? 1 : 2;
    if (active !== activeStep) {
      activeStep = active;
      steps.forEach((step, i) => step.classList.toggle('is-active', i === active));
      counter.textContent = `0${active + 1} / 03`;
    }
    const progress = timeline ? timeline.progress() : 0;
    bars.forEach((bar, i) => bar.style.setProperty('--fill', `${Math.max(0, Math.min(1, progress * 3 - i)) * 100}%`));
    context.clearRect(0, 0, width, height);
    context.font = `${width < 500 ? 9 : 11}px JetBrains, monospace`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const scale = Math.min(width * .36, height * .46);
    for (const p of particles) {
      const from = stage === 0 ? p.text : p.helix;
      const to = stage === 0 ? p.helix : p.orbit;
      const ripple = Math.max(0, Math.min(1, (f * 1.7 - p.a * .7)));
      const blend = ripple * ripple * (3 - 2 * ripple);
      const scatter = Math.sin(blend * Math.PI);
      const x = from[0] + (to[0] - from[0]) * blend + (p.a - .5) * scatter * 1.3;
      const y = from[1] + (to[1] - from[1]) * blend + (p.b - .5) * scatter * 1.3;
      context.fillStyle = p.b > .76 ? '#273cff' : '#161719';
      context.globalAlpha = .48 + p.b * .5;
      context.fillText(p.symbol, width * .5 + x * scale, height * .48 + y * scale);
    }
    context.globalAlpha = 1;
  }
  function configureMotion() {
    timeline?.scrollTrigger?.kill();
    timeline?.kill();
    timeline = null;
    state.shape = 0;
    if (!reduced.matches) {
      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: .65,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'power2.inOut' },
        onUpdate: draw,
      });
      // Hold each composition before the next wave of particles disperses.
      timeline.to(state, { shape: 0, duration: .25 })
        .to(state, { shape: 1, duration: 1 })
        .to(state, { shape: 1, duration: .4 })
        .to(state, { shape: 2, duration: 1 })
        .to(state, { shape: 2, duration: .35 });
      timeline.scrollTrigger.refresh();
    }
    draw(true);
  }
  const sizeObserver = new ResizeObserver(() => { resize(); draw(true); });
  sizeObserver.observe(canvas);
  const onAmbient = () => {
    if (app.dataset.ambientPaused !== 'true') draw(true);
  };
  document.addEventListener('bionex:ambient', onAmbient);
  reduced.addEventListener('change', configureMotion);
  resize();
  configureMotion();
  return () => {
    sizeObserver.disconnect();
    document.removeEventListener('bionex:ambient', onAmbient);
    reduced.removeEventListener('change', configureMotion);
    timeline?.scrollTrigger?.kill();
    timeline?.kill();
  };
}
