import { qs, isMobile } from './utils.js';
import { VideoBlock } from './video.js';

/** Ambient video wash behind the final CTA. Mirrors FinalCTA.tsx. */
export function initCta() {
    const root = qs('.cta-media .video-block');
    if (!root) return;
    const video = qs('.video-block-video', root);
    video.src = video.dataset[isMobile() ? 'srcMobile' : 'src'];
    video.poster = video.dataset[isMobile() ? 'posterMobile' : 'poster'];
    new VideoBlock(root, { mode: 'autoplay' });
}
