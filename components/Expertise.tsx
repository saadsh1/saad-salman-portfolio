'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ITEMS = [
  {
    title: 'Frontend development',
    desc: 'Building responsive interfaces and reusable components with React, Next.js, JavaScript and modern CSS.',
    img: '/images/expertise-frontend.webp?v=2',
    alt: 'frontend development',
  },
  {
    title: 'CMS development',
    desc: 'Developing and customizing WordPress and Elementor websites, Shopify storefronts and Wix sites to fit different content and business needs.',
    img: '/images/expertise-cms.webp?v=2',
    alt: 'cms development',
  },
  {
    title: 'UI/UX design',
    desc: 'Translating Figma layouts into clear, responsive interfaces with consistent typography, spacing and reusable components.',
    img: '/images/expertise-uiux.webp?v=2',
    alt: 'ui ux design',
  },
  {
    title: 'Web performance & SEO',
    desc: 'Improving image delivery, loading performance, Core Web Vitals, on-page SEO and cross-browser behaviour.',
    img: '/images/expertise-performance.webp?v=2',
    alt: 'performance seo',
  },
  {
    title: 'E-commerce development',
    desc: 'Creating responsive storefronts with clear product pages, collections and smooth browsing experiences.',
    img: '/images/expertise-ecommerce.webp?v=2',
    alt: 'E-commerce development',
  },
];

export default function Expertise() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<(HTMLDivElement | null)[]>([]);
  const currentRef = useRef(0);
  const stepRef = useRef(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const pinRef = useRef<ScrollTrigger | null>(null);

  const paint = (step: number) => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    stepRef.current = step;
    const radius = orbit.clientWidth * 0.32;
    orbRefs.current.forEach((el, i) => {
      if (!el) return;
      const angle = (i - step) * ((2 * Math.PI) / 5) - Math.PI / 2 + 0.32;
      const active = Math.max(0, 1 - Math.abs(i - step));
      const scale = 0.72 + 0.4 * active;
      el.style.transform = `translate(-50%,-50%) translate(${Math.cos(angle) * radius}px,${Math.sin(angle) * radius}px) scale(${scale})`;
      el.style.opacity = String(0.32 + 0.68 * active);
      el.style.filter = `blur(${3 * (1 - active)}px)`;
      el.style.zIndex = active > 0.5 ? '3' : '1';
    });
  };

  const position = (n: number, animate: boolean) => {
    tweenRef.current?.kill();
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const state = { step: stepRef.current };
      tweenRef.current = gsap.to(state, {
        step: n,
        duration: 0.85,
        ease: 'power2.inOut',
        onUpdate: () => paint(state.step),
        onComplete: () => paint(n),
      });
    } else {
      paint(n);
    }
  };

  const setStep = (n: number) => {
    currentRef.current = n;
    setCurrent(n);
    position(n, true);
  };

  useEffect(() => {
    position(0, false);
    const onResize = () => position(currentRef.current, false);
    addEventListener('resize', onResize);

    let mm: gsap.MatchMedia | undefined;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.registerPlugin(ScrollTrigger);
      mm = gsap.matchMedia();

      // Desktop: pin the section and scrub through all five expertise steps.
      mm.add('(min-width: 901px)', () => {
        pinRef.current = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1800',
          pin: true,
          scrub: 1,
          onUpdate: (s) => {
            const n = Math.min(4, Math.floor(s.progress * 5));
            if (n !== currentRef.current) setStep(n);
          },
        });
        return () => {
          pinRef.current = null;
        };
      });

      // Mobile/tablet: use the same pinned, scroll-scrubbed experience as desktop.
      // The responsive CSS keeps the content in a single-column viewport layout.
      mm.add('(max-width: 900px)', () => {
        pinRef.current = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1600',
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const n = Math.min(4, Math.floor(s.progress * 5));
            if (n !== currentRef.current) setStep(n);
          },
        });
        return () => {
          pinRef.current = null;
        };
      });
    }

    return () => {
      removeEventListener('resize', onResize);
      tweenRef.current?.kill();
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onStepClick = (n: number) => {
    const pin = pinRef.current;
    if (pin) {
      scrollTo({
        top: pin.start + (pin.end - pin.start) * ((n + 0.2) / 5),
        behavior: 'smooth',
      });
    } else {
      setStep(n);
    }
  };

  const item = ITEMS[current];

  return (
    <section className="expert" id="expertise" ref={sectionRef}>
      <div className="expert-stage">
        <div className="expert-info">
          <div className="eyebrow">Areas of expertise</div>
          <h2>Development in motion.</h2>
          <h3 id="expert-title">{item.title}</h3>
          <p id="expert-desc">{item.desc}</p>
          <div className="steps">
            {ITEMS.map((it, i) => (
              <button
                key={it.title}
                type="button"
                aria-label={`Expertise ${i + 1}`}
                title={`Expertise ${i + 1}`}
                data-step={i}
                className={i === current ? 'active' : ''}
                onClick={() => onStepClick(i)}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
        <div className="orbit" ref={orbitRef}>
          <div className="ring" />
          <div className="orbit-center" id="orbit-num">
            {String(current + 1).padStart(2, '0')}
          </div>
          <div className="wheel">
            {ITEMS.map((it, i) => (
              <div
                key={it.title}
                className="orb"
                data-orb={i}
                ref={(el) => {
                  orbRefs.current[i] = el;
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={it.alt} src={it.img} width={1448} height={1086} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
