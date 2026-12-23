import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { diagonalArrow } from './data.js';
import './story.css';

gsap.registerPlugin(ScrollTrigger);

const drop = '<svg viewBox="0 0 24 24"><path d="M12 2.5c3.9 4.6 6.6 8 6.6 11.6a6.6 6.6 0 0 1-13.2 0C5.4 10.5 8.1 7.1 12 2.5z"/></svg>';
const tick = '<svg viewBox="0 0 24 24" class="tick"><path d="m5 12.5 4.5 4.5L19 7.5" pathLength="100"/></svg>';

// Sample values only. The wording and colors follow the live Hemolens app.
const files = [
  ['PDF', 'City Lab PDF', 'Blood report, January'],
  ['IMG', 'Phone photo', 'Blood report, March'],
  ['XR', 'Chest X-ray', 'Image, April'],
  ['PDF', 'Email attachment', 'Blood report, December'],
];
const markers = [
  ['Vitamin D', '18.5', 'ng/mL', true, 14],
  ['Calcium', '9.4', 'mg/dL', false, 50],
  ['Hemoglobin', '13.8', 'g/dL', false, 52],
  ['Vitamin B12', '210', 'pg/mL', true, 17],
];
const trend = [[8, 116, 'Jan', 'start'], [120, 92, 'Mar', 'middle'], [232, 70, 'Dec', 'end']];
const trendLine = `M${trend.map(([x, y]) => `${x} ${y}`).join('L')}`;
const questions = ['Why is my vitamin D low?', 'What does my X-ray show?', 'When should I test again?'];
const SLICES = 9;

// Drawn stand-ins for scans, so no real person's images are used.
const ribs = Array.from({ length: 8 }, (_, i) => {
  const y = 62 + i * 21;
  const w = 58 + Math.sin(((i + 1.4) / 9) * Math.PI) * 38;
  return `<path d="M117 ${y}C${117 - w * 0.5} ${y - 17} ${120 - w} ${y - 5} ${120 - w} ${y + 25}M123 ${y}C${123 + w * 0.5} ${y - 17} ${120 + w} ${y - 5} ${120 + w} ${y + 25}"/>`;
}).join('');
const xrayArt = (id) => `<svg viewBox="0 0 240 270" class="xray">
  <defs>
    <radialGradient id="${id}-body" cy=".45" r=".7"><stop stop-color="#59626f"/><stop offset=".7" stop-color="#2c323b"/><stop offset="1" stop-color="#0c0e12"/></radialGradient>
    <radialGradient id="${id}-heat"><stop stop-color="#ffc05a"/><stop offset=".45" stop-color="#ff4d5e" stop-opacity=".8"/><stop offset="1" stop-color="#ff4d5e" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M96 0V26C80 42 30 40 12 70L6 270H234L228 70C210 40 160 42 144 26V0Z" fill="url(#${id}-body)"/>
  <path d="M104 58C74 50 46 92 40 150C36 192 42 214 52 216C74 206 96 202 106 212C112 170 112 92 104 58ZM136 58C166 50 194 92 200 150C204 192 198 214 188 216C170 208 152 206 146 200C150 180 130 168 134 130Z" class="lungs"/>
  <path d="M112 128C134 124 166 158 168 196C160 216 118 218 108 206Z" class="heart"/>
  <g class="ribs">${ribs}<path d="M112 48C84 30 50 38 22 58M128 48C156 30 190 38 218 58"/></g>
  <path d="M120 6V264" class="spine"/>
  <circle cx="166" cy="158" r="44" fill="url(#${id}-heat)" class="heat"/>
</svg>`;
// One horizontal slice through the chest. The lungs are widest in the middle slices.
const sliceArt = (n) => {
  const lung = 0.45 + 0.55 * Math.sin(((n + 1) / (SLICES + 1)) * Math.PI);
  return `<ellipse cx="120" cy="80" rx="108" ry="68" class="body"/><ellipse cx="120" cy="80" rx="96" ry="57" class="tissue"/>
    <ellipse cx="74" cy="76" rx="${36 * lung}" ry="${43 * lung}" class="air"/><ellipse cx="166" cy="76" rx="${34 * lung}" ry="${42 * lung}" class="air"/>
    <ellipse cx="${126 + n}" cy="66" rx="${13 + 9 * lung}" ry="${12 + 7 * lung}" class="organ"/><circle cx="120" cy="116" r="10" class="bone"/><path d="M120 124V136M108 122L98 130M132 122L142 130" class="bone-line"/>`;
};
const score = (name, value) => `<div class="score"><p><span>${name}</span><b>${value}%</b></p><div><i style="width:${value}%"></i></div></div>`;

const markerCard = ([name, value, unit, low, at]) => `<div class="app-card marker${low ? ' is-low' : ''}">
  <p><span>${name}</span><em>${low ? 'Low' : 'In range'}</em></p>
  <strong>${value}<small>${unit}</small></strong>
  <div class="scale"><i></i><u style="left:${at}%"></u></div>
</div>`;

const phoneMarkup = `<div class="phone">
  <div class="phone-screen">
    <div class="app-bar"><span>${drop}</span><b>Hemolens</b></div>
    <div class="app-page" data-page="upload">
      <h4>Your reports</h4>
      ${files.map(([type, name, month]) => `<div class="app-card file"><span>${type}</span><p><b>${name}</b>${month}</p>${tick}</div>`).join('')}
      <div class="reading"><p><span>Reading reports</span><b>0%</b></p><div><i></i></div></div>
    </div>
    <div class="app-page" data-page="results">
      <h4>My results</h4>
      ${markers.map(markerCard).join('')}
    </div>
    <div class="app-page" data-page="trend">
      <h4>Vitamin D</h4>
      <div class="app-card chart">
        <p><span>December</span><em>Low</em></p>
        <strong>18.5<small>ng/mL</small></strong>
        <svg viewBox="0 0 240 150">
          <rect x="0" y="6" width="240" height="42"/><text x="8" y="22">Reference range</text>
          <path d="${trendLine}" pathLength="100"/>
          ${trend.map(([x, y, month, anchor]) => `<circle cx="${x}" cy="${y}" r="4.5"/><text x="${x}" y="144" text-anchor="${anchor}">${month}</text>`).join('')}
        </svg>
      </div>
      <div class="app-card explain"><b>What this means</b><p>Rising since January, but still below the range printed on your report.</p></div>
    </div>
    <div class="app-page" data-page="xray">
      <h4>X-ray analysis</h4><em class="app-tag">Research model</em>
      <div class="film">${xrayArt('film')}<i class="scan-line"></i></div>
      <div class="app-card scores">${score('Normal', 77)}${score('Pneumonia', 23)}</div>
      <p class="app-note">Color shows where the model looked.</p>
    </div>
    <div class="app-page" data-page="ct">
      <h4>Chest CT</h4><em class="app-tag">Early prototype</em>
      <div class="film ct-stack">${Array.from({ length: SLICES }, (_, i) => `<svg viewBox="0 0 240 160" style="--i:${i}">${sliceArt(i)}</svg>`).join('')}</div>
      <div class="film ct-slice">${Array.from({ length: SLICES }, (_, i) => `<svg viewBox="0 0 240 160">${sliceArt(i)}</svg>`).join('')}</div>
      <div class="slider"><p><span>Axial slice</span><b>1 / ${SLICES}</b></p><div><i></i></div></div>
    </div>
    <div class="app-page" data-page="overview">
      <h4>Health overview</h4>
      <div class="tile is-dark"><p>Blood report, December</p><strong>2 of 4</strong><p>results are outside the printed range</p>
        <div class="dots"><i class="is-low"></i><i></i><i></i><i class="is-low"></i></div></div>
      <div class="tiles">
        <div class="tile"><p>Vitamin D</p><strong>18.5</strong><svg viewBox="0 40 240 90" class="spark"><path d="${trendLine}" pathLength="100"/></svg></div>
        <div class="tile"><p>Hemoglobin</p><strong>13.8</strong><em>In range</em></div>
        <div class="tile is-scan">${xrayArt('tile')}<p>Chest X-ray<small>Research model</small></p></div>
        <div class="tile is-scan"><svg viewBox="0 -30 240 270">${`<g transform="translate(0 25)">${sliceArt(4)}</g>`}</svg><p>Chest CT<small>Public sample</small></p></div>
      </div>
    </div>
    <div class="app-page" data-page="questions">
      <h4>Doctor questions</h4>
      ${questions.map((question) => `<div class="app-card question">${tick}<p>${question}</p></div>`).join('')}
      <div class="app-button">Ready for my visit</div>
    </div>
  </div>
  <i class="island"></i>
</div>`;

export const storyMarkup = `<section class="story" id="our-approach" aria-labelledby="story-title">
  <div class="story-pin">
    <div class="story-intro">
      <h2 id="story-title">Care is a<br>connected story.</h2>
      <p>See how Hemolens brings the pieces together.</p>
    </div>
    <div class="story-stage" aria-hidden="true">${phoneMarkup}</div>
    <ol class="story-steps">
      <li><h3>Connect</h3><p>Bring your blood reports and X-rays together, whichever clinic they came from.</p></li>
      <li><h3>Read your blood</h3><p>See what each result means, and how it has changed over time.</p></li>
      <li><h3>Look at your <span>X-ray</span></h3><p>Get a score from our research model, and see which areas it looked at.</p></li>
      <li><h3>Explore a CT</h3><p>Move through a public chest CT, slice by slice. It’s an early prototype for learning.</p></li>
      <li><h3>See it all together</h3><p>Your health overview keeps results and scans on one page, with what needs a look first.</p></li>
      <li><h3>Move forward</h3><p>Walk into your next visit with better questions.</p>
        <a class="text-link" href="https://homolens.vercel.app/" target="_blank" rel="noopener">Open Hemolens ${diagonalArrow}</a></li>
    </ol>
    <p class="story-note">Illustration with sample data. Scan tools are for research. Not a medical diagnosis.</p>
  </div>
</section>`;

// The phone stays on screen while scrolling moves the camera and the app inside it.
export function initStory(app) {
  const section = app.querySelector('.story');
  const find = gsap.utils.selector(section);
  const media = gsap.matchMedia();
  const conditions = {
    wide: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
    narrow: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
  };

  media.add(conditions, ({ conditions: { wide } }) => {
    const [intro] = find('.story-intro');
    const [phone] = find('.phone');
    const captions = find('.story-steps li');
    const page = (name) => find(`[data-page="${name}"]`);
    const [percent] = find('.reading b');
    const w = (part) => () => innerWidth * part;
    const h = (part) => () => section.querySelector('.story-pin').clientHeight * part;
    // Camera positions: where the phone sits, how close it is, and how far it is turned.
    const side = wide ? 1 : 0;
    const view = (x, y, scale, rotationY = 0, rotationX = 0) => ({ x: w(x * side), y: h(y), scale, rotationY, rotationX });
    const views = wide
      ? {
          start: view(0, 0.62, 0.86, 0, 28),
          right: view(0.2, 0.035, 0.52, -14),
          left: view(-0.2, 0.035, 0.52, 14),
          closeRight: view(0.22, 0.13, 0.7, -5),
          closeLeft: view(-0.21, 0.12, 0.68, 5),
          marker: view(-0.23, 0.3, 0.84),
        }
      : {
          start: view(0, 0.46, 0.56, 0, 24),
          right: view(0, 0.17, 0.45, -8),
          left: view(0, 0.17, 0.45, 8),
          closeRight: view(0, 0.22, 0.52),
          closeLeft: view(0, 0.22, 0.52),
          marker: view(0, 0.29, 0.6),
        };
    const [sliceLabel] = find('.slider b');
    const stack = find('.ct-stack svg');
    const slices = find('.ct-slice svg');
    const showSlice = (n) => {
      stack.forEach((slice, i) => slice.classList.toggle('is-current', i === n));
      slices.forEach((slice, i) => slice.classList.toggle('is-current', i === n));
      sliceLabel.textContent = `${n + 1} / ${SLICES}`;
    };
    showSlice(0);

    gsap.set(captions, { autoAlpha: 0, y: 50 });
    gsap.set(find('.app-page:not([data-page="upload"])'), { xPercent: 100 });
    // The first report is already there, so the opening screen is not empty.
    const arriving = find('.file').slice(1);
    gsap.set(arriving, { y: '9em', opacity: 0 });
    gsap.set(find('.tick path, .chart path, .spark path'), { strokeDasharray: 100, strokeDashoffset: 100 });
    gsap.set(find('.reading i'), { scaleX: 0 });
    gsap.set(find('.score i'), { scaleX: 0 });
    gsap.set(find('.film .heat'), { opacity: 0, scale: 0.4, transformOrigin: 'center' });
    gsap.set(find('.scan-line'), { yPercent: -100, y: 0, opacity: 0 });
    gsap.set(find('.tile'), { opacity: 0, y: '4em' });
    gsap.set(find('.chart circle'), { scale: 0, transformOrigin: 'center' });
    gsap.set(find('.explain, .question, .app-button'), { opacity: 0, y: '3em' });

    const timeline = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 1 },
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true },
    });
    const enter = (i, at) => timeline.to(captions[i], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, at);
    const leave = (i, at) => timeline.to(captions[i], { autoAlpha: 0, y: -50, duration: 0.35, ease: 'power2.in' }, at);
    const turnPage = (from, to, at) =>
      timeline
        .to(page(from), { xPercent: -30, opacity: 0, duration: 0.5 }, at)
        .to(page(to), { xPercent: 0, duration: 0.5 }, at);

    timeline
      .fromTo(phone, views.start, { ...views.right, duration: 1.3 }, 0)
      .to(intro, { autoAlpha: 0, y: h(-0.12), duration: 0.5, ease: 'power1.in' }, 0.05);

    // Connect: reports arrive one by one and are read.
    enter(0, 1);
    timeline
      .to(arriving, { y: 0, opacity: 1, duration: 0.4, stagger: 0.2, ease: 'power3.out' }, 0.75)
      .to(find('.reading i'), { scaleX: 1, duration: 0.75, ease: 'none' }, 1.5)
      .to(
        { value: 0 },
        {
          value: 100,
          duration: 0.75,
          ease: 'none',
          onUpdate() {
            percent.textContent = `${Math.round(this.targets()[0].value)}%`;
          },
        },
        1.5,
      )
      .to(find('.file .tick path'), { strokeDashoffset: 0, duration: 0.2, stagger: 0.17, ease: 'none' }, 1.55);
    leave(0, 2.4);

    // Each chapter moves the phone across, turns the page and brings in its caption.
    const chapter = (i, from, to, position, at) => {
      timeline.to(phone, { ...position, duration: 0.8 }, at);
      turnPage(from, to, at + 0.15);
      enter(i, at + 0.55);
    };
    const camera = (position, at) => timeline.to(phone, { ...position, duration: 0.7 }, at);

    // Scrolls the app inside the phone, so the lower half of a long page can be seen.
    const scrollPage = (name, distance, at, duration = 0.5) =>
      timeline.to(page(name), { y: `-${distance + (wide ? 0 : 4)}em`, duration }, at);

    // Blood: the camera moves in on one result, then opens its trend.
    chapter(1, 'upload', 'results', views.left, 2.4);
    camera(views.marker, 3.35);
    timeline.to(find('.marker:not(:nth-of-type(1))'), { opacity: 0.35, duration: 0.5 }, 3.45);
    turnPage('results', 'trend', 4.2);
    camera(views.closeLeft, 4.2);
    timeline
      .to(find('.chart path'), { strokeDashoffset: 0, duration: 0.6, ease: 'none' }, 4.6)
      .to(find('.chart circle'), { scale: 1, duration: 0.15, stagger: 0.25, ease: 'back.out(2)' }, 4.6)
      .to(find('.explain'), { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 5.1);
    leave(1, 5.6);

    // X-ray: a line passes over the image, then the model's focus and scores appear.
    chapter(2, 'trend', 'xray', views.right, 5.65);
    camera(views.closeRight, 6.4);
    timeline
      .set(find('.scan-line'), { opacity: 1 }, 6.4)
      .to(find('.scan-line'), { y: () => find('.film')[0].clientHeight, duration: 0.75, ease: 'none' }, 6.4)
      .set(find('.scan-line'), { opacity: 0 }, 7.15)
      .to(find('.film .heat'), { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, 6.95)
      .to(find('.score i'), { scaleX: 1, duration: 0.45, stagger: 0.1, ease: 'power2.out' }, 7.45);
    scrollPage('xray', 11, 7.2, 0.4);
    leave(2, 8.2);

    // CT: scrolling moves through the slices.
    chapter(3, 'xray', 'ct', views.left, 8.25);
    camera(views.closeLeft, 8.95);
    timeline
      .to(
        { slice: 0 },
        {
          slice: SLICES - 1,
          duration: 1.35,
          ease: 'none',
          onUpdate() {
            showSlice(Math.round(this.targets()[0].slice));
          },
        },
        9,
      )
      .to(find('.slider i'), { left: '100%', duration: 1.35, ease: 'none' }, 9);
    scrollPage('ct', 14, 9.15);
    leave(3, 10.5);

    // Overview: everything lands on one dashboard.
    chapter(4, 'ct', 'overview', views.right, 10.55);
    timeline
      .to(find('.tile'), { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power3.out' }, 10.95)
      .to(find('.spark path'), { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 11.2);
    camera(views.closeRight, 11.3);
    scrollPage('overview', 9, 11.75);
    leave(4, 12.45);

    // Move forward: results become questions to take to the visit.
    chapter(5, 'overview', 'questions', views.left, 12.5);
    timeline
      .to(find('.question'), { opacity: 1, y: 0, duration: 0.35, stagger: 0.18, ease: 'power2.out' }, 13)
      .to(find('.question .tick path'), { strokeDashoffset: 0, duration: 0.2, stagger: 0.18, ease: 'none' }, 13.25)
      .to(find('.app-button'), { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 13.75)
      .to({}, { duration: 0.45 }, 14.05);
  });

  return () => media.revert();
}
