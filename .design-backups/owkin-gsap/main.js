import './style.css';
import './motion.css';
import { initMotion } from './motion.js';
import { arrow, diagonalArrow, brandMark, icon, audiences } from './data.js';

const searchIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="2.5"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="2.5"/></svg>';
const orb = '<span></span><i></i>';
const stories = [
  { number: '01', title: 'One connected healthcare ecosystem', text: 'Better care begins with a better connection. We’re bringing patients, providers, laboratories, pharmacies, insurers, and caregivers into one shared ecosystem.', cta: 'Explore the ecosystem', href: '#ecosystem' },
  { number: '02', title: 'Intelligence that sees the bigger picture', text: 'AI can help turn disconnected health information into meaningful understanding. We’re building toward personalized insights that support more informed care.', cta: 'Discover our intelligence', href: '#intelligence' },
  { number: '03', title: 'A more personal, preventive future', text: 'From everyday health management to coordinated care, our ambition is to help people and care teams look ahead — and act with a clearer picture.', cta: 'Be part of our vision', href: '#contact' },
];

document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <a class="brand" href="#" aria-label="BIONEX home">${brandMark}<span>BIONEX</span></a>
    <div class="header-actions"><a class="button header-cta" href="#contact">Let’s connect</a><button class="search-toggle icon-button" aria-label="Search BIONEX">${searchIcon}</button><button class="menu-toggle icon-button" aria-label="Open menu" aria-controls="main-menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
  </header>
  <nav id="main-menu" class="main-menu" aria-label="Main navigation" hidden>
    <div class="menu-inner"><span class="eyebrow">A HEALTHIER FUTURE STARTS WITH CONNECTION.</span>${[['Our vision','vision'],['The ecosystem','ecosystem'],['Our intelligence','intelligence'],['Let’s connect','contact']].map(([name,id],i)=>`<a href="#${id}"><span>${name}</span><small>0${i+1}</small>${diagonalArrow}</a>`).join('')}<div class="menu-footer">AI-driven. Human-centered.<span>BIONEX © ${new Date().getFullYear()}</span></div></div>
  </nav>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title"><div class="hero-orb orb" aria-hidden="true">${orb}</div><div class="hero-content"><h1 id="hero-title"><span class="hero-reveal">We are connecting the future</span> <br><span class="hero-reveal">of</span> <span class="changing-word">healthcare</span><span class="type-cursor" aria-hidden="true"></span></h1><a class="button" href="#connected-care">Explore our vision</a></div><a class="scroll-cue" href="#connected-care" aria-label="Scroll to explore our vision"><span></span>Scroll to explore</a></section>
    <section class="connection-gallery" id="connected-care" aria-label="A vision for connected healthcare"><div class="gallery-wrap"><div class="gallery-topline"><span class="eyebrow">EVERY CONNECTION. A BIGGER PICTURE.</span><span>SCROLL TO EXPLORE ↓</span></div><div class="bento-gallery"><div class="bento-item"><img src="/images/care-research.jpg" alt="An anatomical heart model used in medical education" loading="lazy" width="900" height="1350"><span class="bento-label">THE HUMAN PICTURE</span></div><div class="bento-item bento-orb-art" aria-hidden="true"><div class="orb">${orb}</div><span class="bento-label">PERSONAL BY NATURE</span></div><div class="bento-item bento-focus"><img src="/images/care-consultation.jpg" alt="A healthcare professional using a mobile device" loading="lazy" width="1200" height="800"><span class="bento-label">PEOPLE AT THE CENTER</span></div><div class="bento-item"><img src="/images/care-laboratory.jpg" alt="A laboratory professional working with diagnostic equipment" loading="lazy" width="900" height="600"><span class="bento-label">CONNECTED DIAGNOSTICS</span></div><div class="bento-item bento-brand-art" aria-hidden="true">${brandMark}<span class="bento-label">ONE SHARED PURPOSE</span></div><div class="bento-item"><img src="/images/care-team.jpg" alt="A stethoscope representing everyday healthcare" loading="lazy" width="900" height="600"><span class="bento-label">CONTINUITY OF CARE</span></div><div class="bento-item bento-type-art"><p>People.<br>Care.<br>Intelligence.</p></div><div class="bento-item bento-rings-art" aria-hidden="true"><i></i><i></i><i></i><span class="bento-label">BETTER, TOGETHER</span></div></div><div class="gallery-focus-copy"><span class="eyebrow">THE FUTURE WE’RE BUILDING</span><p>Better health begins<br>with connection.</p></div></div></section>
    <section class="vision-intro" id="vision"><p>Healthcare has never had<br>more possibilities.<br><span>Or needed more connection.</span></p></section>
    <section class="story" aria-label="The BIONEX vision"><div class="story-orb-wrap" aria-hidden="true"><div class="story-orb orb">${orb}</div><div class="orb-fragment fragment-one"></div><div class="orb-fragment fragment-two"></div><div class="orb-fragment fragment-three"></div></div><div class="story-chapters"><article class="story-chapter" data-story="0"><h2>When care is fragmented,<br>the whole picture<br>gets lost.</h2><div class="chapter-copy"><p>We’re building the infrastructure for the next generation of healthcare.</p><p>Connected by a single ecosystem.<br>Powered by artificial intelligence.<br>Built around people.</p></div></article>${stories.map((s,i)=>`<article class="story-chapter" data-story="${i+1}"><div class="chapter-title"><span class="number-tag">${s.number}</span><h2>${s.title}</h2></div><div class="chapter-copy"><p>${s.text}</p><a class="button" href="${s.href}">${s.cta} ${arrow}</a></div></article>`).join('')}</div></section>
    <section class="communities"><h2>Built for everyone in care.</h2><p>One ecosystem for the people and organizations that make better health possible.</p><div class="rolling-experience"><p class="rolling-accessible">Connected healthcare, built around people.</p><button class="rolling-trigger" type="button" aria-label="Animate the word Connected"><span class="rolling-tube" aria-hidden="true"><span class="rolling-line">Connected.</span></span></button></div><div class="community-list">${audiences.map(a=>`<a href="#ecosystem" data-community="${a.id}">${icon(a.id)}<span>${a.name}</span></a>`).join('')}</div></section>
    <section class="ecosystem" id="ecosystem" aria-labelledby="ecosystem-title"><div class="ecosystem-background" aria-hidden="true"><div class="flow flow-one"></div><div class="flow flow-two"></div><div class="flow flow-three"></div></div><div class="section-inner"><span class="eyebrow">A CONNECTED WORLD OF CARE</span><div class="ecosystem-heading"><h2 id="ecosystem-title">Different people.<br>One healthier future.</h2><p>Explore how we’re connecting every part of the healthcare journey — and putting people at the center.</p></div><label class="ecosystem-search">${searchIcon}<input id="ecosystem-search" type="search" placeholder="Explore the ecosystem" aria-label="Search the ecosystem" autocomplete="off"><span>6 CONNECTIONS</span></label><div class="ecosystem-cards">${audiences.map((a,i)=>`<article class="ecosystem-card" data-card="${a.id}"><div class="card-top"><span class="card-icon">${icon(a.id)}</span><span class="card-index">0${i+1} / BIONEX</span></div><h3>${a.name}</h3><p>${a.title} ${a.text.split('. ')[0]}.</p><button class="card-link" data-audience="${a.id}">Explore the connection <span>${diagonalArrow}</span></button></article>`).join('')}</div><p class="no-results" hidden>No connections match your search. Try “patients”, “care”, or “labs”.</p></div></section>
    <section class="intelligence section-inner" id="intelligence"><div class="intelligence-heading"><span class="eyebrow">BIONEX INTELLIGENCE</span><h2>More understanding.<br>More possibilities.</h2><p>AI should bring us closer to people. We’re building intelligence that connects the dots, helping people and their care teams see what matters.</p></div><div class="intelligence-grid"><div class="intelligence-art" aria-hidden="true"><div class="glass-cell cell-one"></div><div class="glass-cell cell-two"></div><div class="glass-cell cell-three"></div><div class="signal-line signal-one"></div><div class="signal-line signal-two"></div><div class="signal-line signal-three"></div><div class="intelligence-center">${brandMark}</div><span class="signal-label label-one">CONNECTED DATA</span><span class="signal-label label-two">HUMAN CONTEXT</span><span class="signal-label label-three">PERSONALIZED INSIGHT</span></div><div class="intelligence-features"><details open><summary><span><small>01</small>Connect the whole picture</span><i></i></summary><p>Bring information from across the healthcare ecosystem into context, supporting a more complete understanding of an individual’s health journey.</p></details><details><summary><span><small>02</small>Find the meaningful signals</span><i></i></summary><p>Explore patterns in connected health information to support personalized health management and better-informed conversations about care.</p></details><details><summary><span><small>03</small>Look toward what’s next</span><i></i></summary><p>Build toward predictive insights that can help care teams recognize potential concerns earlier and support a more preventive approach to health.</p></details><a class="button" href="#contact">Discover what we can build together ${arrow}</a></div></div></section>
    <section class="join-section"><div class="join-art" aria-hidden="true"><div class="join-orb orb">${orb}</div><div class="join-orb-second orb">${orb}</div></div><div class="join-content"><span class="eyebrow">JOIN US</span><h2>Be part of<br>the connection.</h2><p>For care providers, innovators, and partners<br>who believe in a more connected future.</p><a class="button" href="#contact">Let’s build it together ${arrow}</a></div></section>
    <section class="perspectives section-inner" aria-labelledby="perspectives-title"><div class="perspectives-heading"><h2 id="perspectives-title">A future worth building.</h2><span class="eyebrow">THE BIONEX PERSPECTIVE</span></div><div class="perspective-grid"><a class="perspective-card" href="#vision"><div class="perspective-art art-connection"><span></span><span></span><span></span></div><span class="article-tag">OUR VISION</span><h3>What if every part of healthcare could work together?</h3><span class="article-link">Discover our vision ${diagonalArrow}</span></a><a class="perspective-card" href="#intelligence"><div class="perspective-art art-intelligence"><div class="mini-orb orb">${orb}</div></div><span class="article-tag">OUR APPROACH</span><h3>Putting human understanding at the heart of AI.</h3><span class="article-link">Explore our intelligence ${diagonalArrow}</span></a><a class="perspective-card" href="#ecosystem"><div class="perspective-art art-ecosystem">${audiences.map(a=>`<span>${icon(a.id)}</span>`).join('')}</div><span class="article-tag">OUR ECOSYSTEM</span><h3>Six essential connections. One shared purpose.</h3><span class="article-link">Meet the ecosystem ${diagonalArrow}</span></a></div></section>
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
function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
  if (open) menu.querySelector('a').focus();
  document.dispatchEvent(new CustomEvent('bionex:menu', { detail: { open } }));
}
menuToggle.addEventListener('click', () => setMenu(menu.hidden));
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
if (import.meta.hot) import.meta.hot.dispose(() => {
  disposeMotion();
  document.removeEventListener('bionex:introcomplete', scheduleWord);
  clearTimeout(wordTimer); clearTimeout(fadeTimer);
  chapterObserver.disconnect(); heroObserver.disconnect();
  reducedMotion.removeEventListener('change', scheduleWord);
});
