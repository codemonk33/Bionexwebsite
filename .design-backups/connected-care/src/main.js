import './style.css';
import './motion.css';
import './visuals.css';
import { helixMarkup, careMapMarkup, insightMarkup, networkMarkup } from './visuals.js';
import { initMotion } from './motion.js';
import { initWater, waterMarkup } from './water.js';
import { initBackgroundVideo } from './background-video.js';
import './brand.css';
import './navigation.css';
import { megaNavigationMarkup, initMegaNavigation } from './mega-navigation.js';
import { arrow, diagonalArrow, brandMark, icon, audiences } from './data.js';

const searchIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="2.5"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="2.5"/></svg>';
const stories = [
  { number: '01', title: 'One connected healthcare ecosystem', text: 'Better care begins with a better connection. We’re bringing patients, providers, laboratories, pharmacies, insurers, and caregivers into one shared ecosystem.', cta: 'Explore the ecosystem', href: '#ecosystem' },
  { number: '02', title: 'Intelligence that sees the bigger picture', text: 'AI can help turn disconnected health information into meaningful understanding. We’re building toward personalized insights that support more informed care.', cta: 'Discover our intelligence', href: '#intelligence' },
  { number: '03', title: 'A more personal, preventive future', text: 'From everyday health management to coordinated care, our ambition is to help people and care teams look ahead — and act with a clearer picture.', cta: 'Be part of our vision', href: '#contact' },
];

try {
  document.documentElement.dataset.announcement = sessionStorage.getItem('bionex:announcement-dismissed') === 'true' ? 'hidden' : 'visible';
} catch {
  document.documentElement.dataset.announcement = 'visible';
}

document.querySelector('#app').innerHTML = `
  ${waterMarkup}
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <div class="announcement" ${document.documentElement.dataset.announcement === 'hidden' ? 'hidden' : ''}>
      <p><span class="announcement-message">The next generation of healthcare starts with connection.</span><span class="announcement-mobile">A healthier future, connected.</span><a href="#vision"><span class="announcement-link-desktop">Explore our vision</span><span class="announcement-link-mobile">Our vision</span>${arrow}</a></p>
      <button class="announcement-close" type="button" aria-label="Dismiss announcement">×</button>
    </div>
    <div class="header-row">
      <a class="brand" href="#" aria-label="BIONEX home">${brandMark}<span>BIONEX</span></a>
      ${megaNavigationMarkup()}
      <div class="header-actions"><button class="search-toggle icon-button" aria-label="Search BIONEX">${searchIcon}</button><a class="button header-cta" href="#contact">Contact us ${arrow}</a><button class="menu-toggle icon-button" aria-label="Open menu" aria-controls="main-menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
    </div>
  </header>
  <div class="mega-backdrop" aria-hidden="true" hidden></div>
  <nav id="main-menu" class="main-menu" aria-label="Main navigation" hidden>
    <div class="menu-inner"><span class="eyebrow">A HEALTHIER FUTURE STARTS WITH CONNECTION.</span>${[['Our vision','vision'],['The ecosystem','ecosystem'],['Our intelligence','intelligence'],['Perspectives','perspectives'],['Let’s connect','contact']].map(([name,id],i)=>`<a href="#${id}"><span>${name}</span><small>0${i+1}</small>${diagonalArrow}</a>`).join('')}<div class="menu-footer">AI-driven. Human-centered.<span>BIONEX © ${new Date().getFullYear()}</span></div></div>
  </nav>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title"><div class="hero-film" aria-hidden="true"><video class="hero-background-video" data-background-video data-src="/video/healthcare-research.mp4" data-mobile-src="/video/healthcare-research-mobile.mp4" poster="/video/healthcare-research-poster.jpg" muted loop playsinline preload="none" tabindex="-1" disablepictureinpicture></video></div><div class="hero-science" aria-hidden="true">${helixMarkup('hero')}</div><div class="hero-content"><h1 id="hero-title"><span class="hero-reveal">We are connecting the future</span> <br><span class="hero-reveal">of</span> <span class="changing-word">healthcare</span><span class="type-cursor" aria-hidden="true"></span></h1><a class="button" href="#connected-care">Explore our vision</a></div><a class="scroll-cue" href="#connected-care" aria-label="Scroll to explore our vision"><span></span>Scroll to explore</a></section>
    <section class="connection-gallery" id="connected-care" aria-label="A vision for connected healthcare"><div class="gallery-wrap"><div class="gallery-topline"><span class="eyebrow">EVERY CONNECTION. A BIGGER PICTURE.</span><span>SCROLL TO EXPLORE ↓</span></div><div class="bento-gallery"><div class="bento-item"><img src="/images/gallery-people.jpg" alt="A smiling patient greeting a healthcare professional" loading="lazy" decoding="async" width="2000" height="1333"><span class="bento-label">THE HUMAN PICTURE</span></div><div class="bento-item bento-science-art" aria-hidden="true">${helixMarkup('bento')}<span class="bento-label">PERSONAL BY NATURE</span></div><div class="bento-item bento-focus"><img src="/images/gallery-consultation.jpg" alt="A healthcare professional discussing care with a patient using a tablet" loading="lazy" decoding="async" width="2000" height="1333"><span class="bento-label">PEOPLE AT THE CENTER</span></div><div class="bento-item"><img src="/images/gallery-diagnostics.jpg" alt="A laboratory professional transferring a sample with a precision pipette" loading="lazy" decoding="async" width="1600" height="2400"><span class="bento-label">CONNECTED DIAGNOSTICS</span></div><div class="bento-item bento-brand-art" aria-hidden="true">${brandMark}<span class="bento-label">ONE SHARED PURPOSE</span></div><div class="bento-item"><img src="/images/gallery-wellbeing.jpg" alt="A smiling older couple spending time together outdoors" loading="lazy" decoding="async" width="1400" height="935"><span class="bento-label">HEALTHIER, EVERY DAY</span></div><div class="bento-item bento-type-art"><p>People.<br>Care.<br>Intelligence.</p></div><div class="bento-item bento-network-art" aria-hidden="true">${networkMarkup()}<span class="bento-label">BETTER, TOGETHER</span></div></div><div class="gallery-focus-copy"><span class="eyebrow">THE FUTURE WE’RE BUILDING</span><p>Better health begins<br>with connection.</p></div></div></section>
    <section class="vision-intro" id="vision"><div class="vision-film" aria-hidden="true"><video class="vision-background-video" data-background-video data-src="/video/connected-care.mp4" data-mobile-src="/video/connected-care-mobile.mp4" poster="/video/connected-care-poster.jpg" muted loop playsinline preload="none" tabindex="-1" disablepictureinpicture></video></div><p>Healthcare has never had<br>more possibilities.<br><span>Or needed more connection.</span></p></section>
    <section class="story" aria-label="The BIONEX vision"><div class="story-art-wrap" aria-hidden="true">${careMapMarkup()}</div><div class="story-chapters"><article class="story-chapter" data-story="0"><h2>When care is fragmented,<br>the whole picture<br>gets lost.</h2><div class="chapter-copy"><p>We’re building the infrastructure for the next generation of healthcare.</p><p>Connected by a single ecosystem.<br>Powered by artificial intelligence.<br>Built around people.</p></div></article>${stories.map((s,i)=>`<article class="story-chapter" data-story="${i+1}"><div class="chapter-title"><span class="number-tag">${s.number}</span><h2>${s.title}</h2></div><div class="chapter-copy"><p>${s.text}</p><a class="button" href="${s.href}">${s.cta} ${arrow}</a></div></article>`).join('')}</div></section>
    <section class="communities"><h2>Built for everyone in care.</h2><p>One ecosystem for the people and organizations that make better health possible.</p><div class="scramble-experience"><p class="scramble-accessible">Connected healthcare, built around people.</p><button class="scramble-trigger" type="button" aria-label="Scramble the word Connected"><span class="scramble-stage" aria-hidden="true"><span class="scramble-word">Connected.</span></span></button></div><div class="community-list">${audiences.map(a=>`<a href="#ecosystem" data-community="${a.id}">${icon(a.id)}<span>${a.name}</span></a>`).join('')}</div></section>
    <section class="ecosystem" id="ecosystem" aria-labelledby="ecosystem-title"><div class="ecosystem-background" aria-hidden="true"><div class="flow flow-one"></div><div class="flow flow-two"></div><div class="flow flow-three"></div></div><div class="section-inner"><span class="eyebrow">A CONNECTED WORLD OF CARE</span><div class="ecosystem-heading"><h2 id="ecosystem-title">Different people.<br>One healthier future.</h2><p>Explore how we’re connecting every part of the healthcare journey — and putting people at the center.</p></div><label class="ecosystem-search">${searchIcon}<input id="ecosystem-search" type="search" placeholder="Explore the ecosystem" aria-label="Search the ecosystem" autocomplete="off"><span>6 CONNECTIONS</span></label><div class="ecosystem-cards">${audiences.map((a,i)=>`<article class="ecosystem-card" data-card="${a.id}"><div class="card-top"><span class="card-icon">${icon(a.id)}</span><span class="card-index">0${i+1} / BIONEX</span></div><h3>${a.name}</h3><p>${a.title} ${a.text.split('. ')[0]}.</p><button class="card-link" data-audience="${a.id}">Explore the connection <span>${diagonalArrow}</span></button></article>`).join('')}</div><p class="no-results" hidden>No connections match your search. Try “patients”, “care”, or “labs”.</p></div></section>
    <section class="intelligence section-inner" id="intelligence"><div class="intelligence-heading"><span class="eyebrow">BIONEX INTELLIGENCE</span><h2>More understanding.<br>More possibilities.</h2><p>AI should bring us closer to people. We’re building intelligence that connects the dots, helping people and their care teams see what matters.</p></div><div class="intelligence-grid"><div class="intelligence-visual" aria-hidden="true">${insightMarkup()}</div><div class="intelligence-features"><details open><summary><span><small>01</small>Connect the whole picture</span><i></i></summary><p>Bring information from across the healthcare ecosystem into context, supporting a more complete understanding of an individual’s health journey.</p></details><details><summary><span><small>02</small>Find the meaningful signals</span><i></i></summary><p>Explore patterns in connected health information to support personalized health management and better-informed conversations about care.</p></details><details><summary><span><small>03</small>Look toward what’s next</span><i></i></summary><p>Build toward predictive insights that can help care teams recognize potential concerns earlier and support a more preventive approach to health.</p></details><a class="button" href="#contact">Discover what we can build together ${arrow}</a></div></div></section>
    <section class="join-section"><div class="join-art" aria-hidden="true"><img class="join-main-photo" src="/images/care-consultation.jpg" alt="" loading="lazy" width="1200" height="800"><img class="join-detail-photo" src="/images/care-laboratory.jpg" alt="" loading="lazy" width="900" height="600"><span class="join-photo-caption">A SHARED PURPOSE.<br>A HEALTHIER FUTURE.</span></div><div class="join-content"><span class="eyebrow">JOIN US</span><h2>Be part of<br>the connection.</h2><p>For care providers, innovators, and partners<br>who believe in a more connected future.</p><a class="button" href="#contact">Let’s build it together ${arrow}</a></div></section>
    <section class="perspectives section-inner" id="perspectives" aria-labelledby="perspectives-title"><div class="perspectives-heading"><h2 id="perspectives-title">A future worth building.</h2><span class="eyebrow">THE BIONEX PERSPECTIVE</span></div><div class="perspective-grid"><a class="perspective-card" href="#vision"><div class="perspective-art art-connection">${networkMarkup()}</div><span class="article-tag">OUR VISION</span><h3>What if every part of healthcare could work together?</h3><span class="article-link">Discover our vision ${diagonalArrow}</span></a><a class="perspective-card" href="#intelligence"><div class="perspective-art art-intelligence">${helixMarkup('perspective')}</div><span class="article-tag">OUR APPROACH</span><h3>Putting human understanding at the heart of AI.</h3><span class="article-link">Explore our intelligence ${diagonalArrow}</span></a><a class="perspective-card" href="#ecosystem"><div class="perspective-art art-ecosystem">${audiences.map(a=>`<span>${icon(a.id)}</span>`).join('')}</div><span class="article-tag">OUR ECOSYSTEM</span><h3>Six essential connections. One shared purpose.</h3><span class="article-link">Meet the ecosystem ${diagonalArrow}</span></a></div></section>
    <section class="contact section-inner" id="contact"><div class="contact-heading"><span class="eyebrow">LET’S CONNECT</span><h2>Better healthcare<br>starts with<br>a conversation.</h2><p>Tell us a little about yourself and the future<br>you’d like to help build.</p></div><form id="contact-form"><div class="field-row"><div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required maxlength="120"></div><div class="field"><label for="email">Work email</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="254"></div></div><div class="field"><label for="interest">I’m interested in</label><select id="interest" name="interest" required><option value="">Select an area</option><option>Healthcare partnership</option><option>Technology collaboration</option><option>Investment opportunities</option><option>Learning about BIONEX</option><option>Something else</option></select></div><div class="field"><label for="message">Your message</label><textarea id="message" name="message" rows="2" required maxlength="2000"></textarea></div><p class="form-note">Please don’t include personal medical information.</p><button class="button" type="submit">Review introduction ${arrow}</button><p class="form-note preview-note">This preview prepares your introduction locally. No message is sent.</p><p id="form-status" role="status" aria-live="polite"></p></form></section>
  </main>
  <footer class="footer"><svg class="footer-wave" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true"><path id="footer-bounce" fill="#080808" d="M0 0C240 0 480 0 720 0S1200 0 1440 0V600H0Z"/></svg><div class="footer-main"><div class="footer-brand"><a class="brand" href="#" aria-label="BIONEX home">${brandMark}<span>BIONEX</span></a><p>The next generation of healthcare.<br>Connected. Intelligent. Human.</p><a class="footer-contact" href="#contact">Let’s build it together ${arrow}</a></div><nav class="footer-links" aria-label="Footer navigation"><h2>Explore</h2><a href="#vision">Our vision</a><a href="#ecosystem">The ecosystem</a><a href="#intelligence">Our intelligence</a><a href="#contact">Get in touch</a></nav><nav class="footer-links footer-communities" aria-label="Healthcare communities"><h2>Your connection</h2>${audiences.map(a=>`<a href="#ecosystem" data-footer-audience="${a.id}">${a.name}</a>`).join('')}</nav><div class="footer-mission"><span>OUR PURPOSE</span><p>A healthier future.<br>For everyone.</p></div><a class="back-top" href="#" aria-label="Back to top">↑</a></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} BIONEX. All rights reserved.</span><span>AI-driven. Human-centered.</span><button class="privacy-button">Privacy & this website</button></div></footer>
  <dialog id="audience-dialog" class="audience-dialog" aria-labelledby="audience-detail-title"><button class="dialog-close" aria-label="Close ecosystem details">×</button><div id="audience-detail"></div></dialog>
  <dialog id="search-dialog" aria-labelledby="search-title"><button class="dialog-close" aria-label="Close search">×</button><span class="eyebrow">EXPLORE BIONEX</span><h2 id="search-title">What connects you?</h2><label class="dialog-search">${searchIcon}<input type="search" id="site-search" placeholder="Search the ecosystem, our vision…" aria-label="Search BIONEX" autocomplete="off"></label><div id="search-results" aria-live="polite"></div></dialog>
  <dialog id="privacy-dialog" aria-labelledby="privacy-title"><button class="dialog-close" aria-label="Close privacy information">×</button><span class="eyebrow">YOUR PRIVACY</span><h2 id="privacy-title">A little clarity.</h2><p>This website introduces the BIONEX vision. It does not provide medical advice or patient services.</p><p>The introduction form prepares a text file on your device. It does not send or store your information on a server. BIONEX adds no analytics or tracking cookies to this website.</p><p>Fonts are loaded from Google Fonts, which receives standard connection information such as your IP address. Please avoid including personal health information in your introduction.</p></dialog>
  <dialog id="intro-dialog" aria-labelledby="intro-title"><button class="dialog-close" aria-label="Close introduction preview">×</button><span class="eyebrow">YOUR NEXT CONNECTION</span><h2 id="intro-title">Your introduction,<br>ready to go.</h2><p>Review and download your introduction. This preview doesn’t send messages yet; your information stays in your browser.</p><pre id="intro-preview"></pre><button id="download-intro" class="button">Download introduction ${arrow}</button></dialog>
`;

const menu = document.querySelector('#main-menu');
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
document.querySelector('.announcement-close').addEventListener('click', () => {
  if (!menu.hidden) setMenu(false);
  document.querySelector('.announcement').hidden = true;
  document.documentElement.dataset.announcement = 'hidden';
  try { sessionStorage.setItem('bionex:announcement-dismissed', 'true'); } catch {}
  document.querySelector('.header .brand').focus({ preventScroll: true });
  requestAnimationFrame(() => document.dispatchEvent(new Event('bionex:header')));
});

document.querySelectorAll('.header a, #main-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) { setMenu(false); menuToggle.focus(); }
  if (event.key !== 'Tab' || menu.hidden) return;
  const links = [menuToggle, ...menu.querySelectorAll('a')];
  const index = links.indexOf(document.activeElement);
  if (!event.shiftKey && index === links.length - 1) { event.preventDefault(); links[0].focus(); }
  if (event.shiftKey && index === 0) { event.preventDefault(); links.at(-1).focus(); }
});

function showAudience(id) {
  const audience = audiences.find(a => a.id === id);
  if (!audience) return;
  document.querySelector('#audience-detail').innerHTML = `<div class="detail-icon">${icon(audience.id)}</div><span class="eyebrow">BIONEX FOR ${audience.name.toUpperCase()}</span><h2 id="audience-detail-title">${audience.title}</h2><p>${audience.text}</p><ul>${audience.features.map(feature=>`<li>${arrow}${feature}</li>`).join('')}</ul><a class="button" href="#contact" id="detail-contact">Let’s build it together ${arrow}</a>`;
  document.querySelector('#audience-dialog').showModal();
  document.querySelector('#detail-contact').addEventListener('click', () => document.querySelector('#audience-dialog').close());
}
document.querySelectorAll('[data-audience]').forEach(button => button.addEventListener('click', () => showAudience(button.dataset.audience)));
document.querySelectorAll('[data-footer-audience]').forEach(link => link.addEventListener('click', () => showAudience(link.dataset.footerAudience)));

const normalize = value => value.toLowerCase().trim();
function filterCards(query) {
  const q = normalize(query);
  let visible = 0;
  audiences.forEach(audience => {
    const match = normalize(`${audience.name} ${audience.title} ${audience.text} ${audience.id}`).includes(q);
    document.querySelector(`[data-card="${audience.id}"]`).hidden = !match;
    if (match) visible++;
  });
  document.querySelector('.no-results').hidden = visible > 0;
  document.querySelector('.ecosystem-search > span').textContent = `${visible} CONNECTION${visible === 1 ? '' : 'S'}`;
  document.dispatchEvent(new Event('bionex:layout'));
}
document.querySelector('#ecosystem-search').addEventListener('input', event => filterCards(event.target.value));
document.querySelectorAll('[data-community]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#ecosystem-search').value = '';
  filterCards('');
  const card = document.querySelector(`[data-card="${link.dataset.community}"]`);
  card.classList.remove('card-highlight');
  requestAnimationFrame(() => card.classList.add('card-highlight'));
}));

const searchPages = [
  { name: 'Our vision', text: 'Connected healthcare and the BIONEX mission', href: '#vision' },
  { name: 'Our intelligence', text: 'AI, personalized insights, and preventive health', href: '#intelligence' },
  { name: 'Let’s connect', text: 'Partnerships, collaboration, and investment', href: '#contact' },
  ...audiences.map(a => ({ name: a.name, text: a.title, href: '#ecosystem', id: a.id })),
];
function renderSearch(query = '') {
  const results = searchPages.filter(page => normalize(`${page.name} ${page.text}`).includes(normalize(query)));
  const container = document.querySelector('#search-results');
  container.replaceChildren();
  if (!results.length) {
    const p = document.createElement('p');
    p.textContent = 'No results found. Try “care”, “patients”, or “AI”.';
    container.append(p);
    return;
  }
  results.forEach(result => {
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
    a.addEventListener('click', () => {
      document.querySelector('#search-dialog').close();
      if (result.id) showAudience(result.id);
    });
    container.append(a);
  });
}
document.querySelector('.search-toggle').addEventListener('click', () => {
  if (!menu.hidden) setMenu(false);
  renderSearch();
  document.querySelector('#search-dialog').showModal();
  document.querySelector('#site-search').focus();
});
document.querySelector('#site-search').addEventListener('input', event => renderSearch(event.target.value));
document.querySelector('.privacy-button').addEventListener('click', () => document.querySelector('#privacy-dialog').showModal());
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
document.querySelectorAll('.intelligence-features details').forEach(detail => detail.addEventListener('toggle', () => {
  if (detail.open) document.querySelectorAll('.intelligence-features details').forEach(other => { if (other !== detail) other.open = false; });
  document.dispatchEvent(new Event('bionex:layout'));
}));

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

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const changingWord = document.querySelector('.changing-word');
const words = ['healthcare', 'patient care', 'prevention', 'wellbeing'];
let wordIndex = 0;
let wordTimer;
let fadeTimer;
function scheduleWord() {
  clearTimeout(wordTimer);
  clearTimeout(fadeTimer);
  changingWord.classList.remove('word-changing');
  if (reducedMotion.matches) { changingWord.textContent = words[0]; return; }
  wordTimer = setTimeout(() => {
    if (document.hidden) { scheduleWord(); return; }
    wordIndex = (wordIndex + 1) % words.length;
    changingWord.classList.add('word-changing');
    fadeTimer = setTimeout(() => { changingWord.textContent = words[wordIndex]; changingWord.classList.remove('word-changing'); scheduleWord(); }, 180);
  }, 3800);
}
scheduleWord();
document.addEventListener('bionex:introcomplete', scheduleWord);
reducedMotion.addEventListener('change', scheduleWord);
const story = document.querySelector('.story');
const chapterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) story.dataset.stage = entry.target.dataset.story; });
}, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
document.querySelectorAll('.story-chapter').forEach(chapter => chapterObserver.observe(chapter));
const hero = document.querySelector('.hero');
const heroObserver = new IntersectionObserver(entries => hero.classList.toggle('art-paused', !entries[0].isIntersecting));
heroObserver.observe(hero);
const disposeMotion = initMotion(document.querySelector('#app'));
const disposeWater = initWater(document.querySelector('#app'));
const disposeVideo = initBackgroundVideo(document.querySelector('#app'));
if (import.meta.hot) import.meta.hot.dispose(() => {
  setMenu(false);
  megaNavigation.dispose();
  desktopNavigation.removeEventListener('change', closeMenuOnDesktop);
  disposeVideo();
  disposeMotion();
  disposeWater();
  document.removeEventListener('bionex:introcomplete', scheduleWord);
  clearTimeout(wordTimer); clearTimeout(fadeTimer);
  chapterObserver.disconnect(); heroObserver.disconnect();
  reducedMotion.removeEventListener('change', scheduleWord);
});
