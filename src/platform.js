import { gsap } from 'gsap';
import { arrow, diagonalArrow, audiences } from './data.js';
import { add, box, flat, iso, label, line, ring } from './iso.js';
import './platform.css';

const HEMOLENS = 'https://homolens.vercel.app/';
const products = [
  {
    id: 'hemolens',
    name: 'Hemolens',
    role: 'Explains',
    live: true,
    copy: 'Reads your blood reports and lines up every marker, its range and its trend, so you walk into the appointment with better questions.',
    links: [
      ['Trends', `${HEMOLENS}#trends`],
      ['Patterns', `${HEMOLENS}#patterns`],
      ['Compare', `${HEMOLENS}#compare`],
    ],
    href: HEMOLENS,
    link: 'Open the app',
  },
  {
    id: 'record',
    name: 'Record',
    role: 'Connects',
    copy: 'Brings visits, test results and prescriptions into one record the patient can understand and choose to share.',
    audiences: ['patients', 'laboratories'],
    href: '#vision',
    link: 'See our vision',
  },
  {
    id: 'pathway',
    name: 'Pathway',
    role: 'Moves',
    copy: 'Keeps referrals and refills visible as they pass from one office to the next, so a delay doesn’t go unnoticed.',
    audiences: ['providers', 'insurers', 'pharmacies'],
    href: '#perspectives',
    link: 'Read our perspectives',
  },
  {
    id: 'circle',
    name: 'Circle',
    role: 'Supports',
    copy: 'Gives everyone involved in care the right update at the right time, with the patient’s permission.',
    audiences: ['patients', 'caregivers'],
    href: '#ecosystem',
    link: 'Meet the ecosystem',
  },
];
const newTab = 'target="_blank" rel="noopener"';

const chips = (product) =>
  product.links
    ? product.links.map(([name, href]) => `<a href="${href}" ${newTab}>${name}</a>`).join('')
    : product.audiences
        .map((id) => `<button type="button" data-audience="${id}">${audiences.find((a) => a.id === id).name}</button>`)
        .join('');

export function platformMarkup(chapter) {
  return `<section class="platform" id="platform" aria-labelledby="platform-title">
    <div class="wrap pad">
      ${chapter}
      <div class="platform-heading">
        <h2 id="platform-title" data-reveal>Four products.<br><em>One connected stack.</em></h2>
        <p data-reveal>Hemolens is live today. Record, Pathway and Circle are in development around the same patient story.</p>
      </div>
      <div class="platform-grid">
        ${products
          .map(
            (product) => `<article class="platform-cell" data-product="${product.id}">
          <header><h3>${product.name}</h3><span class="platform-role">${product.role}</span><span class="platform-status${product.live ? ' is-live' : ''}">${product.live ? 'Live now' : 'In development'}</span></header>
          <svg class="platform-scene iso" viewBox="-220 -130 440 260" aria-hidden="true" focusable="false"></svg>
          <div class="platform-detail">
            <p>${product.copy}</p>
            <div class="platform-foot">
              <div class="platform-chips">${chips(product)}</div>
              <a class="platform-link" href="${product.href}" ${product.live ? newTab : ''} aria-label="${product.name}: ${product.link}">${product.live ? diagonalArrow : arrow}</a>
            </div>
          </div>
        </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

const light = (timeline, solid, on, at) =>
  timeline.call(() => solid.group.classList.toggle('is-lit', on), null, at);
const ripple = (timeline, target, scale, at) =>
  timeline.fromTo(
    target,
    { scale: 0.7, opacity: 0.9, transformOrigin: '50% 50%' },
    { scale, opacity: 0, duration: 1.5, ease: 'power2.out', immediateRender: false },
    at,
  );

const scenes = {
  // One marker rises across five reports; the change is flagged and traced to its source.
  hemolens(root) {
    const stage = add(root, 'g', { transform: 'translate(-22 26)' });
    const heights = [22, 28, 38, 52, 72];
    const place = (i) => 88 - i * 44;
    const trace = line(stage, [[42, place(4)], [42, place(0)]], 'trace');
    const columns = [];
    for (let i = 4; i >= 0; i--) columns[i] = box(stage, { x: -8, y: place(i), w: 25, h: 3 });
    const sources = heights.map((_, i) => flat(stage, 42, place(i), 25, 'tile'));
    const trend = line(stage, heights.map((h, i) => [-8, place(i), h + 10]), 'trend');
    const [fx, fy] = iso(-8, place(4), heights[4] + 10);
    const flag = add(stage, 'g');
    add(flag, 'circle', { class: 'dot', cx: fx, cy: fy, r: 4 });
    label(flag, fx + 11, fy + 3, 'Change flagged', 'start');
    const [sx, sy] = iso(42, place(4));
    const source = label(stage, sx + 28, sy + 4, 'Your reports', 'start');
    gsap.set([flag, source], { opacity: 0 });
    gsap.set([trend, trace], { strokeDasharray: 100, strokeDashoffset: 100 });

    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    columns.forEach((column, i) =>
      timeline.to(column.state, { h: heights[i], duration: 0.8, onUpdate: column.draw }, 0.2 + i * 0.2),
    );
    timeline.to(trend, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.inOut' }, 1.2);
    light(timeline, columns[4], true, 2.2);
    timeline
      .to(flag, { opacity: 1, duration: 0.35 }, 2.2)
      .to(trace, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.inOut' }, 2.8)
      .to(source, { opacity: 1, duration: 0.35 }, 2.8);
    [...sources].reverse().forEach((tile, i) =>
      timeline.call(() => tile.classList.add('is-lit'), null, 2.8 + i * 0.26),
    );
    timeline.addLabel('pose', 4.2).to([flag, source, trend, trace], { opacity: 0, duration: 0.4 }, 5.6);
    light(timeline, columns[4], false, 5.6);
    timeline.call(() => sources.forEach((tile) => tile.classList.remove('is-lit')), null, 5.6);
    columns.forEach((column) =>
      timeline.to(column.state, { h: 3, duration: 0.7, ease: 'power3.inOut', onUpdate: column.draw }, 5.7),
    );
    return timeline.to({}, { duration: 0.2 });
  },

  // Three separate layers slide together into one record.
  record(root) {
    const stage = add(root, 'g', { transform: 'translate(-14 34)' });
    const pulse = ring(stage, 60);
    gsap.set(pulse, { opacity: 0 });
    const apart = [
      { x: 52, y: 0, z: 0 },
      { x: 0, y: 52, z: 32 },
      { x: -34, y: -34, z: 64 },
    ];
    const marks = [
      [-18, 0, 18].map((y, n) => [[-26, y], [n === 2 ? 4 : 26, y]]),
      [[[-28, 6], [-12, 6], [-4, -16], [8, 20], [14, 6], [28, 6]]],
      [[[0, -20], [0, 20]], [[-20, 0], [20, 0]]],
    ];
    const layers = ['Visit', 'Test', 'Prescription'].map((name, i) => {
      const solid = box(stage, { ...apart[i], w: 88, h: 13 });
      const mark = add(solid.group, 'g', { class: 'mark' });
      marks[i].forEach((path) => line(mark, path, ''));
      const caption = label(solid.group, 0, 0, name, i === 1 ? 'end' : 'start');
      const draw = () => {
        const { x, y, z, h } = solid.state;
        solid.draw();
        const [px, py] = iso(x, y, z + h);
        mark.setAttribute('transform', `translate(${px} ${py})`);
        caption.setAttribute('x', px + (i === 1 ? -84 : 84));
        caption.setAttribute('y', py + h / 2 + 3);
      };
      draw();
      return { ...solid, draw };
    });
    const timeline = gsap.timeline({ defaults: { duration: 1.1, ease: 'power3.inOut' } });
    layers.forEach((layer, i) =>
      timeline.to(layer.state, { x: 0, y: 0, z: i * 17, onUpdate: layer.draw }, 0.7 + i * 0.22),
    );
    light(timeline, layers[2], true, 2.1);
    ripple(timeline, pulse, 1.45, 2.1).addLabel('pose', 2.5);
    light(timeline, layers[2], false, 4.2);
    layers.forEach((layer, i) =>
      timeline.to(layer.state, { ...apart[i], onUpdate: layer.draw }, 4.2 + (2 - i) * 0.16),
    );
    return timeline.to({}, { duration: 0.4 });
  },

  // One update travels through every handoff.
  pathway(root) {
    const stage = add(root, 'g', { transform: 'translate(0 8)' });
    const stops = [
      ['Provider', -88, 78],
      ['Insurer', 6, 78],
      ['Pharmacy', 6, -26],
      ['Home', 100, -26],
    ];
    line(stage, stops.map(([, x, y]) => [x, y]), 'route');
    const legs = stops.slice(1).map(([, x, y], i) => line(stage, [stops[i].slice(1), [x, y]], 'trend'));
    gsap.set(legs, { strokeDasharray: 100, strokeDashoffset: 100 });
    const nodes = [];
    for (const i of [2, 0, 3, 1]) {
      const [name, x, y] = stops[i];
      nodes[i] = box(stage, { x, y, w: 34, h: 26 });
      const [px, py] = iso(x, y);
      label(stage, px, py + 34, name);
    }
    const start = { x: stops[0][1], y: stops[0][2], z: 30 };
    const packet = box(stage, { ...start, w: 15, h: 13 }, 'packet');
    const pulse = ring(stage, 24);
    const [hx, hy] = iso(stops[3][1], stops[3][2], 26);
    pulse.setAttribute('cx', hx);
    pulse.setAttribute('cy', hy);
    gsap.set(pulse, { opacity: 0 });

    const timeline = gsap.timeline();
    light(timeline, nodes[0], true, 0.3);
    stops.slice(1).forEach(([, x, y], i) => {
      const at = 0.7 + i * 1.35;
      timeline
        .to(packet.state, { x, y, duration: 0.95, ease: 'power2.inOut' }, at)
        .to(packet.state, { keyframes: { z: [30, 62, 30] }, duration: 0.95, ease: 'none', onUpdate: packet.draw }, at)
        .to(legs[i], { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' }, at);
      light(timeline, nodes[i + 1], true, at + 0.9);
    });
    ripple(timeline, pulse, 2, 4.3).addLabel('pose', 4.7);
    timeline.to([packet.group, ...legs], { opacity: 0, duration: 0.4 }, 5.9);
    nodes.forEach((node) => light(timeline, node, false, 6));
    timeline
      .set(packet.state, start, 6.35)
      .call(packet.draw, null, 6.36)
      .set(legs, { strokeDashoffset: 100 }, 6.35)
      .to([packet.group, ...legs], { opacity: 1, duration: 0.4 }, 6.4);
    return timeline;
  },

  // Five groups send updates to the patient at the center.
  circle(root) {
    const stage = add(root, 'g', { transform: 'translate(0 2)' });
    const spots = ['Providers', 'Labs', 'Pharmacies', 'Insurers', 'Caregivers'].map((name, i) => {
      const angle = -Math.PI * 0.55 + (i * Math.PI * 2) / 5;
      return { name, x: Math.cos(angle) * 96, y: Math.sin(angle) * 96, w: 25, h: 19 };
    });
    const hub = { name: 'Patient', x: 0, y: 0, w: 40, h: 30 };
    ring(stage, 96, 'orbit');
    const pulse = ring(stage, 44);
    gsap.set(pulse, { opacity: 0 });
    spots.forEach(({ x, y }) => line(stage, [[x, y], [0, 0]], 'route'));
    const beads = spots.map(() => add(stage, 'circle', { class: 'dot', r: 3.5, opacity: 0 }));
    const nodes = new Map();
    [...spots, hub]
      .sort((a, b) => a.x + a.y - b.x - b.y)
      .forEach((spot) => {
        const { name, x, y, w, h } = spot;
        nodes.set(spot, box(stage, { x, y, w, h }));
        const [px, py] = iso(x, y);
        label(stage, px, py + w / 2 + 13, name);
      });
    const timeline = gsap.timeline();
    spots.forEach((spot, i) => {
      const at = 0.3 + i * 0.5;
      const [cx, cy] = iso(spot.x, spot.y);
      light(timeline, nodes.get(spot), true, at);
      timeline
        .set(beads[i], { opacity: 1 }, at)
        .fromTo(beads[i], { attr: { cx, cy } }, { attr: { cx: 0, cy: 0 }, duration: 1.1, ease: 'power1.in' }, at)
        .set(beads[i], { opacity: 0 }, at + 1.1);
    });
    const center = nodes.get(hub);
    light(timeline, center, true, 3.4);
    timeline.to(center.state, { h: 40, duration: 0.5, ease: 'power3.out', onUpdate: center.draw }, 3.4);
    ripple(timeline, pulse, 2.2, 3.4)
      .addLabel('pose', 4)
      .to(center.state, { h: 30, duration: 0.6, ease: 'power3.inOut', onUpdate: center.draw }, 5.4);
    nodes.forEach((node) => light(timeline, node, false, 5.4));
    return timeline.to({}, { duration: 0.3 });
  },
};

export function initPlatform(app) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const timelines = new Map();
  app.querySelectorAll('.platform-cell').forEach((cell) => {
    const svg = cell.querySelector('.platform-scene');
    flat(svg, 0, 0, 236, 'floor');
    timelines.set(cell, scenes[cell.dataset.product](svg).repeat(-1).pause());
  });

  function sync() {
    const paused = app.dataset.ambientPaused === 'true';
    timelines.forEach((timeline, cell) => {
      // With reduced motion, hold the finished composition. Callbacks run so solids light up.
      if (reduced.matches) timeline.pause(0).seek('pose', false);
      else timeline.paused(paused || !visible.has(cell));
    });
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          visible.add(target);
          target.classList.add('is-in');
        } else visible.delete(target);
      });
      if (!reduced.matches) sync();
    },
    { threshold: 0.2 },
  );
  timelines.forEach((_, cell) => observer.observe(cell));
  document.addEventListener('bionex:ambient', sync);
  reduced.addEventListener('change', sync);
  sync();
  return () => {
    observer.disconnect();
    document.removeEventListener('bionex:ambient', sync);
    reduced.removeEventListener('change', sync);
    timelines.forEach((timeline) => timeline.kill());
  };
}
