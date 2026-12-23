import './style.css';
import './offer.css';
import './careers.css';
import { arrow, diagonalArrow, brandMark } from './data.js';
import { footerMarkup, initFooter } from './footer.js';
import { applyEmail, roles, teams } from './roles.js';

const applyLink = (role) =>
  applyEmail
    ? `mailto:${applyEmail}?subject=${encodeURIComponent(`Application: ${role.title}`)}`
    : `/?role=${role.id}#contact`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const brand = `<a class="brand" href="/" aria-label="BIONEX home">${brandMark}BIONEX</a>`;

const app = document.querySelector('#app');
app.innerHTML = `
  <a class="skip-link" href="#roles">Skip to open roles</a>
  <header class="header jobs-header">
    <div class="header-row wrap">
      ${brand}
      <nav aria-label="Main navigation"><a href="/#products">Products</a><a href="/#vision">Our vision</a><a href="/careers.html" aria-current="page">Careers</a></nav>
      <a class="button header-cta" href="/#contact">Contact us ${diagonalArrow}</a>
    </div>
  </header>
  <main id="main" class="careers jobs">
    <section class="jobs-hero wrap">
      <h1>Help people understand <em>their own health.</em></h1>
      <div>
        <p>A lab report can be hard to read and easy to worry about. We build tools that explain it, and we need people who care about getting that right.</p>
        <a class="button primary" href="#roles">See open roles ${arrow}</a>
      </div>
    </section>
    <img class="jobs-photo" src="/images/care-laboratory.jpg" alt="" fetchpriority="high">
    <section class="wrap jobs-board" id="roles" aria-labelledby="roles-title">
      <h2 id="roles-title">Open roles</h2>
      <div class="jobs-tools">
        <input type="search" id="role-search" placeholder="Search for jobs or keywords" aria-label="Search open roles" autocomplete="off">
        <div class="jobs-filters" role="group" aria-label="Filter by team">
          ${[{ id: '', name: 'All teams' }, ...teams].map((team) => `<button type="button" data-team="${team.id}" aria-pressed="${!team.id}">${team.name}</button>`).join('')}
        </div>
      </div>
      <p class="jobs-count" role="status"></p>
      ${teams
        .map(
          (team) => `<section class="jobs-team" id="${team.id}" aria-labelledby="${team.id}-title">
        <h3 id="${team.id}-title">${team.name}</h3>
        <div>${roles
          .filter((role) => role.team === team.id)
          .map(
            (role) => `<details class="job" id="${role.id}">
          <summary><span><strong>${role.title}</strong><small>${role.location || 'Location to be confirmed'}</small></span><i aria-hidden="true"></i></summary>
          <div class="job-body">
            <p>${role.summary}</p>
            <div class="job-columns"><div><h4>What you’ll work on</h4>${list(role.work)}</div><div><h4>What will help</h4>${list(role.helps)}</div></div>
            <a class="button" href="${applyLink(role)}">Apply for this role ${arrow}</a>
          </div>
        </details>`,
          )
          .join('')}</div>
      </section>`,
        )
        .join('')}
      <p class="jobs-empty" hidden>No roles match that search. Try “engineer” or choose All teams.</p>
    </section>
  </main>
  ${footerMarkup('/')}
`;

initFooter(app);

const search = app.querySelector('#role-search');
const filters = [...app.querySelectorAll('[data-team]')];
let activeTeam = '';

function update() {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  roles.forEach((role) => {
    const team = teams.find((item) => item.id === role.team);
    const content = [role.title, role.location, team.name, role.summary, ...role.work, ...role.helps].join(' ').toLowerCase();
    const match = (!activeTeam || role.team === activeTeam) && words.every((word) => content.includes(word));
    document.getElementById(role.id).hidden = !match;
    if (match) count++;
  });
  app.querySelectorAll('.jobs-team').forEach((section) => {
    section.hidden = !section.querySelector('.job:not([hidden])');
  });
  app.querySelector('.jobs-count').textContent = `${count} ${count === 1 ? 'job' : 'jobs'}`;
  app.querySelector('.jobs-empty').hidden = count > 0;
}
search.addEventListener('input', update);
filters.forEach((button) =>
  button.addEventListener('click', () => {
    activeTeam = button.dataset.team;
    filters.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    update();
  }),
);
update();

// The page is rendered here, so links to a team or role need to be followed by hand.
function followHash() {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.matches('.job')) target.open = true;
  target.scrollIntoView();
}
window.addEventListener('hashchange', followHash);
followHash();
