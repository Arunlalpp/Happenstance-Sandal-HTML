import { gsap, ScrollTrigger } from './scroll.js';
import { qs, qsa, prefersReducedMotion } from './utils.js';

/** Sticky storytelling with a progress rail. Mirrors StorySection.tsx. */
export function initStory() {
    const section = qs('.story');
    if (!section || prefersReducedMotion()) return;

    gsap.to('.story-rail-fill', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
    });

    qsa('.story-beat', section).forEach((beat) => {
        gsap.fromTo(
            beat,
            { opacity: 0.15, filter: 'blur(6px)' },
            {
                opacity: 1,
                filter: 'blur(0px)',
                scrollTrigger: { trigger: beat, start: 'top 65%', end: 'bottom 55%', scrub: true },
            },
        );
    });
}
