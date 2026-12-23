import { arrow, audiences, brandMark } from './data.js';

// The footer and its privacy dialog, shared by every page.
// `home` is the path to the home page: empty when the page is already home.
export function footerMarkup(home = '') {
  const audienceLink = (a) =>
    home
      ? `<a href="${home}?audience=${a.id}#ecosystem">${a.name}</a>`
      : `<button data-audience="${a.id}">${a.name}</button>`;
  return `<footer>
    <div class="wrap">
      <div class="footer-lead" data-reveal>
        <div class="footer-kicker"><span>// BIONEX</span><span>THE FUTURE OF CARE</span></div>
        <h2>Better care starts<br><em>together.</em></h2>
        <a class="footer-contact-link" href="${home}#contact">[ Start a conversation ↗ ]</a>
      </div>
      <div class="footer-columns">
        <div><a class="brand" href="${home || '#main'}" aria-label="BIONEX home">${brandMark}BIONEX</a><p>A healthier future, connected.</p></div>
        <nav aria-label="Footer navigation">
          <h3>Explore</h3>
          <a href="${home}#products">Products</a><a href="${home}#vision">Our vision</a><a href="${home}#ecosystem">The ecosystem</a>
          <a href="${home}#intelligence">Our intelligence</a><a href="${home}#perspectives">Perspectives</a><a href="/careers.html">Careers</a><a href="${home}#contact">Contact us</a>
        </nav>
        <nav aria-label="Healthcare communities">
          <h3>Your connection</h3>
          ${audiences.map(audienceLink).join('')}
        </nav>
        <a class="round back-top" href="#main" aria-label="Back to top">${arrow}</a>
      </div>
      <div class="footer-foot"><span>© ${new Date().getFullYear()} BIONEX</span><button class="privacy-button">Privacy & credits</button></div>
    </div>
  </footer>
  <dialog id="privacy-dialog" aria-labelledby="privacy-title"><button class="dialog-close" aria-label="Close privacy information">×</button><span class="eyebrow">YOUR PRIVACY</span><h2 id="privacy-title">A little clarity.</h2><p>This website introduces the BIONEX vision. It does not provide medical advice or patient services.</p><p>The introduction form prepares a text file on your device. It does not send or store your information on a server. BIONEX adds no analytics or tracking cookies to this website.</p><p>All fonts and media are served locally. The animated portrait adapts “Infinite, 3D Head Scan” by Lee Perry-Smith (<a href="/models/ATTRIBUTION.txt" target="_blank" rel="noopener">CC BY 3.0 and source credits</a>). Photography and film credits are available for the <a href="/images/CREDITS.md">images</a> and <a href="/video/CREDITS.md">videos</a>.</p></dialog>`;
}

export function initDialog(dialog) {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
      dialog.close();
  });
}

export function initFooter(app) {
  const privacy = app.querySelector('#privacy-dialog');
  initDialog(privacy);
  app.querySelector('.privacy-button').addEventListener('click', () => privacy.showModal());
  app.querySelector('.back-top').addEventListener('click', (event) => {
    event.preventDefault();
    app.querySelector('.header .brand').focus({ preventScroll: true });
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0 });
  });
}
