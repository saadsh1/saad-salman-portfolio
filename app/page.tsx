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
