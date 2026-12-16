import Image from 'next/image';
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
      <main>
      <Hero />
      <Ticker />
      <section id="projects" className="wrap" aria-labelledby="projects-title">
        <style>{`@media (prefers-reduced-motion: no-preference){.project-preview:hover img,.project-preview:focus-visible img{transform:scale(1.035)}}`}</style>
        <div className="eyebrow">Frontend & CMS development</div>
        <h2 id="projects-title">Selected work.</h2>
        <p style={{maxWidth:680,margin:'24px 0 48px'}}>Selected websites across home services, fashion, food and hospitality, real estate, furniture, fragrance, automotive services and healthcare. Explore the live projects to see how I approach different industries, layouts and website requirements.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 340px),1fr))',gap:24,gridAutoRows:'1fr'}}>
          {[["Apex Roofing","Home services","https://apex-roofing-official.vercel.app/","apex.webp.png","Frontend","Corporate Website Development"],["Al Musheer","Fashion storefront","https://musheer-two.vercel.app/","al-musheer.webp.png","Frontend","E-commerce Development"],["Crusté","Artisan bakery","https://cruste.vercel.app/","cruste.webp.png","Frontend","Creative Website Development"],["Velocity Wear","Sportswear storefront","https://velocity-wear-five.vercel.app/","velocity.webp.png","Frontend","E-commerce Development"],["EMBER","Fine dining","https://ember-steakhouse-official.vercel.app/","ember.webp.png","Frontend","Restaurant Website Development"],["FP Global","Hospitality & Hotel Management","https://fpginvestment.vercel.app/","fpg.png","Frontend","Corporate Website Development"],["Meerab Properties","Real Estate","https://literary-blueviolet-sandpiper-82.hostingersite.com","meerab properties .png","WordPress","WordPress development"],["Furnishow","Furniture & E-commerce","https://tremendous-cornflowerblue-skunk-88.hostingersite.com","furnishow.png","WordPress","WordPress development"],["Auren","Fragrance & E-commerce","https://grateful-darkgoldenrod-cat-90.hostingersite.com","auren scents store.png","WordPress","WordPress development"],["Milk Bar","Bakery & E-commerce","https://plentiful-blue-emu-05.hostingersite.com","milkbar bakery.png","WordPress","WordPress development"],["Velora","Automotive Services","https://candid-khaki-octopus-03.hostingersite.com","velora car wash.png","WordPress","WordPress development"],["Dentify Dental","Healthcare & Dental Services","https://utmost-deepskyblue-locust-20.hostingersite.com","dentify dental.png","WordPress","WordPress development"]].map(([name,category,url,filename,stack,type],i)=>(
            <article key={url} style={{border:'1px solid #d7dcd7',borderRadius:12,overflow:'hidden',background:'#fff',display:'flex',flexDirection:'column',height:'100%'}}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} live website`} className="project-preview" style={{display:'block',position:'relative',overflow:'hidden',background:'#0c2224'}}>
                <Image src={`/images/${encodeURIComponent(filename)}`} alt={`${name} website homepage screenshot`} loading="lazy" sizes="(max-width: 480px) 88vw, (max-width: 850px) 84vw, (max-width: 1300px) 42vw, 28vw" width={1792} height={854} style={{width:'100%',height:'auto',aspectRatio:'2.05',objectFit:'contain',transition:'transform .6s cubic-bezier(.2,.8,.2,1)'}} />
                <span style={{position:"absolute",right:12,bottom:12,borderRadius:999,padding:"6px 12px",background:"rgba(12,34,36,.88)",color:"#fff",fontSize:12,fontWeight:600,lineHeight:1.2,border:"1px solid rgba(255,255,255,.35)",backdropFilter:"blur(8px)"}}>{stack}</span>
              </a>
              <div style={{padding:24,display:'flex',flexDirection:'column',flex:1,alignItems:'flex-start'}}>
                <span style={{fontSize:12,letterSpacing:2,color:"#086c50"}}>PROJECT {String(i+1).padStart(2,"0")}</span>
                <h3 style={{fontSize:"clamp(24px,2.7vw,42px)",lineHeight:1.1,margin:"10px 0",whiteSpace:'nowrap',letterSpacing:'-0.025em',maxWidth:'100%'}}>{name}</h3>
                <p>{category}</p>
                <div style={{fontSize:13,margin:'12px 0 22px',color:'#086c50'}}>{type}</div>
                <a className="cta project-cta" style={{marginTop:"auto"}} href={url} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight /></a>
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
      </main>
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
