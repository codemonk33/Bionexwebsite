import { createParticles, randomSource } from './particles.js';

// The same renderer runs on an OffscreenCanvas or directly on the page.
export function createScene(canvas, sky, buffer) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const field = sky.getContext('2d');
  const random = randomSource();
  const cloud = createParticles(buffer, canvas.width < 640 ? 51000 : 96000);
  const dust = Array.from({ length: 870 }, () => [random(), random(), random(), random()]);
  const glow =
    typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(1, 1) : document.createElement('canvas');
  const soft = glow.getContext('2d');
  let frame,
    slide = 0,
    changed = -2;

  function resize({ w, h, size, ratio }) {
    if (size !== canvas.height || !frame) {
      canvas.width = Math.round(size * 1.36);
      canvas.height = size;
      glow.width = Math.round(canvas.width / 6);
      glow.height = Math.round(size / 6);
      frame = ctx.createImageData(canvas.width, canvas.height);
    }
    sky.width = Math.round(w * ratio);
    sky.height = Math.round(h * ratio);
    field.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function currents(w, h, t, pan, rise) {
    field.clearRect(0, 0, w, h);
    const small = w < 761;
    const width = Math.min(w, h * 1.9);
    const center = w * (small ? 0.53 : 0.74);
    const start = center - width * 0.67;
    const end = w + 10;
    const mid = small ? 0.76 : 0.5;
    // Several depth planes of drifting motes frame the silhouette.
    for (const [u, v, r, s] of dust) {
      const x = center + (u - 0.49) * width * 1.2 + (pan * 14 + Math.sin(t * 0.24 + 13 * v) * 12) * r;
      const y =
        h * (mid + (v - 0.5) * (small ? 0.54 : 1.04)) + (rise * 18 + Math.sin(t * 0.35 + 24 * u) * 10) * r;
      const alpha =
        (0.25 + 0.6 * r) *
        (0.6 + 0.4 * Math.sin(12 * s + t * 0.7)) *
        Math.min(1, Math.max(0, (x - start) / (width * 0.43)));
      field.globalAlpha = alpha;
      const radius = 0.25 + 0.8 * r + 1.2 * s ** 17;
      field.fillStyle = r > 0.68 ? '#7ffff5' : '#489eff';
      field.beginPath();
      field.arc(x, y, radius, 0, Math.PI * 2);
      field.fill();
      if (s > 0.965) {
        field.globalAlpha = alpha * 0.22;
        field.beginPath();
        field.arc(x, y, radius * 2.3, 0, Math.PI * 2);
        field.fill();
      }
    }

    // A current of fine filaments runs through the dissolving edge of the
    // scan. The curves are continuous at the crossover of the two waves.
    const gradient = field.createLinearGradient(start, 0, end, 0);
    gradient.addColorStop(0, '#2957fe00');
    gradient.addColorStop(0.38, '#4277ff');
    gradient.addColorStop(0.66, '#219cff');
    gradient.addColorStop(1, '#33ffeb');
    field.strokeStyle = gradient;
    field.lineWidth = 0.72;
    const amp = small ? h * 0.11 : h * 0.28;
    for (let i = 0; i < 46; i++) {
      const k = i / 45;
      const offset = Math.sin(t * 0.32 + k * 4) * amp * 0.16;
      field.globalAlpha = 0.075 + 0.105 * Math.sin(k * 6 + t * 0.52) ** 4;
      const base = (small ? 0.91 : 0.86) * h;
      const x = center - width * 0.055;
      const y = base + (0.17 - 0.24 * k) * amp + offset;
      field.beginPath();
      field.moveTo(start, base + Math.sin(k * 5 + t * 0.26) * amp * 0.36);
      field.bezierCurveTo(
        start + 0.21 * width,
        base - amp * (0.4 - k * 0.97),
        x - 0.23 * width,
        y + amp * (0.49 - k * 0.74),
        x,
        y,
      );
      field.bezierCurveTo(
        x + 0.23 * width,
        y - amp * (0.49 - k * 0.74),
        end - width * 0.14,
        base - amp * (0.92 + 0.44 * k) - offset,
        end,
        base - amp * (1.28 - k * 0.73) + offset,
      );
      field.stroke();
    }
    field.globalAlpha = 1;
  }

  return (state) => {
    const { w, h, size, t, index, pan, rise, scroll, paused } = state;
    if (
      !frame ||
      canvas.height !== size ||
      sky.width !== Math.round(w * state.ratio) ||
      sky.height !== Math.round(h * state.ratio)
    )
      resize(state);
    if (slide !== index) {
      cloud.capture();
      slide = index;
      changed = t;
    }
    if (paused) changed = t - 2;
    cloud.render(frame, slide, t, pan, rise, Math.min(1, (t - changed) / 1.28), scroll);
    ctx.putImageData(frame, 0, 0);
    // Downsample before adding bloom, keeping the individual points sharp.
    soft.drawImage(canvas, 0, 0, glow.width, glow.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.72;
    ctx.drawImage(glow, 0, 0, canvas.width, size);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    currents(w, h, t, pan, rise);
  };
}
