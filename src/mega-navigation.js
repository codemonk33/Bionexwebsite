import { arrow, audiences } from './data.js';
import { offers } from './offer.js';
import './mega-navigation.css';

const communityLink = id => {
  const audience = audiences.find(item => item.id === id);
  return { title: audience.name, text: audience.title, href: '#ecosystem', audience: id };
};
const productLink = id => {
  const offer = offers.find(item => item.id === id);
  return { title: offer.name, text: offer.short, href: offer.href, external: true };
};
const panels = [
  {
    id: 'products', label: 'Products', eyebrow: 'WHAT WE OFFER',
    title: 'Look closer at\nyour health.',
    text: 'Hemolens explains blood reports today. Its imaging tools are for research and education.',
    overview: 'See all products', href: '#products',
    groups: [
      { label: 'BLOOD REPORTS', links: [productLink('overview'), productLink('results')] },
      { label: 'IMAGE ANALYSIS', links: [productLink('xray')] },
      { label: 'IMAGING RESEARCH', links: [productLink('ct'), productLink('mri')] },
    ],
    footer: 'Hemolens is educational. It does not provide a diagnosis.',
  },
  {
    id: 'vision', label: 'Our vision', eyebrow: 'THE BIONEX VISION',
    title: 'A healthier future.\nConnected.',
    text: 'We’re building a shared foundation for more personal, preventive healthcare.',
    overview: 'Explore our vision', href: '#vision',
    groups: [
      { label: 'OUR PURPOSE', links: [{ title: 'Care, connected', text: 'Bring people, information, and care teams closer together.', href: '#vision' }] },
      { label: 'OUR APPROACH', links: [{ title: 'Intelligence with people in mind', text: 'Understand the role of AI in the future we’re building.', href: '#intelligence' }] },
      { label: 'OUR AMBITION', links: [{ title: 'A more preventive future', text: 'Help people and care teams see the bigger picture.', href: '#perspectives' }, { title: 'Careers', text: 'See our open roles.', href: '/careers.html' }] },
    ],
    footer: 'Better health begins with a better connection.',
  },
  {
    id: 'ecosystem', label: 'The ecosystem', eyebrow: 'ONE CONNECTED WORLD OF CARE',
    title: 'Built for everyone\nin care.',
    text: 'Six essential communities. One shared purpose: a clearer, more connected health journey.',
    overview: 'Explore the ecosystem', href: '#ecosystem',
    groups: [
      { label: 'PEOPLE & SUPPORT', links: [communityLink('patients'), communityLink('caregivers')] },
      { label: 'CARE & DIAGNOSTICS', links: [communityLink('providers'), communityLink('laboratories')] },
      { label: 'TREATMENT & COVERAGE', links: [communityLink('pharmacies'), communityLink('insurers')] },
    ],
    footer: 'Find your place in a more connected healthcare ecosystem.',
  },
  {
    id: 'intelligence', label: 'Our intelligence', eyebrow: 'BIONEX INTELLIGENCE',
    title: 'More understanding.\nMore possibilities.',
    text: 'Explore the intelligence we’re building to support people and the teams who care for them.',
    overview: 'Discover our approach', href: '#intelligence',
    groups: [
      { label: 'CONNECTED INFORMATION', links: [{ title: 'The whole picture', text: 'Bring health information together in meaningful context.', href: '#intelligence', detail: 0 }] },
      { label: 'PERSONALIZED UNDERSTANDING', links: [{ title: 'Meaningful signals', text: 'Explore patterns that can support more informed care conversations.', href: '#intelligence', detail: 1 }] },
      { label: 'PREVENTIVE POSSIBILITIES', links: [{ title: 'A clearer view ahead', text: 'Build toward earlier insights and a more preventive approach.', href: '#intelligence', detail: 2 }] },
    ],
    footer: 'Human decisions. Better supported.',
  },
  {
    id: 'perspectives', label: 'Perspectives', eyebrow: 'THE BIONEX PERSPECTIVE',
    title: 'A future worth\nbuilding.',
    text: 'The ideas and principles behind a healthcare ecosystem built around people.',
    overview: 'Explore our perspectives', href: '#perspectives',
    groups: [
      { label: 'OUR VISION', links: [{ title: 'Better, together', text: 'What if every part of healthcare could work together?', href: '#vision' }] },
      { label: 'OUR APPROACH', links: [{ title: 'Human-centered intelligence', text: 'Put human understanding at the heart of AI.', href: '#intelligence' }] },
      { label: 'OUR ECOSYSTEM', links: [{ title: 'One shared purpose', text: 'Meet the six essential connections in the BIONEX vision.', href: '#ecosystem' }] },
    ],
    footer: 'Help shape the next generation of healthcare.',
  },
];

const renderLink = link => `<a class="mega-link" href="${link.href}"${link.external ? ' target="_blank" rel="noopener"' : ''}${link.audience ? ` data-mega-audience="${link.audience}"` : ''}${link.detail !== undefined ? ` data-mega-detail="${link.detail}"` : ''}><strong>${link.title}</strong><span>${link.text}</span></a>`;

export function megaNavigationMarkup() {
  return `<nav class="desktop-nav" aria-label="Primary navigation">${panels.map(panel => `
    <div class="nav-item" data-nav-item="${panel.id}">
      <button class="nav-trigger" type="button" id="nav-trigger-${panel.id}" aria-expanded="false" aria-controls="mega-${panel.id}">${panel.label}<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m3 4.5 3 3 3-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <section class="mega-panel" id="mega-${panel.id}" aria-labelledby="nav-trigger-${panel.id}" hidden>
        <div class="mega-panel-grid">
          <div class="mega-intro"><span class="mega-eyebrow">${panel.eyebrow}</span><h2>${panel.title.replace('\n', '<br>')}</h2><p>${panel.text}</p><a class="mega-overview" href="${panel.href}">${panel.overview} ${arrow}</a></div>
          <div class="mega-columns">${panel.groups.map(group => `<div class="mega-column"><h3>${group.label}</h3>${group.links.map(renderLink).join('')}</div>`).join('')}</div>
        </div>
        <div class="mega-bottom"><p>${panel.footer}</p><a href="#contact">Let’s build it together ${arrow}</a></div>
      </section>
    </div>`).join('')}<a class="nav-page" href="/careers.html">Careers</a></nav>`;
}

export function initMegaNavigation(app, { onOpenChange, onAudience }) {
  const nav = app.querySelector('.desktop-nav');
  const backdrop = app.querySelector('.mega-backdrop');
  const desktop = matchMedia('(min-width: 1101px)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const items = [...nav.querySelectorAll('.nav-item')];
  const triggers = items.map(item => item.querySelector('.nav-trigger'));
  const cleanups = [];
  let activeItem = null;
  let activation = 'hover';
  let openTimer;
  let closeTimer;

  const cancelTimers = () => { clearTimeout(openTimer); clearTimeout(closeTimer); };
  const close = ({ restoreFocus = false } = {}) => {
    cancelTimers();
    if (!activeItem) return;
    const trigger = activeItem.querySelector('.nav-trigger');
    activeItem.querySelector('.mega-panel').hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    activeItem = null;
    backdrop.hidden = true;
    onOpenChange(false);
    if (restoreFocus && desktop.matches) trigger.focus({ preventScroll: true });
  };
  const open = (item, reason) => {
    cancelTimers();
    if (!desktop.matches || document.hidden) return;
    if (activeItem === item) {
      if (reason !== 'hover') activation = reason;
      return;
    }
    const wasOpen = Boolean(activeItem);
    const moveFocus = activeItem?.querySelector('.mega-panel').contains(document.activeElement);
    if (activeItem) {
      activeItem.querySelector('.mega-panel').hidden = true;
      activeItem.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false');
    }
    activeItem = item;
    activation = reason;
    item.querySelector('.mega-panel').hidden = false;
    item.querySelector('.nav-trigger').setAttribute('aria-expanded', 'true');
    backdrop.hidden = false;
    if (!wasOpen) onOpenChange(true);
    if (moveFocus) item.querySelector('.nav-trigger').focus({ preventScroll: true });
  };

  items.forEach((item, index) => {
    const trigger = triggers[index];
    const enter = event => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      cancelTimers();
      openTimer = setTimeout(() => open(item, 'hover'), 100);
    };
    const leave = () => {
      clearTimeout(openTimer);
      if (activation === 'keyboard' && item.contains(document.activeElement)) return;
      closeTimer = setTimeout(() => {
        if (activeItem === item) close({ restoreFocus: item.querySelector('.mega-panel').contains(document.activeElement) });
      }, 180);
    };
    const click = event => {
      if (activeItem === item && activation !== 'hover') close({ restoreFocus: true });
      else open(item, event.detail === 0 ? 'keyboard' : 'click');
    };
    const keydown = event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open(item, 'keyboard');
        const links = item.querySelectorAll('.mega-panel a');
        (event.key === 'ArrowUp' ? links[links.length - 1] : links[0]).focus();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + triggers.length) % triggers.length;
        const wasOpen = Boolean(activeItem);
        if (wasOpen) open(items[next], 'keyboard');
        triggers[next].focus();
      }
    };
    item.addEventListener('pointerenter', enter);
    item.addEventListener('pointerleave', leave);
    trigger.addEventListener('click', click);
    trigger.addEventListener('keydown', keydown);
    cleanups.push(() => {
      item.removeEventListener('pointerenter', enter);
      item.removeEventListener('pointerleave', leave);
      trigger.removeEventListener('click', click);
      trigger.removeEventListener('keydown', keydown);
    });
  });

  const onLink = event => {
    const link = event.target.closest('.mega-panel a');
    if (!link) return;
    const audience = link.dataset.megaAudience;
    const detail = link.dataset.megaDetail;
    close({ restoreFocus: true });
    if (audience) {
      event.preventDefault();
      onAudience(audience);
    } else if (detail !== undefined) {
      const accordion = app.querySelectorAll('.intelligence-features details')[Number(detail)];
      if (accordion) accordion.open = true;
    }
  };
  const onPointerDown = event => { if (!nav.contains(event.target)) close(); };
  const onFocus = event => {
    if (activeItem && !activeItem.contains(event.target)) close();
  };
  const onKeydown = event => {
    if (!activeItem) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close({ restoreFocus: true });
    } else if (event.key === 'Tab') activation = 'keyboard';
  };
  const onBreakpoint = () => {
    if (desktop.matches) return;
    const restoreFocus = activeItem?.contains(document.activeElement);
    close();
    if (restoreFocus) app.querySelector('.menu-toggle').focus({ preventScroll: true });
  };
  const onVisibility = () => { if (document.hidden) close(); };
  nav.addEventListener('click', onLink);
  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('focusin', onFocus);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('visibilitychange', onVisibility);
  desktop.addEventListener('change', onBreakpoint);

  return {
    close,
    dispose() {
      close();
      cleanups.forEach(cleanup => cleanup());
      nav.removeEventListener('click', onLink);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('keydown', onKeydown);
      document.removeEventListener('visibilitychange', onVisibility);
      desktop.removeEventListener('change', onBreakpoint);
    },
  };
}
