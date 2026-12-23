import { diagonalArrow } from './data.js';
import './offer.css';

const APP = 'https://homolens.vercel.app';
const text = (x, y, value, className = '', extra = '') =>
  `<text x="${x}" y="${y}" class="${className}" ${extra}>${value}</text>`;
const range = (count) => Array.from({ length: count }, (_, i) => i);

/* Previews are drawings with sample values, never a real person's results. */
function overviewScreen() {
  const rows = [
    ['Vitamin D', '18.5', 'Low', 0.12],
    ['Vitamin B12', '210', 'Low', 0.18],
    ['Calcium', '9.4', 'In range', 0.52],
    ['Hemoglobin', '13.8', 'In range', 0.6],
  ];
  return `${text(40, 62, 'Health overview', 'title')}
    ${text(600, 60, '2 of 4 out of range', 'warn', 'text-anchor="end"')}
    ${rows
      .map(([name, value, status, at], i) => {
        const y = 100 + i * 86;
        const low = status === 'Low';
        return `<g class="rise" style="--i:${i}"><rect x="40" y="${y}" width="560" height="72" rx="8" class="card"/>
          ${text(62, y + 44, name)}${text(252, y + 44, value, 'strong')}
          <rect x="330" y="${y + 34}" width="130" height="5" rx="2.5" class="track"/><rect x="362" y="${y + 34}" width="76" height="5" rx="2.5" class="ok"/>
          <circle cx="${330 + at * 130}" cy="${y + 36.5}" r="7" class="${low ? 'warn-fill' : 'ok-fill'}"/>
          ${text(580, y + 43, status, low ? 'warn' : 'good', 'text-anchor="end"')}</g>`;
      })
      .join('')}`;
}

function resultsScreen() {
  const dots = [[90, 352], [205, 326], [320, 284], [435, 236], [550, 168]];
  return `${text(40, 62, 'Vitamin D', 'title')}${text(600, 60, '31.0 ng/mL', 'strong', 'text-anchor="end"')}
    <rect x="60" y="112" width="530" height="86" class="band"/>${text(72, 138, 'Reference range', 'good small')}
    ${range(4).map((i) => `<path d="M60 ${198 + i * 62}H590" class="grid"/>`).join('')}
    <path d="M${dots.map((d) => d.join(' ')).join('L')}" pathLength="1" class="line draw"/>
    ${dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" class="pop accent" style="--i:${i}"/>${text(x, 422, ['Jan', 'Mar', 'Jun', 'Sep', 'Dec'][i], 'muted small', 'text-anchor="middle"')}`).join('')}`;
}

function xrayScreen() {
  const ribs = range(7)
    .map((i) => {
      const y = 112 + i * 34;
      const w = 84 + Math.sin(((i + 1.5) / 8) * Math.PI) * 46;
      return `<path d="M196 ${y}C${196 - w * 0.5} ${y - 26} ${196 - w} ${y - 6} ${196 - w} ${y + 36}M204 ${y}C${204 + w * 0.5} ${y - 26} ${204 + w} ${y - 6} ${204 + w} ${y + 36}"/>`;
    })
    .join('');
  return `<rect x="40" y="40" width="320" height="376" rx="8" class="film"/>
    <g class="bones">${ribs}<path d="M200 76V396" class="spine"/><path d="M190 92C150 74 108 78 72 104M210 92C250 74 292 78 328 104"/></g>
    <circle cx="262" cy="262" r="56" fill="url(#offer-heat)" class="heat"/>
    <path d="M42 0H358" class="scan"/>
    ${text(392, 76, 'Model scores', 'title-small')}
    ${text(392, 134, 'Normal')}<rect x="392" y="150" width="208" height="8" rx="4" class="track"/><rect x="392" y="150" width="160" height="8" rx="4" class="ok grow"/>
    ${text(392, 206, 'Pneumonia')}<rect x="392" y="222" width="208" height="8" rx="4" class="track"/><rect x="392" y="222" width="48" height="8" rx="4" class="accent grow"/>
    ${text(392, 384, 'Sample output.', 'muted small')}${text(392, 408, 'Not a diagnosis.', 'muted small')}
    <defs><radialGradient id="offer-heat"><stop stop-color="#ffb14a"/><stop offset=".45" stop-color="#ff4d5e" stop-opacity=".75"/><stop offset="1" stop-color="#ff4d5e" stop-opacity="0"/></radialGradient></defs>`;
}

function ctScreen() {
  const slice = (y, className) => `<g transform="translate(220 ${y})" class="${className}">
    <ellipse rx="150" ry="52"/><ellipse cx="-62" cy="-2" rx="50" ry="30" class="lung"/><ellipse cx="62" cy="-2" rx="50" ry="30" class="lung"/><ellipse cy="30" rx="13" ry="8" class="bone"/></g>`;
  return `${text(40, 62, 'Chest CT', 'title')}
    ${range(8).map((i) => slice(372 - i * 32, 'slice')).join('')}
    <g class="sweep">${slice(372, 'slice is-current')}</g>
    ${['Sagittal', 'Coronal', 'Axial']
      .map((name, i) => `${text(430, 172 + i * 78, name)}<rect x="430" y="${188 + i * 78}" width="170" height="5" rx="2.5" class="track"/><circle cx="${[520, 480, 440][i]}" cy="${190.5 + i * 78}" r="8" class="accent ${i === 2 ? 'knob' : ''}"/>`)
      .join('')}`;
}

function mriScreen() {
  return `${text(40, 62, 'Brain MRI', 'title')}
    <g class="brain" transform="translate(40 88)">
      <path class="cortex" d="M44 190C18 168 14 126 38 100C44 62 86 32 128 34C158 10 214 10 244 34C286 38 318 72 318 112C338 142 330 182 298 198C284 214 256 218 236 210C210 226 176 224 158 208C122 224 72 220 44 190Z"/>
      <path d="M62 170C82 176 92 160 84 144C74 126 92 112 108 122M66 108C84 104 90 86 82 72M122 60C120 80 138 88 152 78C166 66 184 74 182 92M206 44C202 62 214 74 230 70M254 74C244 90 256 104 272 98C288 92 298 104 294 118M232 124C250 118 264 132 258 148C254 160 268 172 284 166M120 190C124 176 140 170 154 176M196 200C194 186 206 176 220 180"/>
      <path class="callosum" d="M118 142C132 112 214 106 236 146C214 130 142 132 118 142Z"/>
      <path class="cerebellum" d="M236 214C262 206 300 206 306 226C308 252 272 266 246 254C232 246 228 226 236 214ZM246 226H296M244 240H292"/>
      <path class="stem" d="M186 218C196 238 198 264 192 292H222C220 266 228 246 232 222"/>
    </g>
    <path d="M210 84V396" class="cross cross-x"/><path d="M40 226H380" class="cross cross-y"/>
    ${['Sagittal', 'Coronal', 'Axial']
      .map((name, i) => `${text(430, 172 + i * 78, name)}<rect x="430" y="${188 + i * 78}" width="170" height="5" rx="2.5" class="track"/><circle cx="${[500, 515, 515][i]}" cy="${190.5 + i * 78}" r="8" class="accent ${['', 'knob-x', 'knob-y'][i]}"/>`)
      .join('')}`;
}

export const offers = [
  {
    id: 'overview', name: 'Health overview', status: 'Available', path: '/overview', screen: overviewScreen,
    short: 'Blood results and scans on one page.',
    copy: 'See your blood report and scans on one page. Results outside the printed range come first, so you know where to start.',
  },
  {
    id: 'results', name: 'My results', status: 'Available', path: '/dashboard', screen: resultsScreen,
    short: 'Every marker, its range and its trend.',
    copy: 'Open any marker to see where it sits in its range and how it has moved between reports. Bring the changes to your doctor.',
  },
  {
    id: 'xray', name: 'X-ray analysis', status: 'Research model', path: '/xray', screen: xrayScreen,
    short: 'A model score with a visual explanation.',
    copy: 'Upload a shareable chest X-ray to see a model score and a map of what the model looked at. It’s a research model, not a diagnosis.',
  },
  {
    id: 'ct', name: 'CT research', status: 'Early prototype', path: '/ct', screen: ctScreen,
    short: 'A public chest CT in 3D.',
    copy: 'Rotate a public chest CT in 3D and move through its slices from three directions. Made for research and education.',
  },
  {
    id: 'mri', name: 'MRI research', status: 'Early prototype', path: '/mri', screen: mriScreen,
    short: 'A reference brain from every angle.',
    copy: 'Rotate a reference brain built from public research data and step through it slice by slice. Made for research and education.',
  },
].map((offer) => ({ ...offer, href: APP + offer.path }));

export function offerMarkup(chapter) {
  return `<section class="offer" id="products" aria-labelledby="offer-title">
    <div class="wrap pad">
      ${chapter}
      <div class="platform-heading">
        <h2 id="offer-title" data-reveal>One app.<br><em>Five ways to look closer.</em></h2>
        <p data-reveal>Hemolens is our first product. Use it to understand blood reports today, and explore the imaging tools we’re researching next.</p>
      </div>
      <ul class="offer-list">
        ${offers
          .map(
            (offer, i) => `<li class="offer-item${i ? '' : ' is-active'}">
          <h3><button type="button" aria-expanded="${!i}" aria-controls="offer-${offer.id}"><span>${offer.name}</span><small>${offer.status}</small></button></h3>
          <div class="offer-body" id="offer-${offer.id}">
            <p>${offer.copy}</p>
            <a class="text-link" href="${offer.href}" target="_blank" rel="noopener">Open ${offer.name} ${diagonalArrow}</a>
            <div class="offer-screen" aria-hidden="true"><svg viewBox="0 0 640 456">${offer.screen()}</svg><span>Illustration with sample data</span></div>
          </div>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}

export function initOffer(app) {
  const items = [...app.querySelectorAll('.offer-item')];
  items.forEach((item) =>
    item.querySelector('button').addEventListener('click', () => {
      items.forEach((other) => {
        other.classList.toggle('is-active', other === item);
        other.querySelector('button').setAttribute('aria-expanded', String(other === item));
      });
      // On small screens the panel above may collapse and push this heading out of view.
      if (item.getBoundingClientRect().top < 80) item.scrollIntoView({ block: 'start' });
      document.dispatchEvent(new Event('bionex:layout'));
    }),
  );
}
