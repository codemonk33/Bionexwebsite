// Project the BIONEX mark and two mathematical shapes into a shared particle field.
const clamp = (n) => Math.max(0, Math.min(1, n));
const tau = Math.PI * 2;
export function randomSource() {
  let seed = 14315;
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}

export function createParticles(buffer, limit) {
  const valid = buffer && buffer.byteLength === 96000 * 3 * 4;
  const logo = valid ? new Float32Array(buffer) : null;
  const count = Math.min(96000, limit);
  const random = randomSource();
  const helix = new Float32Array(count * 3);
  const network = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const projected = new Float32Array(count * 4);
  const previous = new Float32Array(projected.length);

  for (let i = 0; i < count; i++) {
    const p = i * 3,
      s = i * 4;
    seeds[s] = random();
    seeds[s + 1] = random();
    seeds[s + 2] = random();
    seeds[s + 3] = random();

    // Braided rails and spaced base pairs, wound around the vertical axis.
    const rail = i % 5 !== 0;
    const y = rail ? random() * 3.6 - 1.8 : Math.round(random() * 36) / 10 - 1.8;
    const turn = y * 2.74 + Math.PI * (i % 2) + (rail ? random() * 0.25 : 0);
    const radius = rail ? 0.68 + 0.085 * Math.cos(125 * random()) : random() * 0.68;
    helix[p] = Math.cos(turn) * radius;
    helix[p + 1] = y + 0.03 * (random() - 0.5);
    helix[p + 2] = Math.sin(turn) * radius;

    // Closed orbits cross around six points on a torus.
    const u = tau * random(),
      v = (tau * (i % 42)) / 42;
    const size = 0.39 + 0.125 * Math.sin(6 * u) + random() * 0.04;
    network[p] = (1.04 + size * Math.cos(v + u * 3)) * Math.cos(u);
    network[p + 1] = (1.04 + size * Math.cos(v + u * 3)) * Math.sin(u);
    network[p + 2] = size * Math.sin(v + u * 3) + 0.43 * Math.sin(3 * u);
  }

  function portrait(t, pan, rise) {
    for (let i = 0, p = 0; i < projected.length; i += 4, p += 3) {
      const x = logo[p], y = logo[p + 1];
      const shimmer = Math.sin(t * 1.3 + seeds[i] * 30) * 0.012;
      projected[i] = x + shimmer + pan * 0.08;
      projected[i + 1] = y + shimmer + rise * 0.06;
      projected[i + 2] = 0.14 + logo[p + 2] * 0.3;
      projected[i + 3] = 0.2 + logo[p + 2] * 0.75;
    }
  }

  function spin(index, t, pan, rise) {
    const dna = index === 1;
    const shape = dna ? helix : network;
    const turn = t * 0.28 + pan * 0.45;
    const slant = (dna ? -0.61 : 0.68) + rise * 0.15;
    const ca = Math.cos(turn),
      sa = Math.sin(turn);
    const ct = Math.cos(slant),
      st = Math.sin(slant);
    for (let i = 0, p = 0; i < projected.length; i += 4, p += 3) {
      const x = shape[p] * ca + shape[p + 2] * sa;
      const y = shape[p + 1];
      const z = -shape[p] * sa + shape[p + 2] * ca;
      const dust = seeds[i] ** 15;
      projected[i] = x * ct - y * st + dust * (seeds[i + 1] - 0.5);
      projected[i + 1] = y * ct + x * st + dust * (seeds[i + 2] - 0.5);
      projected[i + 2] = (0.048 + 0.24 * clamp(0.5 + z * 0.62)) * (1 - 0.68 * dust);
      projected[i + 3] = clamp(0.45 + 0.35 * y + z * 0.3);
    }
  }

  // Each point contributes to its four neighbours. This keeps even the
  // smallest points moving smoothly on displays with a low pixel density.
  function render(frame, index, t, pan = 0, rise = 0, progress = 1, scroll = 0) {
    const { width, height, data } = frame;
    const scale = height * 0.235 * (1 + scroll * 0.18);
    const exposure = Math.min(1.7, ((height / 870) ** 1.45 * 96000) / count);
    if (index === 0 && valid) portrait(t, pan, rise);
    else spin(index || 1, t, pan, rise);
    const blend = progress * progress * (3 - 2 * progress);
    const disperse = 0.5 * Math.sin(blend * Math.PI) + scroll * scroll * 0.7;
    data.fill(0);
    for (let i = 0; i < projected.length; i += 4) {
      if (blend < 1) {
        for (let k = i; k < i + 4; k++) projected[k] = previous[k] + blend * (projected[k] - previous[k]);
      }
      const x = width * 0.5 + (projected[i] + disperse * (seeds[i + 1] - 0.5) * 2) * scale;
      const y = height * 0.5 - (projected[i + 1] + disperse * (seeds[i] - 0.5) * 2) * scale;
      if (x < 0 || y < 0 || x >= width - 1 || y >= height - 1) continue;
      const value = projected[i + 2] * exposure * (165 + 780 * seeds[i + 3] ** 3);
      const color = projected[i + 3];
      const fx = x - (x | 0),
        fy = y - (y | 0);
      const addr = ((x | 0) + (y | 0) * width) * 4;
      const r = value * (0.12 + 0.17 * color),
        g = value * (0.33 + 1.18 * color),
        b = value * 1.18;
      for (let k = 0; k < 4; k++) {
        const m = (k & 1 ? fx : 1 - fx) * (k & 2 ? fy : 1 - fy);
        const a = addr + (k & 1) * 4 + (k & 2) * width * 2;
        data[a] += r * m;
        data[a + 1] += g * m;
        data[a + 2] += b * m;
        data[a + 3] = 255;
      }
    }
  }
  return {
    render,
    capture() {
      previous.set(projected);
    },
  };
}
