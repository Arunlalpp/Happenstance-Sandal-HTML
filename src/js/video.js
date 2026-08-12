import { gsap, ScrollTrigger } from './scroll.js';
import { clamp, prefersReducedMotion } from './utils.js';

/**
 * Reusable, performance-minded video block (mirrors components/ui/VideoSection.tsx):
 *  - IntersectionObserver play/pause for 'inview' mode
 *  - immediate muted loop for 'autoplay' mode
 *  - smooth fade-in once the wrapper nears the viewport
 *  - poster stays visible until the video actually has data
 */
export class VideoBlock {
    constructor(root, { mode = 'inview' } = {}) {
        this.root = root;
        this.video = root.querySelector('.video-block-video');
        this.mode = mode;
        this.reduced = prefersReducedMotion();

        const posterEl = root.querySelector('.video-block-poster');
        if (posterEl && this.video?.poster) {
            posterEl.style.backgroundImage = `url(${this.video.poster})`;
        }

        if (!this.reduced) {
            gsap.fromTo(
                root,
                { opacity: 0, scale: 0.96, filter: 'blur(12px)' },
                {
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: root, start: 'top 85%' },
                },
            );
        } else {
            gsap.set(root, { opacity: 1, scale: 1, filter: 'blur(0px)' });
        }

        const markReady = () => root.classList.add('is-ready');
        this.video?.addEventListener('loadeddata', markReady, { once: true });
        this.video?.addEventListener('playing', markReady, { once: true });

        if (!this.video) return;

        if (mode === 'autoplay') {
            this.video.play().catch(() => {});
            return;
        }

        this.io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) this.video.play().catch(() => {});
                else this.video.pause();
            },
            { threshold: 0.5 },
        );
        this.io.observe(this.video);
    }
}

/**
 * Scroll-controlled video playback (mirrors hooks/useScrollScrub.ts).
 *
 * A ScrollTrigger measures progress across `trigger`; a gsap.ticker loop
 * eases the video's currentTime toward progress*duration so seeking feels
 * smooth rather than jumpy. Requires an all-keyframe encode for instant
 * seeks — a normal GOP structure makes arbitrary seeks decode-heavy and the
 * scrub stutters.
 */
export function createScrollScrub({ trigger, video, ease = 0.12, enabled = true, onProgress }) {
    if (!video || !trigger || !enabled) return null;

    let progress = 0;
    let current = 0;
    let seeking = false;
    let seekStart = 0;
    let ready = false;

    const onMeta = () => {
        ready = Number.isFinite(video.duration) && video.duration > 0;
        current = 0;
        seeking = false;
        try {
            // iOS Safari won't reliably decode/paint frames from currentTime
            // seeks on a video that has never played — prime the decoder with
            // a real (muted, so gesture-free) play, then pause immediately.
            const playPromise = video.play();
            const settle = () => {
                video.pause();
                video.currentTime = 0;
            };
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(settle).catch(settle);
            } else {
                settle();
            }
        } catch {
            /* noop */
        }
    };
    if (video.readyState >= 1 && video.duration) onMeta();
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('loadeddata', onMeta);

    const onSeeked = () => {
        seeking = false;
    };
    video.addEventListener('seeked', onSeeked);

    const st = ScrollTrigger.create({
        trigger,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
            progress = clamp(self.progress);
        },
    });

    const tick = () => {
        onProgress?.(progress);

        if (!ready || !Number.isFinite(video.duration)) return;

        const target = progress * video.duration;
        current += (target - current) * ease;
        if (Math.abs(target - current) < 0.004) current = target;

        if (seeking && performance.now() - seekStart > 120) seeking = false;

        if (!seeking && video.readyState >= 2 && Math.abs(video.currentTime - current) > 0.01) {
            seeking = true;
            seekStart = performance.now();
            try {
                video.currentTime = current;
            } catch {
                seeking = false;
            }
        }
    };

    gsap.ticker.add(tick);

    return () => {
        gsap.ticker.remove(tick);
        st.kill();
        video.removeEventListener('loadedmetadata', onMeta);
        video.removeEventListener('loadeddata', onMeta);
        video.removeEventListener('seeked', onSeeked);
    };
}
