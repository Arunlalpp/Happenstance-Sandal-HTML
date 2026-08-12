import { gsap, ScrollTrigger } from './scroll.js';
import { qs, qsa, prefersReducedMotion } from './utils.js';

/** Editorial masonry-ish grid with clip-path reveals + gentle parallax. */
export function initGallery() {
    const section = qs('.gallery');
    if (!section || prefersReducedMotion()) return;

    qsa('.gallery-item', section).forEach((item, i) => {
        gsap.fromTo(
            item,
            { clipPath: 'inset(100% 0% 0% 0%)', y: 40 },
            {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                duration: 1.1,
                ease: 'power4.out',
                delay: (i % 3) * 0.08,
                scrollTrigger: { trigger: item, start: 'top 90%' },
            },
        );

        const img = qs('.gallery-img', item);
        if (img) {
            gsap.to(img, {
                yPercent: -12,
                ease: 'none',
                scrollTrigger: {
                    trigger: item,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }
    });
}
