import { gsap } from './scroll.js';
import { createScrollScrub } from './video.js';
import { qs, qsa, clamp, isMobile, prefersReducedMotion } from './utils.js';

/**
 * Pinned, scroll-scrubbed product film with 5 crossfading text beats.
 * Mirrors components/sections/ScrollStory.tsx, including its distinct
 * reduced-motion fallback (a separate, simpler static section).
 */
export function initScene() {
    const section = qs('.scene');
    if (!section) return;

    const reduced = prefersReducedMotion();
    const mobile = isMobile();

    if (reduced) {
        const video = qs('.scene-static .scene-video', section);
        if (video) {
            video.src = video.dataset[mobile ? 'srcMobile' : 'src'];
            video.loop = true;
            video.muted = true;
            video.play().catch(() => {});
        }
        return;
    }

    const pin = qs('.scene-pin', section);
    const video = qs('.scene-pin .scene-video', section);
    video.src = video.dataset[mobile ? 'srcMobile' : 'src'];

    const beats = qsa('.scene-beat', pin);
    const fill = qs('.scene-hud-fill', pin);
    const timecode = qs('.scene-hud-time', pin);

    const onProgress = (p) => {
        const t = clamp(p) * (beats.length - 1);
        const nearest = Math.round(t);

        beats.forEach((el, i) => {
            const o = i === nearest ? clamp(1 - Math.abs(t - i) / 0.35) : 0;
            el.style.opacity = String(o);
            el.style.transform = `translateY(${(1 - o) * 16}px)`;
            el.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
        });

        if (fill) fill.style.width = `${(p * 100).toFixed(2)}%`;
        if (timecode) {
            const dur = video?.duration ?? 0;
            timecode.textContent = `${(p * dur).toFixed(1)}s`;
        }
    };

    createScrollScrub({ trigger: section, video, onProgress });
}
