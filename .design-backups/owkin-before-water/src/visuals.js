import { audiences, brandMark, icon } from './data.js';

/** An original vector DNA ribbon, kept light enough for the headline to lead. */
export function helixMarkup(name) {
  const tilt = -.37;
  const point = (t, phase, offset = 0) => {
    const x = Math.cos(t + phase) * (115 + offset);
    const y = -250 + t / (Math.PI * 3.8) * 500;
    return {
      x: 320 + x * Math.cos(tilt) - y * Math.sin(tilt),
      y: 320 + x * Math.sin(tilt) + y * Math.cos(tilt),
    };
  };
  const strand = (phase, offset = 0) => Array.from({ length: 160 }, (_, i) => {
    const p = point(i / 159 * Math.PI * 3.8, phase, offset);
    return `${i ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  }).join(' ');
  const rungs = Array.from({ length: 39 }, (_, i) => {
    const t = (i + .5) / 39 * Math.PI * 3.8;
    const a = point(t, 0), b = point(t, Math.PI);
    return `<path d="M${a.x.toFixed(2)} ${a.y.toFixed(2)}L${b.x.toFixed(2)} ${b.y.toFixed(2)}"/>`;
  }).join('');
  const ribbons = [0, Math.PI].map(phase => Array.from({ length: 7 }, (_, i) => `<path class="helix-ribbon" d="${strand(phase, (i - 3) * 2.5)}" stroke="url(#helix-${name})" opacity="${i === 3 ? '.85' : '.32'}"/>`).join('')).join('');
  return `<svg class="helix-illustration" viewBox="0 0 640 640" fill="none" aria-hidden="true"><defs><linearGradient id="helix-${name}" x1="140" y1="80" x2="490" y2="560" gradientUnits="userSpaceOnUse"><stop stop-color="#809c91"/><stop offset=".35" stop-color="#b3a2bb"/><stop offset=".7" stop-color="#6c9e9c"/><stop offset="1" stop-color="#baa394"/></linearGradient></defs><g class="helix-rungs" stroke="#a3b4ab" stroke-width="1.6" opacity=".42">${rungs}</g><g stroke-width="1.4" stroke-linecap="round">${ribbons}</g><g class="helix-signals" stroke="#597b72" stroke-width="3" stroke-linecap="round" opacity=".55"><path class="helix-flow" d="${strand(0)}" pathLength="600" stroke-dasharray="24 576"/><path class="helix-flow" d="${strand(Math.PI)}" pathLength="600" stroke-dasharray="24 576" stroke-dashoffset="-300"/></g></svg>`;
}

export function careMapMarkup() {
  const positions = [[200, 45], [335, 120], [335, 280], [200, 355], [65, 280], [65, 120]];
  const paths = positions.map(([x, y]) => `<path class="care-connection" pathLength="100" d="M200 200C${(200 + x) / 2} 200 ${x} ${y + (200 - y) * .3} ${x} ${y}"/>`).join('');
  const nodes = audiences.map((audience, i) => `<div class="care-node" style="--node-x:${positions[i][0] / 4}%;--node-y:${positions[i][1] / 4}%">${icon(audience.id)}<span>${audience.name}</span></div>`).join('');
  return `<div class="care-map"><svg class="care-map-lines" viewBox="0 0 400 400" fill="none" aria-hidden="true">${paths}</svg><div class="care-map-core">${brandMark}<span>BIONEX</span><small>CONNECTED CARE</small></div>${nodes}<div class="care-map-caption"><span>A SHARED PICTURE OF HEALTH.</span><i>PEOPLE + CARE + INTELLIGENCE</i></div></div>`;
}

export function insightMarkup() {
  return `<div class="insight-illustration"><div class="insight-record-back"></div><div class="insight-record"><div class="insight-top">${brandMark}<span>BIONEX INTELLIGENCE</span></div><p class="insight-title">A clearer<br>picture.</p><span class="insight-subtitle">Information, in context.</span><svg class="insight-wave" viewBox="0 0 260 65" fill="none" aria-hidden="true"><path d="M0 42H39L52 31L64 51L83 11L100 58L116 31L130 42H156L169 28L181 49L200 16L216 53L232 35L244 42H260" stroke="#839f94" stroke-width="1.8"/><path d="M0 12H260M0 38H260M0 64H260" stroke="#e3e3dc" stroke-width=".6"/></svg><div class="insight-context"><span>Care history</span><i></i><span>Diagnostic context</span><i></i><span>Care team</span><i></i></div><div class="insight-bottom"><span>HUMAN DECISIONS.<br>BETTER SUPPORTED.</span><span>↗</span></div></div><span class="insight-caption">MANY SIGNALS. ONE MORE COMPLETE PICTURE.</span></div>`;
}

export function networkMarkup() {
  return `<svg class="network-illustration" viewBox="0 0 320 235" fill="none" aria-hidden="true"><path d="M82 75C130 75 111 126 160 126S203 75 242 75M160 126V181" stroke="#8e9c93" stroke-width="1.3" stroke-dasharray="3 4"/><rect x="46" y="45" width="72" height="60" rx="12" fill="#f5f2ea" stroke="#cbcfc5"/><rect x="205" y="45" width="72" height="60" rx="12" fill="#f5f2ea" stroke="#cbcfc5"/><rect x="124" y="151" width="72" height="60" rx="12" fill="#e2e8df" stroke="#bac6b8"/><path d="M72 75h20m-10-10v20M232 65h18v18h-18zM150 181h20m-10-10v20" stroke="#7a8e7f" stroke-width="1.5" stroke-linecap="round"/><rect x="141" y="107" width="38" height="38" rx="9" fill="#283b31"/><path d="M152 120h16m-8-8v16" stroke="#f4f2ea" stroke-width="1.5"/></svg>`;
}
