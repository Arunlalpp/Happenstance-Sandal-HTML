export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/** Linear interpolation. */
export const lerp = (a, b, t) => a + (b - a) * t;

/** Clamp a number between min and max. */
export const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max);

/** Map a value from one range to another. */
export const mapRange = (v, inMin, inMax, outMin, outMax) =>
    outMin + ((v - inMin) * (outMax - outMin)) / (inMax - inMin);

/** Returns true when the given media query matches, and stays in sync. */
export function watchMediaQuery(query, onChange) {
    const mq = window.matchMedia(query);
    onChange(mq.matches);
    mq.addEventListener('change', (e) => onChange(e.matches));
    return mq;
}

export const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

export const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function onIntersect(el, callback, options = {}) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => callback(entry, observer));
    }, options);
    observer.observe(el);
    return observer;
}
