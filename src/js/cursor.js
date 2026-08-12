import { gsap } from './scroll.js';
import { qs, qsa, isMobile, prefersReducedMotion } from './utils.js';

/**
 * A soft trailing dot + ring that grows over interactive elements.
 * Fine-pointer only; hidden for touch and reduced-motion.
 * Mirrors components/layout/CustomCursor.tsx.
 */
export function initCustomCursor() {
    if (isMobile() || prefersReducedMotion()) return;

    const root = qs('.cursor');
    if (!root) return;

    const ring = qs('.cursor-ring', root);
    const dot = qs('.cursor-dot', root);

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
    const dxTo = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dyTo = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });

    const onMove = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        dxTo(e.clientX);
        dyTo(e.clientY);
    };

    const grow = () => gsap.to(ring, { scale: 1.8, opacity: 0.6, duration: 0.3 });
    const shrink = () => gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 });

    window.addEventListener('pointermove', onMove, { passive: true });

    const bind = () => {
        qsa('a, button, [data-cursor="hover"]').forEach((el) => {
            el.addEventListener('pointerenter', grow);
            el.addEventListener('pointerleave', shrink);
        });
    };
    bind();

    return { rebind: bind };
}
