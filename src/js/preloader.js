import { gsap } from './scroll.js';
import { qs, prefersReducedMotion } from './utils.js';

/**
 * Cinematic intro: a counter climbs to 100 while the wordmark settles, then
 * the curtain lifts. Skipped instantly under reduced motion. Mirrors
 * components/providers/Preloader.tsx.
 */
export function initPreloader() {
    return new Promise((resolve) => {
        const root = qs('.preloader');
        if (!root) {
            document.body.dataset.loaded = 'true';
            resolve();
            return;
        }

        if (prefersReducedMotion()) {
            root.setAttribute('hidden', '');
            document.body.dataset.loaded = 'true';
            resolve();
            return;
        }

        const countEl = qs('.preloader-count-value', root);
        const words = root.querySelectorAll('.preloader-word');
        const counter = { v: 0 };

        const tl = gsap.timeline({
            onComplete: () => {
                root.setAttribute('hidden', '');
                document.body.dataset.loaded = 'true';
                resolve();
            },
        });

        tl.to(counter, {
            v: 100,
            duration: 2,
            ease: 'power2.inOut',
            onUpdate: () => {
                if (countEl) countEl.textContent = String(Math.round(counter.v));
            },
        })
            .to(words, { yPercent: -110, stagger: 0.06, duration: 0.7, ease: 'power4.in' }, '-=0.3')
            .to(root, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1');
    });
}
