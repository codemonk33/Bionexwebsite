# BIONEX

A responsive, single-page site for the BIONEX healthcare ecosystem. The opening scene pairs the BIONEX logo with a manual carousel, followed by original procedural graphics. No remote fonts or media are required.

## Run

```sh
npm install
npm run dev
```

The development server prints the local URL, normally http://127.0.0.1:5173/.

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` at the root of a static host. Use a web server for previews so the browser can load modules, the worker and the binary model.

## Interactions

- Use the slide arrows or swipe across the hero to move between the three introductions.
- Pause and resume motion with the controls on the hero and background videos. Reduced motion disables the page animations, and the slides remain selectable. The two background clips use posters when data saving is enabled.
- The Watch film button plays a silent, captioned 16-second sequence from the two local clips. It supports seeking, pausing and replay.
- The search dialog covers page sections and all six care profiles. A second filter narrows the ecosystem section. Each profile and Perspective opens in a native dialog.
- The contact form prepares and downloads an introduction locally. It does **not** send email or save inquiries. Live delivery would require a server-side integration and updated privacy copy.

## Editing

- `src/main.js` contains the page, slide copy, articles, search, dialogs and form. `src/data.js` contains the care profiles, icons and brand mark.
- `src/style.css` controls the layout, typography and responsive breakpoints. The desktop navigation is in `src/mega-navigation.js` and `src/mega-navigation.css`.
- `src/motion.js` coordinates GSAP reveals and scroll transitions.
- `src/offer.js` and `src/offer.css` hold the Hemolens product list and its drawn previews.
- `src/footer.js` holds the footer and privacy dialog shared by every page.
- `careers.html` is a separate page built by `src/careers.js` and `src/careers.css`. Edit the open roles, their locations and the application email in `src/roles.js`. Until an email is set, Apply opens the contact form, which does not send anything.
- `src/story.js` and `src/story.css` build the scroll-driven "connected story": a phone showing Hemolens with sample data. `src/iso.js` holds the block drawing helpers.
- `src/platform.js` and `src/platform.css` hold the four product cards and their looping isometric scenes.
- `src/background-video.js` handles ambient playback. `src/film.js` controls the standalone film.
- The prepared model is checked in. Run `npm run prepare:portrait` to regenerate `public/models/profile.bin` after changing the source mesh or sampling logic.

The previous design is saved in `.design-backups/connected-care/`. Vite builds only the active entry point and its imports, along with the contents of `public/`.

## Credits

The particle portrait uses “Infinite, 3D Head Scan” by Lee Perry-Smith (CC BY 3.0), sampled and relit for BIONEX. See [source and license](public/models/ATTRIBUTION.txt). The people and locations in the illustrative photography and videos do not represent BIONEX customers or partners. See the [image credits](public/images/CREDITS.md), [video credits](public/video/CREDITS.md), and font licenses under `public/fonts/`.
