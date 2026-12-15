import './style.css';
import { megaNavigationMarkup, initMegaNavigation } from './mega-navigation.js';
import { arrow, diagonalArrow, brandMark, icon, audiences } from './data.js';
import { initMotion } from './motion.js';
import { initBackgroundVideo } from './background-video.js';
import { initFilm } from './film.js';
import { initStory } from './story.js';

const searchIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>';
const play =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.3Q7 3.9 8.4 4.7l11 6.4q1.5.9 0 1.8l-11 6.4Q7 20.1 7 18.7Z"/></svg>';
const pause =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.7" aria-hidden="true"><path d="M8 5v14m8-14v14"/></svg>';
const pulse =
  '<svg class="pulse" viewBox="0 0 43 20" aria-hidden="true"><path d="M1 11h9l4-5 5 12L24 2l4 12 3-5 2 2h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const brand = `<a class="brand" href="#main" aria-label="BIONEX home">${brandMark}BIONEX</a>`;
const topics = [
  {
    label: 'AI-powered healthcare',
    lines: ['The future of', 'healthcare,', 'connected.'],
    copy: 'We’re building an intelligent ecosystem that brings patients, providers, and health information together.',
    link: 'Explore our vision',
    href: '#vision',
  },
  {
    label: 'Bionex intelligence',
    lines: ['Health data,', 'made more', 'personal.'],
    copy: 'We’re exploring how AI can help care teams see patterns across visits, test results, and treatments.',
    link: 'Our intelligence',
    href: '#intelligence',
  },
  {
    label: 'The ecosystem',
    lines: ['Six parts of', 'care, working', 'as one.'],
    copy: 'From a first appointment to a prescription refill, see how each person can help the next step go smoothly.',
    link: 'Meet the ecosystem',
    href: '#ecosystem',
  },
];
const features = [
  [
    'See the whole picture',
    'A lab result means more when you can see what came before it. We’re bringing test results, medications, and visit notes together around the patient.',
  ],
  [
    'Find meaningful changes',
    'We’re exploring how AI could flag a change across visits and point the care team back to the records behind it. Clinicians decide what matters.',
  ],
  [
    'Plan the next step',
    'A referral can get lost between offices. Our goal is to make outstanding follow-ups visible to the patient and the people coordinating their care.',
  ],
];
const articles = [
  {
    tag: 'Our vision',
    image: 'gallery-people',
    title: 'Who carries the story between appointments?',
    body: [
      'When two clinics use different systems, the patient often becomes the link between them. They repeat a history, track down a report, or remember which medication changed.',
      'Our starting point is a record people can understand and choose to share. A specialist could see why a referral was made. A patient could see what was agreed and who to call next.',
    ],
    href: '#vision',
    link: 'Our vision',
  },
  {
    tag: 'Our approach',
    image: 'gallery-diagnostics',
    title: 'What makes an AI insight useful to a clinician?',
    body: [
      'Imagine a result that looks ordinary on its own but has changed steadily over several visits. Finding that pattern is only part of the work.',
      'We want a clinician to be able to trace a flag back to the original reports, check the dates, and bring the patient’s experience into the conversation. That puts the clinical decision where it belongs.',
    ],
    href: '#intelligence',
    link: 'Our intelligence',
  },
  {
    tag: 'Our ecosystem',
    image: 'gallery-wellbeing',
    title: 'Care continues long after the visit ends.',
    body: [
      'A prescription can involve a provider, an insurer, a pharmacy, and a family member who helps with pickup. A delay in one place can leave everyone else guessing.',
      'We’re designing for those handoffs. With the patient’s permission, the right update at the right time could help a caregiver know when a prescription is ready and help the provider understand a delay.',
    ],
    href: '#ecosystem',
    link: 'The ecosystem',
  },
];
const pauseButton = `<button type="button" class="round ambient" aria-label="Pause animations" title="Pause animations">${pause}</button>`;
const filmButton = `<button type="button" class="watch" data-film><span class="round">${play}</span>Watch film</button>`;
const video = (name) =>
  `<video aria-hidden="true" data-background-video data-src="/video/${name}.mp4" data-mobile-src="/video/${name}-mobile.mp4" poster="/video/${name}-poster.jpg" muted loop playsinline preload="none" tabindex="-1" disablepictureinpicture></video>`;
const chapter = (text) => `<div class="chapter">${pulse}${text}</div>`;
const titleLines = (topic) =>
  topic.lines
    .map((line, i) => `<span class="line"><span${i === 2 ? ' class="accent"' : ''}>${line}</span></span>`)
    .join(' ');
const app = document.querySelector('#app');
app.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <div class="header-row wrap">
      ${brand}
      ${megaNavigationMarkup()}
      <div class="header-actions">
        <button class="search-toggle icon-button" aria-label="Search BIONEX">${searchIcon}</button>
        <a class="button header-cta" href="#contact">Contact us ${diagonalArrow}</a>
        <button class="menu-toggle icon-button" aria-label="Open menu" aria-controls="main-menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="mega-backdrop" aria-hidden="true" hidden></div>
  <nav id="main-menu" class="main-menu" aria-label="Main navigation" hidden>
    <div class="menu-inner wrap">
      ${[
        ['Our vision', 'vision'],
        ['The ecosystem', 'ecosystem'],
        ['Our intelligence', 'intelligence'],
        ['Perspectives', 'perspectives'],
        ['Let’s connect', 'contact'],
      ]
        .map(([name, id]) => `<a href="#${id}">${name}${diagonalArrow}</a>`)
        .join('')}
    </div>
  </nav>
  <main id="main">
    <section class="hero" aria-label="BIONEX highlights" aria-roledescription="carousel">
      <div class="sky" aria-hidden="true">
        <div class="portrait"><canvas id="particles"></canvas></div>
        <canvas id="currents"></canvas>
      </div>
      <div class="hero-inner wrap">
        <div class="hero-content">
          <div class="chapter">${pulse}<span>${topics[0].label}</span></div>
          <div aria-live="polite" aria-atomic="true">
            <h1 id="hero-title">${titleLines(topics[0])}</h1>
            <p class="hero-description">${topics[0].copy}</p>
          </div>
          <div class="hero-actions">
            <a class="button primary" href="#vision"><span>${topics[0].link}</span>${arrow}</a>
            ${filmButton}
          </div>
        </div>
        <div class="hero-foot">
          <a class="scroll-cue" href="#vision"><span>${arrow}</span>Scroll to explore</a>
          <div class="transport">
            <div class="page-count"><span id="number">01</span><span class="meter"><i></i></span>03</div>
            <button class="round prev" aria-label="Previous slide">${arrow}</button>
            <button class="round next" aria-label="Next slide">${arrow}</button>
            ${pauseButton}
          </div>
        </div>
      </div>
    </section>
    <section class="story" id="our-approach" aria-labelledby="story-title">
      <div class="story-pin">
        <div class="story-top"><span>// THE BIONEX APPROACH</span><span class="story-count" aria-hidden="true">01 / 03</span></div>
        <div class="story-layout">
          <div class="story-copy">
            <h2 id="story-title">Care is a<br>connected story.</h2>
            <p>Follow how we bring the pieces together.</p>
            <ol class="story-steps">
              <li class="is-active"><span>01</span><div><strong>Connect</strong><p>Bring people and health information together.</p></div></li>
              <li><span>02</span><div><strong>Understand</strong><p>Find meaning in the information around each person.</p></div></li>
              <li><span>03</span><div><strong>Move forward</strong><p>Help everyone see the next step in care.</p></div></li>
            </ol>
          </div>
          <div class="story-art" aria-hidden="true"><canvas class="story-canvas"></canvas><span class="story-caption">// CARE, CONNECTED</span></div>
        </div>
        <div class="story-progress" aria-hidden="true"><i></i><i></i><i></i></div>
      </div>
    </section>
    <section id="vision" class="vision">
      <div class="editorial wrap">
        ${chapter('Our vision')}
        <div>
          <h2 data-reveal>A visit. A test. A prescription. <br><em>One person</em> connects them all.</h2>
          <p data-reveal>People often have to piece together their own care, one report or referral at a time. We’re building BIONEX so a patient and their care team can follow the same story.</p>
        </div>
      </div>
      <div id="connected-care" class="vision-stage">
        <img class="vision-side left" src="/images/gallery-people.jpg" alt="" loading="lazy">
        <div class="vision-film">
          ${video('connected-care')}
          <div class="film-bar">${filmButton}${pauseButton}</div>
        </div>
        <img class="vision-side right" src="/images/gallery-diagnostics.jpg" alt="" loading="lazy">
      </div>
    </section>
    <section class="ecosystem wrap pad" id="ecosystem" aria-labelledby="ecosystem-title">
      ${chapter('The ecosystem')}
      <div class="section-heading">
        <h2 id="ecosystem-title" data-reveal>Everyone involved<br>in <em>your care.</em></h2>
        <label class="ecosystem-search">${searchIcon}<input id="ecosystem-search" type="search" placeholder="Find your connection" aria-label="Search the ecosystem" autocomplete="off"><span aria-live="polite">06</span></label>
      </div>
      <div class="audiences">
        ${audiences
          .map(
            (a) => `<button class="audience" data-audience="${a.id}">
          ${icon(a.id)}<span>${a.name}</span>${diagonalArrow}
        </button>`,
          )
          .join('')}
      </div>
      <p class="no-results" hidden>No connections found. Try “patients” or “labs”.</p>
    </section>
    <section id="intelligence" class="intelligence">
      <div class="wrap pad split">
        <div class="research">
          ${video('healthcare-research')}
          ${pauseButton}
        </div>
        <div class="intelligence-features">
          ${chapter('Bionex intelligence')}
          <h2 data-reveal>From information<br>to <em>understanding.</em></h2>
          ${features.map(([name, copy], i) => `<details name="insights" ${i === 0 ? 'open' : ''}><summary><small>0${i + 1}</small>${name}<i></i></summary><p>${copy}</p></details>`).join('')}
          <a class="text-link" href="#contact">Partner with us ${arrow}</a>
        </div>
      </div>
    </section>
    <section id="perspectives" class="wrap pad">
      ${chapter('Perspectives')}
      <h2 data-reveal>Ideas for <em>better care.</em></h2>
      <div class="articles">
        ${articles
          .map(
            (article, i) => `<article data-reveal>
          <button class="article" data-article="${i}">
            <span class="photo"><img alt="" src="/images/${article.image}.jpg" width="600" height="480" loading="lazy"></span>
            <span class="tag">${article.tag}</span>
            <span class="article-title">${article.title}${diagonalArrow}</span>
          </button>
        </article>`,
          )
          .join('')}
      </div>
    </section>
    <section id="contact" class="contact">
      <div class="wrap pad split">
        <div>
          ${chapter('Contact us')}
          <h2 data-reveal>Let’s build <br>the future of <br><em>care together.</em></h2>
          <p>Tell us what you’re working on and where you’d like to collaborate.</p>
        </div>
        <form id="contact-form">
          <div class="field-row">
            <div class="field">
              <label for="name">Your name</label>
              <input id="name" name="name" autocomplete="name" required maxlength="120">
            </div>
            <div class="field">
              <label for="email">Work email</label>
              <input id="email" name="email" type="email" autocomplete="email" required maxlength="254">
            </div>
          </div>
          <div class="field">
            <label for="interest">I’m interested in</label>
            <select id="interest" name="interest" required>
              <option value="">Select an area</option>
              <option>Healthcare partnership</option>
              <option>Technology collaboration</option>
              <option>Investment opportunities</option>
              <option>Learning about BIONEX</option>
              <option>Something else</option>
            </select>
          </div>
          <div class="field">
            <label for="message">Your message</label>
            <textarea id="message" name="message" rows="2" required maxlength="2000"></textarea>
          </div>
          <p class="form-note">Please don’t include personal medical information.</p>
          <button class="button primary" type="submit">Review introduction ${arrow}</button>
          <p class="form-note preview-note">Preview and download only. No message is sent.</p>
          <p id="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap">
      <div class="footer-lead" data-reveal>
        <div class="footer-kicker"><span>// BIONEX</span><span>THE FUTURE OF CARE</span></div>
        <h2>Better care starts<br><em>together.</em></h2>
        <a class="footer-contact-link" href="#contact">[ Start a conversation ↗ ]</a>
      </div>
      <div class="footer-columns">
        <div>${brand}<p>A healthier future, connected.</p></div>
        <nav aria-label="Footer navigation">
          <h3>Explore</h3>
          <a href="#vision">Our vision</a><a href="#ecosystem">The ecosystem</a>
          <a href="#intelligence">Our intelligence</a><a href="#perspectives">Perspectives</a><a href="#contact">Contact us</a>
        </nav>
        <nav aria-label="Healthcare communities">
          <h3>Your connection</h3>
          ${audiences.map((a) => `<button data-audience="${a.id}">${a.name}</button>`).join('')}
        </nav>
        <a class="round back-top" href="#hero-title" aria-label="Back to top">${arrow}</a>
      </div>
      <div class="footer-foot"><span>© ${new Date().getFullYear()} BIONEX</span><button class="privacy-button">Privacy & credits</button></div>
    </div>
  </footer>
  <dialog id="film-dialog" aria-label="The BIONEX vision">
    <button class="dialog-close" aria-label="Close film">×</button>
    <div class="film-screen">
      <video muted playsinline preload="none" poster="/video/connected-care-poster.jpg"></video>
      <p aria-live="polite"></p>
    </div>
    <div class="film-controls">
      <button class="round" aria-label="Play film">${play}</button>
      <input type="range" min="0" max="100" value="0" step="0.1" aria-label="Film position">
      <output></output>
    </div>
  </dialog>
  <dialog id="article-dialog" aria-labelledby="article-title">
    <button class="dialog-close" aria-label="Close article">×</button>
    <div id="article-content"></div>
  </dialog>
  <dialog id="audience-dialog" class="audience-dialog" aria-labelledby="audience-detail-title"><button class="dialog-close" aria-label="Close ecosystem details">×</button><div id="audience-detail"></div></dialog>
  <dialog id="search-dialog" aria-labelledby="search-title"><button class="dialog-close" aria-label="Close search">×</button><span class="eyebrow">EXPLORE BIONEX</span><h2 id="search-title">What connects you?</h2><label class="dialog-search">${searchIcon}<input type="search" id="site-search" placeholder="Search the ecosystem, our vision…" aria-label="Search BIONEX" autocomplete="off"></label><div id="search-results" aria-live="polite"></div></dialog>
  <dialog id="privacy-dialog" aria-labelledby="privacy-title"><button class="dialog-close" aria-label="Close privacy information">×</button><span class="eyebrow">YOUR PRIVACY</span><h2 id="privacy-title">A little clarity.</h2><p>This website introduces the BIONEX vision. It does not provide medical advice or patient services.</p><p>The introduction form prepares a text file on your device. It does not send or store your information on a server. BIONEX adds no analytics or tracking cookies to this website.</p><p>All fonts and media are served locally. The animated portrait adapts “Infinite, 3D Head Scan” by Lee Perry-Smith (<a href="/models/ATTRIBUTION.txt" target="_blank" rel="noopener">CC BY 3.0 and source credits</a>). Photography and film credits are available for the <a href="/images/CREDITS.md">images</a> and <a href="/video/CREDITS.md">videos</a>.</p></dialog>
  <dialog id="intro-dialog" aria-labelledby="intro-title"><button class="dialog-close" aria-label="Close introduction preview">×</button><span class="eyebrow">YOUR NEXT CONNECTION</span><h2 id="intro-title">Your introduction,<br>ready to go.</h2><p>Review and download your introduction. This preview doesn’t send messages yet; your information stays in your browser.</p><pre id="intro-preview"></pre><button id="download-intro" class="button">Download introduction ${arrow}</button></dialog>
`;
const menu = document.querySelector('#main-menu');
document.querySelector('.back-top').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('.header .brand').focus({ preventScroll: true });
  history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo({ top: 0 });
});
const menuToggle = document.querySelector('.menu-toggle');
let megaOpen = false;
let megaNavigation;
function syncNavigationState() {
  const open = !menu.hidden || megaOpen;
  document.body.classList.toggle('menu-open', open);
  document.dispatchEvent(new CustomEvent('bionex:menu', { detail: { open } }));
}
function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) megaNavigation?.close();
  if (open) menu.querySelector('a').focus();
  syncNavigationState();
}
menuToggle.addEventListener('click', () => setMenu(menu.hidden));
megaNavigation = initMegaNavigation(document.querySelector('#app'), {
  onOpenChange(open) {
    megaOpen = open;
    syncNavigationState();
  },
  onAudience: showAudience,
});
syncNavigationState();

const desktopNavigation = matchMedia('(min-width: 1101px)');
const closeMenuOnDesktop = () => {
  if (!desktopNavigation.matches) {
    if (document.activeElement.closest('.desktop-nav')) menuToggle.focus({ preventScroll: true });
    return;
  }
  if (menu.hidden) return;
  const restoreFocus = menu.contains(document.activeElement) || document.activeElement === menuToggle;
  setMenu(false);
  if (restoreFocus) document.querySelector('.header .brand').focus({ preventScroll: true });
};
desktopNavigation.addEventListener('change', closeMenuOnDesktop);

document
  .querySelectorAll('.header a, #main-menu a')
  .forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
  if (event.key !== 'Tab' || menu.hidden) return;
  const links = [menuToggle, ...menu.querySelectorAll('a')];
  const index = links.indexOf(document.activeElement);
  if (!event.shiftKey && index === links.length - 1) {
    event.preventDefault();
    links[0].focus();
  }
  if (event.shiftKey && index === 0) {
    event.preventDefault();
    links.at(-1).focus();
  }
});

function showAudience(id) {
  const audience = audiences.find((a) => a.id === id);
  if (!audience) return;
  document.querySelector('#audience-detail').innerHTML =
    `<div class="detail-icon">${icon(audience.id)}</div><span class="eyebrow">BIONEX FOR ${audience.name.toUpperCase()}</span><h2 id="audience-detail-title">${audience.title}</h2><p>${audience.text}</p><ul>${audience.features.map((feature) => `<li>${arrow}${feature}</li>`).join('')}</ul><a class="button" href="#contact" id="detail-contact">Let’s build it together ${arrow}</a>`;
  document.querySelector('#audience-dialog').showModal();
  document
    .querySelector('#detail-contact')
    .addEventListener('click', () => document.querySelector('#audience-dialog').close());
}
document
  .querySelectorAll('[data-audience]')
  .forEach((button) => button.addEventListener('click', () => showAudience(button.dataset.audience)));

const normalize = (value) => value.toLowerCase().trim();
function filterCards(query) {
  const q = normalize(query);
  let visible = 0;
  audiences.forEach((audience) => {
    const match = normalize(
      `${audience.name} ${audience.title} ${audience.text} ${audience.id} ${audience.id === 'laboratories' ? 'labs' : ''}`,
    ).includes(q);
    document.querySelector(`.audience[data-audience="${audience.id}"]`).hidden = !match;
    if (match) visible++;
  });
  document.querySelector('.no-results').hidden = visible > 0;
  document.querySelector('.ecosystem-search > span').textContent = String(visible).padStart(2, '0');
  document.dispatchEvent(new Event('bionex:layout'));
}
document
  .querySelector('#ecosystem-search')
  .addEventListener('input', (event) => filterCards(event.target.value));
const searchPages = [
  { name: 'Perspectives', text: 'Ideas for better care', href: '#perspectives' },
  { name: 'The ecosystem', text: 'Six healthcare communities', href: '#ecosystem' },
  { name: 'Our vision', text: 'Connected healthcare and the BIONEX mission', href: '#vision' },
  {
    name: 'Our intelligence',
    text: 'AI, personalized insights, and preventive health',
    href: '#intelligence',
  },
  { name: 'Let’s connect', text: 'Partnerships, collaboration, and investment', href: '#contact' },
  ...audiences.map((a) => ({
    name: a.name,
    text: a.title,
    keywords: a.id === 'laboratories' ? 'labs' : a.id,
    href: '#ecosystem',
    id: a.id,
  })),
];
function renderSearch(query = '') {
  const results = searchPages.filter((page) =>
    normalize(`${page.name} ${page.text} ${page.keywords || ''}`).includes(normalize(query)),
  );
  const container = document.querySelector('#search-results');
  container.replaceChildren();
  if (!results.length) {
    const p = document.createElement('p');
    p.textContent = 'No results found. Try “care”, “patients”, or “AI”.';
    container.append(p);
    return;
  }
  results.forEach((result) => {
    const a = document.createElement('a');
    a.href = result.href;
    const span = document.createElement('span');
    const title = document.createElement('strong');
    const description = document.createElement('small');
    title.textContent = result.name;
    description.textContent = result.text;
    span.append(title, description);
    a.append(span);
    a.insertAdjacentHTML('beforeend', arrow);
    a.addEventListener('click', (event) => {
      if (result.id) event.preventDefault();
      document.querySelector('#search-dialog').close();
      if (result.id) showAudience(result.id);
    });
    container.append(a);
  });
}
document.querySelector('.search-toggle').addEventListener('click', () => {
  if (!menu.hidden) setMenu(false);
  document.querySelector('#site-search').value = '';
  renderSearch();
  document.querySelector('#search-dialog').showModal();
  document.querySelector('#site-search').focus();
});
document
  .querySelector('#site-search')
  .addEventListener('input', (event) => renderSearch(event.target.value));
document
  .querySelector('.privacy-button')
  .addEventListener('click', () => document.querySelector('#privacy-dialog').showModal());
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      dialog.close();
  });
});
document.querySelectorAll('.intelligence-features details').forEach((detail) =>
  detail.addEventListener('toggle', () => {
    if (detail.open)
      document.querySelectorAll('.intelligence-features details').forEach((other) => {
        if (other !== detail) other.open = false;
      });
    document.dispatchEvent(new Event('bionex:layout'));
  }),
);

let introduction = '';
document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();
  const message = String(data.get('message')).trim();
  if (!name || !message) {
    document.querySelector('#form-status').textContent = 'Please add your name and a short message.';
    return;
  }
  document.querySelector('#form-status').textContent = '';
  introduction = `BIONEX — A new connection\n\nName: ${name}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\n${message}`;
  document.querySelector('#intro-preview').textContent = introduction;
  document.querySelector('#intro-dialog').showModal();
});
document.querySelector('#download-intro').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([introduction], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bionex-introduction.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector('#form-status').textContent =
    'Introduction downloaded. No information was sent to a server.';
});

const articleDialog = document.querySelector('#article-dialog');
document.querySelectorAll('[data-article]').forEach((button) =>
  button.addEventListener('click', () => {
    const { title, body, href, link, tag, image } = articles[button.dataset.article];
    document.querySelector('#article-content').innerHTML = `
    <img alt="" src="/images/${image}.jpg">
    <span class="eyebrow">${tag}</span>
    <h2 id="article-title">${title}</h2>
    ${body.map((text) => `<p>${text}</p>`).join('')}
    <a class="text-link" href="${href}">${link}${arrow}</a>`;
    articleDialog.querySelector('a').addEventListener('click', () => articleDialog.close());
    articleDialog.showModal();
    articleDialog.scrollTop = 0;
  }),
);

initFilm({ play, pause });
const disposeVideo = initBackgroundVideo(app);
const motion = initMotion(app);
initStory(app);

let paused = false;
const controls = document.querySelectorAll('.ambient');
controls.forEach((control) =>
  control.addEventListener('click', () => {
    paused = !paused;
    app.dataset.ambientPaused = String(paused);
    controls.forEach((button) => {
      button.innerHTML = paused ? play : pause;
      button.title = paused ? 'Resume animations' : 'Pause animations';
      button.setAttribute('aria-label', button.title);
    });
    document.dispatchEvent(new Event('bionex:ambient'));
  }),
);

let current = 0;
const hero = app.querySelector('.hero');
function changeSlide(direction) {
  current = (current + direction + topics.length) % topics.length;
  const topic = topics[current];
  hero.querySelector('.chapter span').textContent = topic.label;
  hero.querySelector('h1').innerHTML = titleLines(topic);
  hero.querySelector('.hero-description').textContent = topic.copy;
  hero.querySelector('.primary span').textContent = topic.link;
  hero.querySelector('.primary').href = topic.href;
  hero.querySelector('#number').textContent = '0' + (current + 1);
  hero.querySelector('.meter i').style.transform = `translateX(${current * 100}%)`;
  motion.slide(current);
}
hero.querySelector('.prev').addEventListener('click', () => changeSlide(-1));
hero.querySelector('.next').addEventListener('click', () => changeSlide(1));
let touch;
hero.addEventListener(
  'touchstart',
  (event) => {
    touch = event.touches[0];
  },
  { passive: true },
);
hero.addEventListener('touchend', (event) => {
  if (!touch || event.touches.length) return;
  const dx = event.changedTouches[0].clientX - touch.clientX;
  const dy = event.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 2)) changeSlide(dx < 0 ? 1 : -1);
  touch = null;
});

if (import.meta.hot)
  import.meta.hot.dispose(() => {
    setMenu(false);
    megaNavigation.dispose();
    desktopNavigation.removeEventListener('change', closeMenuOnDesktop);
    disposeVideo();
    motion.dispose();
  });
