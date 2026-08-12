import { gsap } from './scroll.js';
import { qsa, isMobile } from './utils.js';

/** Button/link that leans toward the cursor with a spring-y magnetic pull. Mirrors MagneticButton.tsx. */
export function initMagneticButtons() {
    if (isMobile()) return;

    qsa('.btn').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            gsap.to(el, { x: x * 0.35, y: y * 0.4, duration: 0.6, ease: 'power3.out' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' });
        });
    });
}
