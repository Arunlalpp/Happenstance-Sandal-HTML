import { gsap, ScrollTrigger } from './scroll.js';
import { qsa, prefersReducedMotion } from './utils.js';

/** Counter animations: each value tweens from 0 when it scrolls into view. */
export function initStats() {
    const nums = qsa('.stat-num');
    if (!nums.length) return;

    const reduced = prefersReducedMotion();

    nums.forEach((n) => {
        const end = Number(n.dataset.value ?? 0);

        if (reduced) {
            n.textContent = String(end);
            return;
        }

        const obj = { v: 0 };
        gsap.to(obj, {
            v: end,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: { trigger: n, start: 'top 85%' },
            onUpdate: () => (n.textContent = String(Math.round(obj.v))),
        });
    });
}
