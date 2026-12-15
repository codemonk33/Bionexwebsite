# BIONEX — Human. Connected.

A new BIONEX website following the visual direction of [Plastic Human](https://plastichuman.org/): electric blue and white, large editorial typography, scientific annotations, and a full-screen particle story controlled by native scrolling.

## Run

```sh
npm install
npm run dev
```

The live development preview is running at http://127.0.0.1:5173/.

```sh
npm run build
npm run preview
```

Deploy `dist/` to a static website host. No server is needed for the visual experience.

## Structure

- `src/experience.js`: seven chapters, overview navigation, accessible ecosystem tabs, motion controls, and the contact preview.
- `src/experience.css`: the blue-and-white visual system, locally hosted fonts, and mobile layouts.
- `src/world.js`: a Three.js GPU point cloud morphing between a human portrait, six communities, a torus, a double helix, a growing form, and the interactive ecosystem.
- `src/data.js`: BIONEX audience content.
- `public/models/`: a compact pre-sampled portrait and its attribution.
- `scripts/prepare-portrait.mjs`: converts the source scan in `assets/source/` into the optimized point file. Run `npm run prepare:portrait` to regenerate it.
- `public/fonts/`: self-hosted Inter Tight and JetBrains Mono, including their Open Font Licenses. WOFF2 files are subset for the English interface.

The animation respects reduced-motion preferences and has a pause control. It stops while the tab is hidden and at the contact section. It uses fewer particles on phones and caps rendering at 30fps and a 1.5 device pixel ratio. Native page scrolling, navigation, and content continue to work when WebGL is unavailable; a static portrait illustration provides a fallback.

The design and animation are an independent implementation inspired by the reference. The portrait is “Infinite, 3D Head Scan” by Lee Perry-Smith, distributed under CC BY 3.0 and adapted into particles. Full credits are available in `public/models/ATTRIBUTION.txt` and the website’s Privacy & Credits dialog.

## Contact form

The form currently reviews and downloads an introduction **locally**. It does not email, transmit, or save submissions. Connect a server-side service and verified recipient before accepting live inquiries, and update the privacy notice accordingly. Never expose service credentials in frontend code.

Copy describes the BIONEX vision without inventing current partners, clinical validation, certifications, or measured outcomes. No analytics, external font requests, or tracking cookies are added.
