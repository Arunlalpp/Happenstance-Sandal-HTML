import { gsap } from './scroll.js';
import { createScrollScrub } from './video.js';
import { qs, clamp, isMobile, prefersReducedMotion } from './utils.js';

/**
 * Floating glass particles behind the headline. Each idles on its own loop
 * while cursor-parallax nudges the wrapping div toward the pointer.
 * Mirrors the PARTICLES table in components/sections/Hero.tsx.
 */
const PARTICLES = [
    {
        size: 96,
        top: '22%',
        left: '10%',
        depth: 0.35,
        variant: 'a',
        floatY: -18,
        floatRotate: 6,
        duration: 7,
    },
    {
        size: 64,
        top: '40%',
        right: '14%',
        depth: 0.5,
        variant: 'b',
        floatY: 22,
        floatRotate: -8,
        duration: 9,
    },
    {
        size: 22,
        top: '66%',
        left: '22%',
        depth: 0.75,
        variant: 'c',
        floatY: 14,
        floatRotate: 0,
        duration: 5.5,
    },
    {
        size: 34,
        top: '74%',
        right: '26%',
        depth: 0.6,
        variant: 'd',
        floatY: -12,
        floatRotate: 10,
        duration: 8,
    },
    {
        size: 14,
        top: '16%',
        right: '32%',
        depth: 0.95,
        variant: 'e',
        floatY: 10,
        floatRotate: 0,
        duration: 4.5,
    },
];

export function initHero() {
    const section = qs('.hero');
    if (!section) return;

    const video = qs('.hero-video', section);
    const overlay = qs('.hero-content', section);
    const fill = qs('.hero-hud-fill', section);
    const timecode = qs('.hero-hud-time', section);
    const particlesRoot = qs('.hero-particles', section);
    const reduced = prefersReducedMotion();

    if (reduced) {
        video.loop = true;
        video.muted = true;
        video.play().catch(() => {});
    } else {
        const onProgress = (p) => {
            const fade = 1 - clamp(p / 0.16);
            if (overlay) {
                overlay.style.opacity = String(fade);
                overlay.style.transform = `translateY(${-(1 - fade) * 24}px)`;
                overlay.style.pointerEvents = fade < 0.05 ? 'none' : 'auto';
            }
            if (fill) fill.style.width = `${(p * 100).toFixed(2)}%`;
            if (timecode) {
                const dur = video?.duration ?? 0;
                timecode.textContent = `${(p * dur).toFixed(1)}s`;
            }
        };

        createScrollScrub({ trigger: section, video, onProgress });

        // Floating particles: only rendered/animated on non-reduced motion.
        if (particlesRoot) {
            const els = PARTICLES.map((p) => {
                const wrap = document.createElement('div');
                wrap.className = 'hero-particle';
                wrap.style.top = p.top;
                if (p.left) wrap.style.left = p.left;
                if (p.right) wrap.style.right = p.right;
                wrap.style.width = `${p.size}px`;
                wrap.style.height = `${p.size}px`;
                wrap.setAttribute('aria-hidden', 'true');

                const inner = document.createElement('div');
                inner.className = `hero-particle-inner hero-particle-inner-${p.variant}`;
                wrap.appendChild(inner);
                particlesRoot.appendChild(wrap);

                gsap.to(inner, {
                    y: p.floatY,
                    rotate: p.floatRotate,
                    duration: p.duration,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                return wrap;
            });

            if (!isMobile()) {
                const movers = els.map((el) => ({
                    x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }),
                    y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' }),
                }));
                window.addEventListener(
                    'pointermove',
                    (e) => {
                        const px = (e.clientX / window.innerWidth) * 2 - 1;
                        const py = (e.clientY / window.innerHeight) * 2 - 1;
                        PARTICLES.forEach((p, i) => {
                            movers[i].x(px * 60 * p.depth);
                            movers[i].y(py * 60 * p.depth);
                        });
                    },
                    { passive: true },
                );
            }
        }

        // Intro: headline lines clip-reveal after the preloader clears.
        const lines = section.querySelectorAll('.hero-inner');
        const metas = section.querySelectorAll('.hero-meta');
        gsap.from(lines, {
            yPercent: 115,
            duration: 1.2,
            ease: 'power4.out',
            stagger: 0.12,
            delay: 2.5,
        });
        gsap.from(metas, { opacity: 0, y: 20, duration: 1, delay: 3.2, stagger: 0.1 });

        video?.play?.().catch(() => {});
    }
}
