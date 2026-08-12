import { gsap, ScrollTrigger } from './scroll.js';
import { qsa, prefersReducedMotion } from './utils.js';

/**
 * Split-text reveal: each word rises from a clipped baseline on scroll.
 * Mirrors components/ui/AnimatedText.tsx. Apply to any heading via:
 *   <h2 data-at data-at-split="word|char" data-at-delay="0.2">Copy here.</h2>
 */
export function initAnimatedText() {
    const reduced = prefersReducedMotion();

    qsa('[data-at]').forEach((el) => {
        const text = el.textContent.trim();
        const splitBy = el.dataset.atSplit || 'word';
        const delay = parseFloat(el.dataset.atDelay || '0');
        const parts = splitBy === 'char' ? Array.from(text) : text.split(' ');

        el.textContent = '';
        el.classList.add('at');

        const inners = parts.map((part, i) => {
            const word = document.createElement('span');
            word.className = 'at-word';
            const inner = document.createElement('span');
            inner.className = 'at-inner';
            inner.textContent = part + (splitBy === 'word' && i < parts.length - 1 ? ' ' : '');
            word.appendChild(inner);
            el.appendChild(word);
            return inner;
        });

        if (reduced) {
            gsap.set(inners, { yPercent: 0 });
            return;
        }

        gsap.from(inners, {
            yPercent: 120,
            duration: 1,
            delay,
            ease: 'power4.out',
            stagger: splitBy === 'char' ? 0.02 : 0.06,
            scrollTrigger: { trigger: el, start: 'top 85%' },
        });
    });
}
