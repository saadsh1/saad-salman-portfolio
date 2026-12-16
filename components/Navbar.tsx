'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const mq = matchMedia('(min-width:901px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <nav>
      <a className="brand" href="#home">
        SAAD SALMAN.
      </a>
      <div className="links">
        <a href="#expertise">Expertise</a>
        <a href="#experience">Experience</a>
        <a href="#faq">
          FAQ<span className="faq-suffix">{"'s"}</span>
        </a>
      </div>
      <a
        className="cta nav-cta"
        href="https://www.linkedin.com/in/muhammad-saad-salman-69ad/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with Saad Salman on LinkedIn (opens in a new tab)"
      >
        Let&apos;s connect <ArrowUpRight />
      </a>
      <button
        type="button"
        className="burger"
        id="burger"
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobile-menu">
        <a href="#expertise" onClick={close}>Expertise</a>
        <a href="#experience" onClick={close}>Experience</a>
        <a href="#faq" onClick={close}>FAQs</a>
        <a href="#contact" onClick={close}>Contact</a>
      </div>
    </nav>
  );
}
