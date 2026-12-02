'use client';

import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(scrollY > 30);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      aria-label="Back to top"
      id="back-top"
      type="button"
      className={visible ? 'visible' : ''}
      onClick={() =>
        scrollTo({
          top: 0,
          behavior: (matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth') as ScrollBehavior,
        })
      }
    >
      ↑
    </button>
  );
}
