import { gsap, ScrollTrigger } from './scroll.js';
import { qs, qsa, isMobile, prefersReducedMotion } from './utils.js';
import { VideoBlock } from './video.js';

/**
 * The unboxing: a sticky video pins on the left while five packaging
 * details fade in on the right, then a full-width reveal of the boxed
 * pair. Mirrors components/sections/Packaging.tsx.
 */
export function initPackaging() {
    const section = qs('.packaging');
    if (!section) return;

    const videoRoot = qs('.packaging-media-inner', section);
    const video = qs('.video-block-video', videoRoot);
    video.src = video.dataset[isMobile() ? 'srcMobile' : 'src'];
    video.poster = video.dataset[isMobile() ? 'posterMobile' : 'poster'];
    new VideoBlock(videoRoot, { mode: 'autoplay' });

    const reduced = prefersReducedMotion();
    if (reduced) return;

    gsap.to('.packaging-rail-fill', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
    });

    qsa('.packaging-beat', section).forEach((beat) => {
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

    const reveal = qs('.packaging-reveal', section);
    if (reveal) {
        gsap.fromTo(
            reveal,
            { clipPath: 'inset(0% 0% 100% 0%)', y: 60, scale: 1.04 },
            {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                scale: 1,
                duration: 1.3,
                ease: 'power4.out',
                scrollTrigger: { trigger: reveal, start: 'top 85%' },
            },
        );
    }
}
