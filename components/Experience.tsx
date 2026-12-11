import type { CSSProperties } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const LINKEDIN = 'https://www.linkedin.com/in/muhammad-saad-salman-69ad/';

const CAREERS = [
  {
    tag: 'CMS Developer',
    company: 'PENAXIS',
    text: 'Developing responsive websites and custom web applications using React, Next.js, WordPress, Shopify and Wix, with a focus on seamless user experiences, scalable components and performance optimization.',
    tenure: 'Aug 2026 – Present',
    img: '/images/career-penaxis.webp',
    alt: 'Illustrative website design review',
  },
  {
    tag: 'Junior Frontend Developer',
    company: 'Axiom World',
    text: 'Developed React and Next.js interfaces, SSR and SSG pages, Odoo themes and REST API integrations.',
    tenure: 'Mar 2026 – Jun 2026',
    img: '/images/career-axiom.webp',
    alt: 'axiom world',
  },
  {
    tag: 'Wix Developer & UI/UX Designer',
    company: 'Wix Patriots Agency',
    text: 'Designed responsive interfaces in Figma and built websites in Wix Studio and Wix Editor, including Velo interactions and CMS collections.',
    tenure: 'Jul 2025 – Feb 2026',
    img: '/images/career-wix.webp',
    alt: 'wix patriots',
  },
];

export default function Experience() {
  return (
    <section className="experience wrap" id="experience">
      <div className="eyebrow">Professional journey</div>
      <div className="intro">
        <h2>
          Experience
          <br />
          In action.
        </h2>
        <div className="intro-copy">
          <p>
            From design systems to production websites, my experience connects creative design with reliable development.
          </p>
          <a className="cta" href="#career-start">
            Explore my journey <ArrowDownRight />
          </a>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Illustrative design presentation"
        className="journey-extra"
        loading="lazy"
        src="/images/journey.webp"
        width={1448}
        height={1086}
      />
      <div className="career-stack sticky-stack" id="career-start">
        <div className="career-stage">
          <div className="career-frame">
            {CAREERS.map((c, i) => (
              <article
                className="career"
                key={c.company}
                style={{ '--i': i } as CSSProperties}
              >
                <div className="career-copy">
                  <div className="tag">{c.tag}</div>
                  <h3>{c.company}</h3>
                  <p>{c.text}</p>
                  <p className="tenure">{c.tenure}</p>
                  <a
                    className="cta company-cta"
                    href={LINKEDIN}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View my profile <ArrowUpRight />
                  </a>
                </div>
                <div className="career-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={c.alt} loading="lazy" src={c.img} width={1448} height={1086} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
