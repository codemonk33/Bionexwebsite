import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createScene } from './scene.js';

gsap.registerPlugin(ScrollTrigger);

function animatePortrait(app, hero, signal) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = hero.querySelector('.portrait');
  let canvas = portrait.querySelector('canvas');
  let sky = hero.querySelector('#currents');
  let worker,
    render,
    pending,
    busy = false;
  let last = 0,
    handle = 0,
    visible = false;
  const state = { t: 0, index: 0, pan: 0, rise: 0, scroll: 0 };
  const pointer = { x: 0, y: 0 };

  function draw() {
    if (!render) return;
    // Never queue a backlog of old frames on slower devices.
    if (busy) {
      pending = true;
      return;
    }
    pending = false;
    render(state);
  }
  function loop(now) {
    handle = requestAnimationFrame(loop);
    if (now - last < 32) return;
    state.t += last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    state.pan += (pointer.x - state.pan) * 0.084;
    state.rise += (pointer.y - state.rise) * 0.084;
    state.scroll += (Math.min(1, Math.max(0, scrollY / state.h)) - state.scroll) * 0.15;
    draw();
  }
  function sync() {
    cancelAnimationFrame(handle);
    last = 0;
    state.paused = reduced.matches || app.dataset.ambientPaused === 'true';
    if (state.paused) {
      state.scroll = 0;
      draw();
    } else if (
      visible &&
      !document.hidden &&
      !document.body.classList.contains('menu-open') &&
      !app.querySelector('dialog[open]') &&
      render
    )
      handle = requestAnimationFrame(loop);
  }
  function resize() {
    state.w = hero.clientWidth;
    state.h = hero.clientHeight;
    state.ratio = Math.min(1.5, devicePixelRatio || 1);
    state.size = Math.max(420, Math.min(1250, Math.round(portrait.clientHeight * state.ratio)));
    draw();
  }
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(hero);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(hero);
  const modals = new MutationObserver(sync);
  app
    .querySelectorAll('dialog')
    .forEach((dialog) => modals.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true, signal },
  );
  hero.addEventListener(
    'pointerleave',
    () => {
      pointer.x = pointer.y = 0;
    },
    { signal },
  );
  for (const event of ['bionex:ambient', 'bionex:menu', 'visibilitychange'])
    document.addEventListener(event, sync, { signal });
  reduced.addEventListener('change', sync, { signal });
  resize();
  sync();
  // Sample the transparent BIONEX mark into a point cloud for the opening slide.
  const logoPoints = new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const surface = document.createElement('canvas');
      surface.width = surface.height = 256;
      const context = surface.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0, 256, 256);
      const pixels = context.getImageData(0, 0, 256, 256).data;
      const candidates = [];
      for (let i = 0; i < 256 * 256; i++) {
        if (pixels[i * 4 + 3] > 80) candidates.push(i);
      }
      if (!candidates.length) return resolve(null);
      const points = new Float32Array(96000 * 3);
      let seed = 14315;
      const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
      for (let i = 0; i < 96000; i++) {
        const pixel = candidates[Math.floor(random() * candidates.length)];
        points[i * 3] = ((pixel % 256 + random()) / 256 - .5) * 3.8;
        points[i * 3 + 1] = (.5 - (Math.floor(pixel / 256) + random()) / 256) * 3.8;
        points[i * 3 + 2] = pixels[pixel * 4 + 1] / 255;
      }
      resolve(points.buffer);
    };
    image.onerror = () => resolve(null);
    image.src = '/images/bionex-logo-transparent.png';
  });
  logoPoints
    .then((buffer) => {
      if (signal.aborted) return;
      canvas.width = state.size;
      const fallback = () => {
        worker?.terminate();
        worker = null;
        const clone = (element) => {
          const copy = element.cloneNode(false);
          element.replaceWith(copy);
          return copy;
        };
        canvas = clone(canvas);
        sky = clone(sky);
        busy = false;
        render = createScene(canvas, sky, buffer);
        draw();
        sync();
      };
      if (!canvas.transferControlToOffscreen || typeof Worker === 'undefined') return fallback();
      try {
        worker = new Worker(new URL('./scene-worker.js', import.meta.url), { type: 'module' });
        worker.onerror = fallback;
        worker.onmessage = () => {
          busy = false;
          if (pending) draw();
        };
        const surface = canvas.transferControlToOffscreen(),
          backdrop = sky.transferControlToOffscreen();
        worker.postMessage({ canvas: surface, sky: backdrop, buffer }, [surface, backdrop]);
        render = (snapshot) => {
          busy = true;
          worker.postMessage(snapshot);
        };
        draw();
        sync();
      } catch {
        fallback();
      }
    });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(handle);
    sizeObserver.disconnect();
    observer.disconnect();
    modals.disconnect();
    worker?.terminate();
  });
  return (index) => {
    state.index = index;
    draw();
  };
}

export function initMotion(app) {
  const controller = new AbortController();
  const { signal } = controller;
  const hero = app.querySelector('.hero');
  const changeArt = animatePortrait(app, hero, signal);
  const media = gsap.matchMedia();
  const header = app.querySelector('.header');
  function updateHeader() {
    header.classList.toggle('scrolled', scrollY > 30);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true, signal });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let intro, refresh;
  function revealHero(first = false) {
    intro?.progress(1);
    if (reduced.matches || app.dataset.ambientPaused === 'true') return;
    const ease = 'power3.out';
    intro = gsap.timeline({ defaults: { ease, clearProps: 'opacity,transform' } });
    intro
      .from(hero.querySelector('.chapter'), { opacity: 0, y: 8, duration: 0.44 })
      .from(hero.querySelectorAll('.line>span'), { yPercent: 104, duration: 0.82, stagger: 0.078 }, 0.035)
      .from(hero.querySelector('.hero-description'), { opacity: 0, y: 16, duration: 0.6 }, 0.21);
    if (first) intro.from(hero.querySelector('.hero-actions'), { opacity: 0, y: 18, duration: 0.65 }, 0.34);
  }
  if (scrollY < innerHeight * 0.4) revealHero(true);

  let pageMotion;
  const seen = new WeakSet();
  function syncMotion() {
    pageMotion?.revert();
    if (app.dataset.ambientPaused === 'true' || reduced.matches) {
      intro?.progress(1);
      return;
    }
    pageMotion = gsap.context(() => {
      app.querySelectorAll('[data-reveal], .audience').forEach((element, index) => {
        if (seen.has(element)) return;
        ScrollTrigger.create({
          trigger: element,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            seen.add(element);
            gsap.from(element, {
              y: 30,
              opacity: 0,
              duration: 0.76,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
              delay: element.matches('.audience,article') ? (index % 3) * 0.045 : 0,
            });
          },
        });
      });
      const inset = matchMedia('(min-width:961px)').matches ? '22%' : '6%';
      gsap.fromTo(
        '.vision-stage',
        { '--inset': inset, '--corner': '20px' },
        {
          '--inset': '0%',
          '--corner': '0px',
          ease: 'none',
          scrollTrigger: { trigger: '.vision-stage', start: 'top 76%', end: 'top 18%', scrub: 0.5 },
        },
      );
      gsap.fromTo(
        '.vision-film video',
        { scale: 1.16, yPercent: -5 },
        {
          yPercent: 5,
          scale: 1.16,
          ease: 'none',
          scrollTrigger: { trigger: '.vision-film', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
      gsap.from('.research', {
        clipPath: 'inset(12% 5% 12% 5% round 80px)',
        duration: 1.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.research', start: 'top 92%', once: true },
      });
    }, app);
  }
  media.add(
    { all: 'all', reduce: '(prefers-reduced-motion: reduce)', wide: '(min-width:961px)' },
    syncMotion,
  );
  document.addEventListener('bionex:ambient', syncMotion, { signal });
  document.addEventListener(
    'bionex:layout',
    () => {
      clearTimeout(refresh);
      refresh = setTimeout(() => ScrollTrigger.refresh(), 120);
    },
    { signal },
  );
  return {
    slide(index) {
      changeArt(index);
      revealHero();
    },
    dispose() {
      controller.abort();
      clearTimeout(refresh);
      intro?.kill();
      pageMotion?.revert();
      media.revert();
    },
  };
}
