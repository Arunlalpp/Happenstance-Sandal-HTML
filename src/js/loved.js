import { gsap, ScrollTrigger } from './scroll.js';
import { qs, qsa, clamp, isMobile, prefersReducedMotion } from './utils.js';
import { VideoBlock } from './video.js';

/**
 * Social proof: a sticky rating bar pins beneath the heading while reviews
 * scroll past underneath it. The circular media above it tracks whichever
 * review is "active" — hover a row and it swaps in that row's shot; scroll
 * past one (no hover needed) and it swaps too, via the row nearest the
 * viewport centre. Mirrors components/sections/Loved.tsx.
 */
export function initLoved() {
    const section = qs('.loved');
    if (!section) return;

    const reduced = prefersReducedMotion();
    const mobile = isMobile();

    const videoRoot = qs('.loved-disc-media .video-block', section);
    if (videoRoot) {
        const video = qs('.video-block-video', videoRoot);
        video.src = video.dataset.src;
        video.poster = video.dataset.poster;
        new VideoBlock(videoRoot, { mode: 'inview' });
    }

    const homeEl = qs('.loved-disc-row', section);
    const discEl = qs('.loved-disc', section);
    const band = qs('.loved-band', section);
    const discMedia = qs('.loved-disc-media', section);
    const discImgs = qsa('.loved-disc-img', section);
    const activeLabel = qs('.loved-rating-active', section);
    const popEl = qs('.loved-disc-pop', section);
    const rows = qsa('.review-row', section);

    let active = null;

    function setActive(i) {
        if (active === i) return;
        active = i;

        discMedia?.classList.toggle('is-hidden', active !== null);
        discImgs.forEach((img, idx) => img.classList.toggle('is-active', idx === active));
        if (activeLabel) {
            activeLabel.textContent =
                active !== null ? (rows[active]?.dataset.name ?? '') : 'Happenstance in the wild';
        }

        if (!reduced && popEl) {
            gsap.fromTo(popEl, { scale: 1.08 }, { scale: 1, duration: 0.6, ease: 'power3.out' });
        }
    }

    // Cursor-chasing disc across the header band.
    if (!mobile && !reduced && band && homeEl && discEl) {
        band.addEventListener('mousemove', (e) => {
            const rect = homeEl.getBoundingClientRect();
            const x = clamp(e.clientX - (rect.left + rect.width / 2), -260, 260);
            const y = clamp(e.clientY - (rect.top + rect.height / 2), -70, 120);
            gsap.to(discEl, { x, y, duration: 0.7, ease: 'power3.out' });
        });
        band.addEventListener('mouseleave', () => {
            gsap.to(discEl, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.5)' });
        });
    }

    // Scroll-linked "which review is active" — the row crossing the
    // viewport's vertical centre wins.
    if (rows.length) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const i = rows.indexOf(entry.target);
                        if (i !== -1) setActive(i);
                    }
                });
            },
            { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
        );
        rows.forEach((row) => io.observe(row));
    }

    rows.forEach((row, i) => {
        row.addEventListener('mouseenter', () => setActive(i));
        row.addEventListener('focus', () => setActive(i));
    });

    // Review rows reveal (mirrors useGsapReveal: childSelector '.review-row').
    if (reduced) {
        gsap.set(rows, { opacity: 1, y: 0 });
    } else {
        gsap.from(rows, {
            y: 24,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 80%' },
        });
    }
}
