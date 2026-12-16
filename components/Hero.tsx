import Image from 'next/image';
import { ArrowDownRight, Download } from 'lucide-react';
import Navbar from './Navbar';

export default function Hero() {
  return (
    <header className="hero" id="home">
      <Image
        alt="hero banner"
        className="hero-img"
        src="/images/hero.webp"
        width={1672}
        height={941}
        priority
        sizes="100vw"
      />
      <Navbar />
      <div className="hero-copy">
        <div className="eyebrow">CMS &amp; Frontend Developer</div>
        <h1>
          Muhammad Saad<span>Salman.</span>
        </h1>
        <p>
          I build responsive websites, e-commerce experiences and modern web interfaces using WordPress, Shopify, React and Next.js.
        </p>
        <div style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}}>
          <a className="cta" href="#projects">
            Explore my work <ArrowDownRight />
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
