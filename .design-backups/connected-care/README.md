# BIONEX

The restored [Owkin](https://www.owkin.com/)-style website: warm cream, centered typography, healthcare ecosystem cards, and a complete dark footer. The decorative bubbles have been replaced by a fine-line DNA ribbon, a six-community care network, health-information cards, and healthcare photography.

Locally hosted healthcare-research footage plays behind the hero, and a doctor–patient consultation video fills the vision statement through a light cream veil, with Full HD on desktop and a smaller mobile source. The hero stays free of backdrop distortion for sharp text and footage. Both videos are muted, loop only while visible, pause with the background control, and use still posters for reduced-motion or data-saving preferences. Source and license details are in `public/video/CREDITS.md`.

A transparent water layer adds smooth liquid-glass highlights and gentle desktop refraction and a sense of descending as you scroll. The original cream background and section colors remain unchanged. The water can be paused, stops when the tab is hidden or menu is open, and becomes static with reduced motion. Its small WebGL light field is capped at 700,000 pixels and 30 frames per second, with a static fallback when WebGL is unavailable. SVG backdrop refraction is progressive enhancement; browsers without support retain the clear wave highlights.

## Run

```sh
npm install
npm run dev
```

Live preview: http://127.0.0.1:5173/

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static website host.

The fixed navigation includes a dismissible announcement strip, visible desktop section links, search, and a contact button. Tablet and mobile use the expanded menu. Announcement dismissal lasts for the current browser session; header offsets and gallery pinning update with its height.

## Requested GSAP animations

The implementation follows the official [GSAP skills](https://github.com/greensock/gsap-skills), especially core, timeline, ScrollTrigger, plugins, and performance guidance.

| Effect | Where it appears | Reference |
| --- | --- | --- |
| Characters flip into place; SplitText then reverts to normal markup | Hero headline | [Revert after animation](https://demos.gsap.com/demo/revert-after-animation/) |
| Staggered words for headings and line reveals for supporting copy, played once on entering view | Editorial sections, cards, accordions, and footer copy | [SplitText](https://demos.gsap.com/plugin/splittext/) |
| A healthcare bento collage expands into its central image as the user scrolls | Immediately after the hero | [Scrubbed bento gallery](https://codepen.io/GreenSock/pen/vYMzKZx) |
| “Connected.” scrambles and progressively resolves on hover, focus, or tap | “Built for everyone in care” | [Text scrambling](https://demos.gsap.com/demo/text-scrambling/) |
| A decorative footer edge springs according to scroll velocity | Full footer | [Footer bounce](https://demos.gsap.com/demo/footer-bounce/) |
| Buttons and their labels follow the pointer, then return elastically | Primary desktop calls to action | [Magnetic button](https://demos.gsap.com/demo/magnetic-button-overwrite-modes/) |

These are adaptations to BIONEX's content and design, using local GSAP package imports, not embedded demos. Reduced-motion preferences disable the effects. The scrambling text stays still until hovered, focused, or tapped, plays once, and returns to a single word. It resets when the document is hidden or the menu opens. Touch devices use stable buttons and an unpinned gallery. SplitText reveals restore the original markup after playing; paragraph lines re-split if resized mid-animation. Interactive labels and form instructions stay immediately readable. MatchMedia cleanup removes obsolete animations, event listeners, and pin spacers on breakpoint changes.

## Editing

- `src/main.js`: page content, navigation, search, ecosystem details, and form preview.
- `src/navigation.css`: desktop navigation, announcement strip, compact menu, and shared header offsets.
- `src/style.css`: the restored visual design and responsive layout.
- `src/motion.js`: GSAP effects, healthcare illustration motion, and their cleanup.
- `src/visuals.js` and `src/visuals.css`: the original SVG DNA ribbon, care-network diagram, and health-information artwork.
- `src/motion.css`: gallery, scrambling text, magnetic button, and footer wave styles.
- `src/background-video.js` and `src/background-video.css`: section video playback, responsive styling, and poster fallbacks.
- `src/water.js` and `src/water.css`: the transparent water light field, scroll depth, pause control, and fallback.
- `src/data.js`: healthcare audience copy and icons.
- `public/images/`: the user-supplied BIONEX logo, locally hosted Unsplash/Pexels photography, and source credits.
- `src/brand.css`: responsive sizing for the transparent heart-and-palm logo.

DM Sans loads through Google Fonts. Gallery photographs and the hero video are served locally and illustrate the BIONEX vision; they do not represent existing partnerships. Previous design checkpoints are kept in `.design-backups/` and are not part of the active website.

The contact form reviews and downloads an introduction **locally**. It does not transmit, email, or save submissions. Connect a server-side service and verified recipient before accepting live inquiries, and update the privacy notice. Never expose service credentials in frontend code.
