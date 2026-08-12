# The Happenstance Sandal

A cinematic landing page for the Happenstance Sandal — a faithful vanilla
HTML/CSS/JS port of the Next.js/React/Tailwind/Framer Motion site at
`../happenstance-sandal`, reproducing its sections, copy, palette, and GSAP
animation choreography exactly, without React or a build step. GSAP,
ScrollTrigger, and Lenis are loaded as native ES modules straight from the
[esm.sh](https://esm.sh) CDN inside the JS files that need them.

## Run it

Browsers block ES module imports over `file://`, so the page needs to be
served (not double-clicked) — any static file server works, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open the printed local URL. No install step, no build.

## Structure

```
index.html      links css/main.css and boots src/js/main.js as a module
css/main.css    compiled, production stylesheet actually loaded by the page
src/
├── js/         one module per section (hero, story, scene, features, stats,
│               gallery, loved, packaging, cta), plus shared video, cursor,
│               navbar, preloader, animatedText, magnetic and scroll modules
└── scss/       editable source: variables/mixins mirror tailwind.config.ts's
                color + type tokens exactly
    ├── main.scss        single entry point, @use's everything below in order
    ├── base/            reset, design tokens, mixins, typography, global rules
    ├── components/      reusable UI: buttons, navigation, video, cards, cursor, preloader
    └── sections/        one partial per page section (hero, story, scene, …)
assets/
├── videos/     hero, story(+mobile), scene3(+mobile), packaging(+mobile), loved
└── images/     gallery-*, loved/loved-*, and every video's poster frame
```

All classes are flat kebab-case (`hero-content`, `feature-card-title`) — no
BEM `__`/`--` separators.

## Sections (in order)

Preloader → Custom cursor → Navbar → Hero (scroll-scrubbed reveal) → Story
(the philosophy, sticky rail) → ScrollStory (pinned 5-beat product film) →
Features (tilt cards) → Stats (count-up) → Gallery (editorial grid) → Loved
(reviews, cursor-chasing disc) → Packaging (the unboxing) → Final CTA →
Footer.

## Editing styles

`css/main.css` is the compiled, committed stylesheet the page actually loads.
`src/scss/` is the source of truth for future edits — find a section's styles
in `src/scss/sections/`, a shared component's in `src/scss/components/`, and
tokens/resets/typography in `src/scss/base/`. After changing anything,
recompile with the [Dart Sass CLI](https://sass-lang.com/install/) (or any
Sass compiler/online tool) and overwrite `css/main.css`:

```bash
sass src/scss/main.scss css/main.css --style=compressed --no-source-map
```

## Notes

- All video/image media is lazy-loaded and play/paused via
  IntersectionObserver; the two pinned, scroll-scrubbed films (Hero,
  ScrollStory) ease `video.currentTime` toward scroll progress every frame
  rather than seeking directly, for a smooth scrub.
- `prefers-reduced-motion` disables Lenis, all GSAP scroll-linked timelines,
  and the custom cursor/particles; ScrollStory swaps to a distinct simpler
  static section rather than just freezing the pinned one, mirroring the
  React version's separate reduced-motion branch.
- GSAP/Lenis versions are pinned in the CDN URLs (gsap 3.15.0, lenis 1.3.26)
  so behavior won't drift if those packages release breaking changes.
