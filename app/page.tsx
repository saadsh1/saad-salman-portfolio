import { ArrowUpRight } from 'lucide-react';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Expertise from '@/components/Expertise';
import Experience from '@/components/Experience';
import Quote from '@/components/Quote';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollEffects from '@/components/behaviors/ScrollEffects';
import HeadingReveal from '@/components/behaviors/HeadingReveal';
import CareerStack from '@/components/behaviors/CareerStack';

export default function Page() {
  return (
    <>
      <div className="progress" />
      <Hero />
      <Ticker />
      <section id="projects" className="wrap" aria-labelledby="projects-title">
        <div className="eyebrow">Independent concept projects</div>
        <h2 id="projects-title">Selected work.</h2>
        <p style={{maxWidth:680,margin:'24px 0 48px'}}>A collection of AI-assisted web experiences built using Claude and Codex, exploring e-commerce, hospitality and business websites.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 340px),1fr))',gap:24}}>
          {[["Al Musheer","Fashion storefront","https://musheer-two.vercel.app/"],["Velocity Wear","Sportswear storefront","https://velocity-wear-five.vercel.app/"],["Crusté","Artisan bakery","https://cruste.vercel.app/"],["EMBER","Fine dining","https://ember-steakhouse-official.vercel.app/"],["Apex Roofing","Home services","https://apex-roofing-official.vercel.app/"]].map(([name,category,url],i)=>(
            <article key={url} style={{border:'1px solid #d7dcd7',borderRadius:12,overflow:'hidden',background:'#fff'}}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} live website`} style={{display:'block',background:'#0c2224',color:'#bce89b',padding:'32px 24px',minHeight:150}}>
                <span style={{fontSize:12,letterSpacing:2}}>PROJECT {String(i+1).padStart(2,'0')} / LIVE DEMO</span>
                <h3 style={{fontSize:'clamp(36px,5vw,70px)',lineHeight:1.1,marginTop:20}}>{name} ↗</h3>
              </a>
              <div style={{padding:24}}>
                <p>{category}</p>
                <div style={{fontSize:13,margin:'12px 0 22px',color:'#086c50'}}>AI-assisted development · Concept project</div>
                <a className="cta project-cta" href={url} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Expertise />
      <Experience />
      <Quote />
      <Faq />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      {/* Behaviour-only client components (no markup). Keep them last so
          ScrollTrigger instances are created after the pinned sections. */}
      <ScrollEffects />
      <HeadingReveal />
      <CareerStack />
    </>
  );
}
