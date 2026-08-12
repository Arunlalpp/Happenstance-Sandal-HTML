import { gsap } from './scroll.js';
import { qs, qsa } from './utils.js';

/** Mirrors components/layout/Navbar.tsx. */
export function initNavbar() {
    const header = qs('.navbar');
    const toggle = qs('.navbar-toggle');
    const menu = qs('.mobile-menu');
    const closeBtn = qs('.mobile-menu-close');
    const menuLinks = qsa('.mobile-menu-link');
    if (!header) return;

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    gsap.to(header, {
        y: 0,
        opacity: 1,
        delay: 2.6,
        duration: 0.8,
        ease: 'expo.out',
    });

    let isOpen = false;

    function openMenu() {
        isOpen = true;
        menu.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        gsap.fromTo(
            menuLinks,
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 },
        );
    }

    function closeMenu() {
        if (!isOpen) return;
        isOpen = false;
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    toggle?.addEventListener('click', () => (isOpen ? closeMenu() : openMenu()));
    closeBtn?.addEventListener('click', closeMenu);
    menuLinks.forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
}
