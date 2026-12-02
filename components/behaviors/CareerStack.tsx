'use client';

import { useEffect } from 'react';

/**
 * Stacked, scroll-driven career cards (large + tall screens only).
 * Toggles `.stack-active` on `.career-stack`; CSS lives in globals.css.
 */
export default function CareerStack() {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>('.career-stack');
    const stage = stack?.querySelector<HTMLElement>('.career-stage');
    if (!stack || !stage) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('.career'));
    const mq = matchMedia(
      '(min-width:901px) and (min-height:761px) and (prefers-reduced-motion:no-preference)'
    );
    let pending = false;

    const paint = () => {
      pending = false;
      if (!mq.matches) return;
      const travel = stack.offsetHeight - stage.offsetHeight;
      const distance = Math.max(0, Math.min(travel, -stack.getBoundingClientRect().top));
      const unit = travel / 5;
      cards.forEach((c, i) => {
        const p = i === 0 ? 1 : Math.max(0, Math.min(1, (distance - (2 * i - 1) * unit) / unit));
        c.style.transform = `translateY(${(1 - p) * 100}%)`;
        c.style.visibility = p === 0 ? 'hidden' : 'visible';
        c.style.zIndex = String(i + 1);
      });
    };

    const update = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(paint);
      }
    };

    const setup = () => {
      stack.classList.toggle('stack-active', mq.matches);
      cards.forEach((c) => {
        c.style.transform = '';
        c.style.visibility = '';
        c.style.zIndex = '';
      });
      paint();
    };

    mq.addEventListener('change', setup);
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', setup);
    addEventListener('load', update);
    setup();

    return () => {
      mq.removeEventListener('change', setup);
      removeEventListener('scroll', update);
      removeEventListener('resize', setup);
      removeEventListener('load', update);
      stack.classList.remove('stack-active');
      cards.forEach((c) => {
        c.style.transform = '';
        c.style.visibility = '';
        c.style.zIndex = '';
      });
    };
  }, []);

  return null;
}
