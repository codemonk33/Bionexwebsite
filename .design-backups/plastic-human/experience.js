import './experience.css';
import { audiences, arrow, diagonalArrow } from './data.js';

const chapters = [
  { id: 'human', name: 'The connected human', figure: 'HUMAN PORTRAIT / A SHARED STARTING POINT', tags: ['PERSON', 'CARE TEAM', 'HEALTH DATA'], side: 'right', theme: 'light' },
  { id: 'possibility', name: 'The bigger picture', figure: 'SIX COMMUNITIES / ONE SHARED PURPOSE', tags: ['PEOPLE', 'PROVIDERS', 'POSSIBILITY'], side: 'left', theme: 'blue' },
  { id: 'connection', name: 'One ecosystem', figure: 'CONNECTED CARE / A LIVING NETWORK', tags: ['CONTEXT', 'CONNECTION', 'CONTINUITY'], side: 'right', theme: 'light' },
  { id: 'intelligence', name: 'Intelligence with purpose', figure: 'INTELLIGENCE / PATTERNS INTO UNDERSTANDING', tags: ['SIGNALS', 'UNDERSTANDING', 'INSIGHT'], side: 'left', theme: 'blue' },
  { id: 'prevention', name: 'Looking ahead', figure: 'PREVENTIVE HEALTH / A NEW PERSPECTIVE', tags: ['PERSONAL', 'PREDICTIVE', 'PREVENTIVE'], side: 'right', theme: 'light' },
  { id: 'ecosystem', name: 'Find your connection', figure: 'THE ECOSYSTEM / SIX ESSENTIAL CONNECTIONS', tags: ['PATIENTS', 'PROVIDERS', 'PARTNERS'], side: 'left', theme: 'blue' },
  { id: 'contact', name: 'Build with us', figure: 'BETTER HEALTH BEGINS WITH A CONVERSATION', tags: [], side: 'right', theme: 'light' },
];

const cross = '<span class="frame-cross" aria-hidden="true">+</span>';
const figureLabel = index => `<div class="figure-label mono">${cross}<span>▪ FIG. 0${index} · ${chapters[index].figure}</span></div>`;

document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="visual-stage" aria-hidden="true"><div class="stage-fallback"></div><canvas id="health-scene"></canvas><div class="visual-vignette"></div></div>
  <header class="site-header">
    <div class="header-left"><a class="wordmark" href="#human" aria-label="BIONEX home">BIONEX<span>®</span></a><span class="header-slash" aria-hidden="true">/</span><button class="motion-control" aria-label="Pause animation" aria-pressed="false">Motion on</button></div>
    <a class="header-purpose" href="#connection">Intelligence for a connected world of care</a>
    <button class="index-toggle" aria-label="Open chapter overview" aria-controls="chapter-index" aria-expanded="false">Overview <span aria-hidden="true">↗</span></button>
  </header>
  <nav class="chapter-index" id="chapter-index" aria-label="Chapter overview" hidden>
    <div class="index-heading"><span class="mono">BIONEX / AN EXPLORATION OF CONNECTED HEALTH</span><p>The whole<br>picture.</p></div>
    <div class="index-links">${chapters.map((chapter, index) => `<a href="#${chapter.id}"><span class="mono">(0${index})</span><span>${chapter.name}</span>${diagonalArrow}</a>`).join('')}<p class="mono">SCROLL AT YOUR OWN PACE. EXPLORE EVERY CONNECTION.</p></div>
  </nav>
  <main id="main">
    <section class="chapter hero" id="human" data-chapter="0" aria-labelledby="hero-title">
      <a class="experience-pill mono" href="#possibility">AN EXPLORATION OF CONNECTED HEALTH ↓</a>
      ${figureLabel(0)}
      <div class="chapter-copy"><span class="kicker mono">(00) THE CONNECTED HUMAN</span><p>Healthcare is more than a collection of parts. It’s a whole human story. We’re building the intelligence that brings it together.</p><a class="small-link" href="#possibility">Follow the connection ${arrow}</a></div>
      <h1 id="hero-title" class="hero-title"><span class="sr-only">BIONEX — </span>Human.<br>Connected.</h1>
      <div class="scene-annotations" aria-hidden="true"><span class="annotation annotation-a mono">( PERSON )</span><span class="annotation annotation-b mono">( HEALTH DATA )</span><span class="annotation annotation-c mono">( CARE TEAM )</span></div>
      <div class="chapter-foot mono"><span>AI-DRIVEN. HUMAN-CENTERED.</span><a href="#possibility">SCROLL TO CONNECT ↓</a></div>
    </section>
    <section class="chapter copy-right" id="possibility" data-chapter="1" aria-labelledby="possibility-title">
      ${figureLabel(1)}
      <div class="chapter-copy"><span class="kicker mono">(01) THE BIGGER PICTURE</span><h2 id="possibility-title">So many connections.<br>One human at the center.</h2><p>Patients. Providers. Laboratories. Pharmacies. Insurers. Caregivers. Every one holds a part of the picture. Better health asks us to see it together.</p></div>
      <div class="chapter-display"><span class="display-number">06</span><span class="display-caption mono">ESSENTIAL COMMUNITIES.<br>ONE SHARED PURPOSE.</span></div>
      <div class="chapter-foot mono"><span>NOT ISOLATED PARTS. A CONNECTED WHOLE.</span><span>THE BIONEX VISION / 01</span></div>
    </section>
    <section class="chapter" id="connection" data-chapter="2" aria-labelledby="connection-title">
      ${figureLabel(2)}
      <div class="chapter-copy"><span class="kicker mono">(02) ONE ECOSYSTEM</span><h2 id="connection-title">Care moves forward<br>when information can, too.</h2><p>BIONEX is building a unified digital platform to connect the people, information, and decisions across the healthcare journey.</p><a class="small-link" href="#ecosystem">Find your place in the ecosystem ${arrow}</a></div>
      <div class="chapter-display"><span class="display-words">One<br>ecosystem.</span></div>
      <div class="scene-annotations" aria-hidden="true"><span class="annotation annotation-a mono">( SHARED CONTEXT )</span><span class="annotation annotation-b mono">( CONTINUITY )</span><span class="annotation annotation-c mono">( COORDINATION )</span></div>
      <div class="chapter-foot mono"><span>INTELLIGENT HEALTH MANAGEMENT. STREAMLINED CARE.</span><span>THE BIONEX VISION / 02</span></div>
    </section>
    <section class="chapter copy-right" id="intelligence" data-chapter="3" aria-labelledby="intelligence-title">
      ${figureLabel(3)}
      <div class="chapter-copy"><span class="kicker mono">(03) INTELLIGENCE WITH PURPOSE</span><h2 id="intelligence-title">The meaningful signals.<br>The bigger understanding.</h2><p>We’re building toward AI that turns connected health information into personalized insights — helping people and care teams understand what matters.</p><span class="micro-note mono">DESIGNED TO SUPPORT HUMAN DECISIONS.</span></div>
      <div class="chapter-display"><span class="display-words">See<br>more.</span></div>
      <div class="chapter-foot mono"><span>DATA → CONTEXT → UNDERSTANDING</span><span>THE BIONEX VISION / 03</span></div>
    </section>
    <section class="chapter" id="prevention" data-chapter="4" aria-labelledby="prevention-title">
      ${figureLabel(4)}
      <div class="chapter-copy"><span class="kicker mono">(04) LOOKING AHEAD</span><h2 id="prevention-title">A future that anticipates.<br>Care that stays personal.</h2><p>Our ambition is a more preventive healthcare experience. Predictive health insights. More coordinated support. A clearer path toward better patient outcomes.</p><span class="micro-note mono">PERSONALIZED. PREVENTIVE. BUILT AROUND YOU.</span></div>
      <div class="chapter-display"><span class="display-words">A step<br>ahead.</span></div>
      <div class="scene-annotations" aria-hidden="true"><span class="annotation annotation-a mono">( PERSONAL )</span><span class="annotation annotation-b mono">( PREDICTIVE )</span><span class="annotation annotation-c mono">( PREVENTIVE )</span></div>
      <div class="chapter-foot mono"><span>THE NEXT GENERATION OF HEALTHCARE INFRASTRUCTURE.</span><span>THE BIONEX VISION / 04</span></div>
    </section>
    <section class="chapter ecosystem-chapter copy-right" id="ecosystem" data-chapter="5" aria-labelledby="ecosystem-title">
      ${figureLabel(5)}
      <div class="ecosystem-content"><span class="kicker mono">(05) FIND YOUR CONNECTION</span><h2 id="ecosystem-title">You’re part<br>of the picture.</h2><div class="audience-tabs" role="tablist" aria-label="Your role in healthcare">${audiences.map((a,i)=>`<button role="tab" id="tab-${a.id}" aria-selected="${i===0}" aria-controls="audience-panel" tabindex="${i===0?'0':'-1'}" data-audience="${a.id}"><span class="mono">0${i+1}</span>${a.name}</button>`).join('')}</div><div id="audience-panel" role="tabpanel" tabindex="0" aria-labelledby="tab-patients"></div></div>
      <div class="chapter-foot mono"><span>SIX CONNECTIONS. A HEALTHIER WHOLE.</span><span>SELECT YOUR CONNECTION ↑</span></div>
    </section>
    <section class="chapter contact-chapter" id="contact" data-chapter="6" aria-labelledby="contact-title">
      <div class="contact-intro"><span class="kicker mono">(06) BUILD THE FUTURE WITH US</span><h2 id="contact-title">Let’s<br>connect<span class="contact-star" aria-hidden="true">↗</span></h2><p>A care provider. A technology partner. A shared vision.<br>The next connection could change everything.</p><a class="contact-story-link mono" href="#human">REVISIT THE STORY ↑</a></div>
      <form id="contact-form"><span class="form-kicker mono">A NEW CONNECTION STARTS HERE.</span><div class="field-row"><div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required maxlength="120" placeholder="Alex Morgan"></div><div class="field"><label for="email">Work email</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="alex@organization.com"></div></div><div class="field"><label for="interest">I’d like to talk about</label><select id="interest" name="interest" required><option value="">Choose a connection</option><option>Healthcare partnership</option><option>Technology collaboration</option><option>Investment opportunities</option><option>Learning about BIONEX</option><option>Something else</option></select></div><div class="field"><label for="message">Your message</label><textarea id="message" name="message" required maxlength="2000" rows="3" placeholder="What could we build together?"></textarea></div><p class="form-note">Please don’t include personal medical information.</p><button class="form-submit" type="submit"><span>Review introduction</span>${diagonalArrow}</button><p class="form-note preview-note">Preview only: review and download locally. No message is sent.</p><p id="form-status" class="form-status" role="status" aria-live="polite"></p></form>
    </section>
  </main>
  <footer class="site-footer"><a class="footer-wordmark" href="#human">BIONEX<span>®</span></a><div class="footer-bottom"><span class="mono">© ${new Date().getFullYear()} BIONEX</span><span class="mono">A HEALTHIER FUTURE. CONNECTED.</span><button class="privacy-button mono">PRIVACY & CREDITS ↗</button></div></footer>
  <div class="chapter-progress mono"><span id="current-chapter">00</span><div class="progress-track"><span></span></div><span>06</span><span class="progress-title">THE CONNECTED HUMAN</span></div>
  <div class="scene-scale mono" aria-hidden="true"><span>+</span><span>THE HUMAN SCALE</span><i></i></div>
  <dialog id="intro-dialog" aria-labelledby="intro-title"><button class="dialog-close" aria-label="Close introduction preview">×</button><span class="kicker mono">A NEW CONNECTION</span><h2 id="intro-title">Your introduction,<br>ready to go.</h2><p>This preview keeps your information in your browser. Review your introduction and download a copy; no message has been sent.</p><pre id="intro-preview"></pre><button id="download-intro" class="form-submit"><span>Download introduction</span>${arrow}</button></dialog>
  <dialog id="privacy-dialog" aria-labelledby="privacy-title"><button class="dialog-close" aria-label="Close privacy and credits">×</button><span class="kicker mono">BIONEX / A LITTLE CLARITY</span><h2 id="privacy-title">Privacy & credits.</h2><p>This website presents the BIONEX vision. It does not provide medical advice or patient services.</p><p>The contact preview runs on your device. Information is not sent to a server or stored by BIONEX. This website adds no analytics or tracking cookies. Fonts and the 3D model are served with the website.</p><p>Visual direction inspired by <a href="https://plastichuman.org/" target="_blank" rel="noopener">Plastic Human</a>. This BIONEX design and particle animation are a separate implementation.</p><p>3D model: “Infinite, 3D Head Scan” by Lee Perry-Smith, via Three.js. Licensed under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. Adapted here into a particle portrait with custom animation. <a href="/models/ATTRIBUTION.txt" target="_blank" rel="noopener">Source & credits ↗</a></p><p>Inter Tight and JetBrains Mono are distributed under the SIL Open Font License.</p></dialog>
`;

const sections = [...document.querySelectorAll('section[data-chapter]')];
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionControl = document.querySelector('.motion-control');
const indexToggle = document.querySelector('.index-toggle');
const indexNav = document.querySelector('#chapter-index');
let paused = false;
let currentIndex = 0;
let audienceIndex = 0;
let scene;
let disposed = false;
let scrollFrame = 0;
let positions = [];

function setIndex(open) {
  indexNav.hidden = !open;
  indexToggle.setAttribute('aria-expanded', String(open));
  indexToggle.setAttribute('aria-label', open ? 'Close chapter overview' : 'Open chapter overview');
  indexToggle.querySelector('span').textContent = open ? '×' : '↗';
  document.body.classList.toggle('index-open', open);
  syncMotion();
  if (open) indexNav.querySelector('a').focus();
}
indexToggle.addEventListener('click', () => setIndex(indexNav.hidden));
indexNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setIndex(false)));
document.querySelectorAll('.site-header a').forEach(a => a.addEventListener('click', () => setIndex(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !indexNav.hidden) { setIndex(false); indexToggle.focus(); }
  if (event.key !== 'Tab' || indexNav.hidden) return;
  const links = [indexToggle, ...indexNav.querySelectorAll('a')];
  const i = links.indexOf(document.activeElement);
  if (!event.shiftKey && i === links.length - 1) { event.preventDefault(); links[0].focus(); }
  if (event.shiftKey && i === 0) { event.preventDefault(); links.at(-1).focus(); }
});

function syncMotion() {
  const off = paused || reducedMotion.matches;
  document.body.classList.toggle('motion-off', off);
  motionControl.disabled = reducedMotion.matches;
  motionControl.textContent = off ? 'Motion off' : 'Motion on';
  motionControl.setAttribute('aria-label', reducedMotion.matches ? 'Reduced motion enabled' : off ? 'Play animation' : 'Pause animation');
  motionControl.setAttribute('aria-pressed', String(off));
  scene?.setMotion(!off && indexNav.hidden);
}
motionControl.addEventListener('click', () => { paused = !paused; syncMotion(); });
reducedMotion.addEventListener('change', syncMotion);
syncMotion();

function selectAudience(id, focus = false) {
  const index = audiences.findIndex(a => a.id === id);
  if (index < 0) return;
  audienceIndex = index;
  const a = audiences[index];
  document.querySelectorAll('[data-audience]').forEach(tab => {
    const selected = tab.dataset.audience === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) tab.focus();
  });
  const panel = document.querySelector('#audience-panel');
  panel.setAttribute('aria-labelledby', `tab-${id}`);
  panel.innerHTML = `<span class="panel-kicker mono">BIONEX FOR ${a.name.toUpperCase()}</span><h3>${a.title}</h3><p>${a.text}</p><ul>${a.features.map(feature=>`<li><span aria-hidden="true">↗</span>${feature}</li>`).join('')}</ul><a class="small-link" href="#contact">Build it with us ${arrow}</a>`;
  scene?.setSelection(index);
}
selectAudience('patients');
document.querySelectorAll('[data-audience]').forEach(tab => tab.addEventListener('click', () => selectAudience(tab.dataset.audience)));
document.querySelector('.audience-tabs').addEventListener('keydown', event => {
  let next;
  if (event.key === 'ArrowRight') next = (audienceIndex + 1) % audiences.length;
  if (event.key === 'ArrowLeft') next = (audienceIndex + audiences.length - 1) % audiences.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = audiences.length - 1;
  if (next !== undefined) { event.preventDefault(); selectAudience(audiences[next].id, true); }
});

function measure() {
  if (disposed) return;
  positions = sections.map(section => section.offsetTop);
  updateScroll();
}
function updateScroll() {
  scrollFrame = 0;
  const y = scrollY;
  let from = 0;
  for (let i = 0; i < positions.length; i++) if (y >= positions[i]) from = i;
  const to = Math.min(from + 1, chapters.length - 1);
  const distance = (positions[to] - positions[from]) || innerHeight;
  const fraction = Math.max(0, Math.min(1, (y - positions[from]) / distance));
  const active = to !== from && y + innerHeight * 0.5 >= positions[to] ? to : from;
  currentIndex = active;
  const chapter = chapters[active];
  document.body.dataset.theme = chapter.theme;
  document.body.dataset.chapter = String(active);
  document.body.classList.toggle('at-contact', active === 6);
  document.querySelector('#current-chapter').textContent = `0${active}`;
  document.querySelector('.progress-title').textContent = chapter.name.toUpperCase();
  const total = positions.at(-1) || 1;
  document.querySelector('.progress-track > span').style.transform = `scaleX(${Math.min(y / total, 1)})`;
  indexNav.querySelectorAll('a').forEach((a, i) => { if (i === active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  scene?.setState({ from, to, fraction, active, side: chapter.side, invert: chapter.theme === 'blue', selection: audienceIndex });
}
function onScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); }
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', measure);
document.fonts.ready.then(measure);
const layoutObserver = new ResizeObserver(measure);
layoutObserver.observe(document.querySelector('main'));
measure();

// Keep the content usable if WebGL is unsupported or the model cannot load.
import('./world.js').then(({ createWorld }) => {
  if (disposed) return;
  scene = createWorld(document.querySelector('#health-scene'));
  syncMotion();
  updateScroll();
}).catch(() => document.body.classList.add('scene-fallback'));

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
document.querySelector('.privacy-button').addEventListener('click', () => document.querySelector('#privacy-dialog').showModal());
let introduction = '';
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();
  const message = String(data.get('message')).trim();
  if (!name || !message) { document.querySelector('#form-status').textContent = 'Please add your name and a short message.'; return; }
  introduction = `BIONEX — A new connection\n\nName: ${name}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\n${message}`;
  document.querySelector('#intro-preview').textContent = introduction;
  document.querySelector('#intro-dialog').showModal();
});
document.querySelector('#download-intro').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([introduction], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'bionex-introduction.txt'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector('#form-status').textContent = 'Introduction downloaded. No information was sent to a server.';
});

if (import.meta.hot) import.meta.hot.dispose(() => {
  disposed = true;
  scene?.destroy();
  cancelAnimationFrame(scrollFrame);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', measure);
  reducedMotion.removeEventListener('change', syncMotion);
  layoutObserver.disconnect();
});
