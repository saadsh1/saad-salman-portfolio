import { ArrowDownRight, Download } from 'lucide-react';
import Navbar from './Navbar';

export default function Hero() {
  return (
    <header className="hero" id="home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="hero banner"
        className="hero-img"
        src="/images/hero.webp"
        width={1672}
        height={941}
        fetchPriority="high"
      />
      <Navbar />
      <div className="hero-copy">
        <div className="eyebrow">CMS &amp; Frontend Developer</div>
        <h1>
          Muhammad Saad<span>Salman.</span>
        </h1>
        <p>
          Building responsive, high-performance websites with thoughtful design and modern development.
        </p>
        <div style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}}>
          <a className="cta" href="#experience">
            Explore my journey <ArrowDownRight />
          </a>
          <a className="cta" href="/SAAD%20SALMAN%20RESUME%20UPDATED.pdf" download="Muhammad-Saad-Salman-Resume.pdf">
            Download resume <Download />
          </a>
        </div>
      </div>
      <div className="hero-bottom">DISCOVER MORE ↓</div>
    </header>
  );
}
