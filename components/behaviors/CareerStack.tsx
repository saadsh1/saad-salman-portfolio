'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Sticky stacked career cards.
 * CSS (globals.css, `.sticky-stack`) makes every card `position: sticky`,
 * so each new card slides up and covers the previous one while scrolling.
 * This adds the motion: each card's text rises in as the card arrives.
 */
export default function CareerStack() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray<HTMLElement>('.sticky-stack .career');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        // Reveal: each card rises + fades in as it enters.
        gsap.fromTo(
          card.querySelectorAll('.career-copy > *'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 75%', once: true },
          }
        );

      });
    });

    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);

    return () => {
      removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
