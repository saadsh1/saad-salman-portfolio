'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Behaviour-only component: FAQ accordion animation, scroll progress bar,
 * and scroll-in reveals. Renders no markup.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ac = new AbortController();
    const { signal } = ac;

    // ---- FAQ accordion (smooth height animation) ----
    if (!reduce) {
      document.querySelectorAll<HTMLDetailsElement>('.faq details').forEach((d) => {
        const summary = d.querySelector('summary');
        if (!summary) return;
        summary.addEventListener(
          'click',
          (e) => {
            e.preventDefault();
            if (d.dataset.busy) return;
            const p = d.querySelector('p');
            if (!p) return;
            d.dataset.busy = '1';
            if (d.open) {
              gsap.to(p, {
                height: 0,
                opacity: 0,
                marginTop: 0,
                duration: 0.35,
                onComplete: () => {
                  d.open = false;
                  gsap.set(p, { clearProps: 'all' });
                  delete d.dataset.busy;
                },
              });
            } else {
              document.querySelectorAll<HTMLDetailsElement>('.faq details[open]').forEach((o) => {
                if (o !== d && !o.dataset.busy) {
                  (o.querySelector('summary') as HTMLElement | null)?.click();
                }
              });
              d.open = true;
              gsap.from(p, {
                height: 0,
                opacity: 0,
                marginTop: 0,
                duration: 0.5,
                ease: 'power2.out',
                onComplete: () => {
                  gsap.set(p, { clearProps: 'all' });
                  delete d.dataset.busy;
                },
              });
            }
          },
          { signal }
        );
      });
    }

    // ---- Scroll-driven reveals + progress bar ----
    let ctx: gsap.Context | undefined;
    if (!reduce) {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.from('.hero-copy > *', {
          y: 55,
          opacity: 0,
          stagger: 0.15,
          duration: 1.15,
          ease: 'power3.out',
        });

        const reveal = (el: Element) =>
          gsap.from(el, {
            y: 55,
            opacity: 0,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });

        document
          .querySelectorAll(
            '.journey-extra,.experience .eyebrow,.intro h2,.intro p,.faq .sticky > *, .faq details,.contact .eyebrow,.contact h2,.contact p,.contact .cta,.contact img,.footer-grid > div'
          )
          .forEach((el) => reveal(el));

        gsap.from('.quote-content > *', {
          y: 65,
          opacity: 0,
          stagger: 0.18,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.quote', start: 'top 85%', once: true },
        });

        gsap.from('.footer-name', {
          y: 65,
          opacity: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.footer-name', start: 'top 95%', once: true },
        });

        gsap.to('.progress', {
          width: '100%',
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 1.4 },
        });
      });
    }

    // Recalculate trigger positions once layout/fonts/images settle.
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    addEventListener('load', refresh, { signal });
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(raf);
      ac.abort();
      ctx?.revert();
    };
  }, []);

  return null;
}
