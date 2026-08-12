import { initScroll } from './scroll.js';
import { initPreloader } from './preloader.js';
import { initCustomCursor } from './cursor.js';
import { initNavbar } from './navbar.js';
import { initHero } from './hero.js';
import { initStory } from './story.js';
import { initScene } from './scene.js';
import { initFeatures } from './features.js';
import { initStats } from './stats.js';
import { initGallery } from './gallery.js';
import { initLoved } from './loved.js';
import { initPackaging } from './packaging.js';
import { initCta } from './cta.js';
import { initAnimatedText } from './animatedText.js';
import { initMagneticButtons } from './magnetic.js';
import { qs } from './utils.js';

function initFooterForm() {
    const form = qs('.footer-form');
    form?.addEventListener('submit', (e) => e.preventDefault());
}

function boot() {
    // All sections mount in parallel — each module's own hardcoded GSAP
    // `delay` is what choreographs it against the preloader's ~3.5s runtime,
    // not a sequential await (mirrors the React app: every component's
    // effect runs on mount regardless of the preloader's own timeline).
    initScroll();
    initPreloader();
    initCustomCursor();
    initNavbar();
    initHero();
    initStory();
    initScene();
    initFeatures();
    initStats();
    initGallery();
    initLoved();
    initPackaging();
    initCta();
    initAnimatedText();
    initMagneticButtons();
    initFooterForm();
}

document.addEventListener('DOMContentLoaded', boot);
