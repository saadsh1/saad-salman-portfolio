'use client';

import { useEffect } from 'react';

/**
 * Scroll-linked left-to-right fill on large headings.
 * Adds/removes the `.heading-reveal` class (styled in globals.css).
 */
export default function HeadingReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heads = Array.from(
      document.querySelectorAll<HTMLElement>('h1,h2,.career h3,.footer-grid h3,.footer-name')
    );
    heads.forEach((el) => {
      const ink = getComputedStyle(el).color;
      el.style.setProperty('--heading-ink', ink);
      el.style.setProperty('--heading-muted', '#c4c9c8');
      el.classList.add('heading-reveal');
    });

    const paint = () => {
      heads.forEach((el) => {
        const r = el.getBoundingClientRect();
        let p = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (innerHeight * 0.45)));
        if (el.closest('.career')) p = 1;
        if (el.classList.contains('footer-name')) {
          const remaining = Math.max(
            0,
            document.documentElement.scrollHeight - innerHeight - scrollY
          );
          const travel = Math.min(
            innerHeight * 0.45,
            Math.max(1, innerHeight * 0.85 - r.top + remaining)
          );
          p = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / travel));
          if (remaining <= 2) p = 1;
        }
        el.style.setProperty('--fill', `${50 + 50 * p}%`);
      });
    };

    let pending = false;
    const update = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        paint();
        pending = false;
      });
    };

    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    paint();

    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
      heads.forEach((el) => {
        el.classList.remove('heading-reveal');
        el.style.removeProperty('--heading-ink');
        el.style.removeProperty('--heading-muted');
        el.style.removeProperty('--fill');
      });
    };
  }, []);

  return null;
}
