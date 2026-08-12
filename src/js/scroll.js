import Lenis from 'https://esm.sh/lenis@1.3.26';
import { gsap } from 'https://esm.sh/gsap@3.15.0';
import { ScrollTrigger } from 'https://esm.sh/gsap@3.15.0/ScrollTrigger';
import { prefersReducedMotion } from './utils.js';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 1 });

// Mobile browsers fire a resize when the address bar shows/hides during
// scroll; without this, ScrollTrigger.refresh() recalculates pinned
// sections mid-scroll and the pin visibly jumps.
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis = null;

/**
 * Wires Lenis smooth scrolling into GSAP's ticker and keeps ScrollTrigger in
 * sync. Skipped entirely when the user prefers reduced motion (native
 * scroll instead) — mirrors SmoothScrollProvider.tsx.
 */
export function initScroll() {
    if (prefersReducedMotion()) return null;

    lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.6,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return lenis;
}

export function getLenis() {
    return lenis;
}

export { gsap, ScrollTrigger };
