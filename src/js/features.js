import { gsap, ScrollTrigger } from './scroll.js';
import { qs, qsa, isMobile, prefersReducedMotion } from './utils.js';

/**
 * Glass feature cards: scroll reveal (mirrors FeatureCard.tsx's
 * whileInView fade-up) plus a pointer-tracked spotlight and 3D tilt.
 */
export function initFeatures() {
    const cards = qsa('.feature-card');
    if (!cards.length) return;

    const reduced = prefersReducedMotion();
    const mobile = isMobile();

    cards.forEach((card, i) => {
        if (reduced) {
            gsap.set(card, { opacity: 1, y: 0 });
        } else {
            gsap.fromTo(
                card,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    delay: i * 0.06,
                    ease: 'expo.out',
                    scrollTrigger: { trigger: card, start: 'top 90%', once: true },
                },
            );
        }

        if (mobile) return;

        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', `${px * 100}%`);
            card.style.setProperty('--my', `${py * 100}%`);
            gsap.to(card, {
                rotateY: (px - 0.5) * 8,
                rotateX: -(py - 0.5) * 8,
                duration: 0.4,
                ease: 'power2.out',
                transformPerspective: 800,
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
        });
    });
}
