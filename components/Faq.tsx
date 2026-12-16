const FAQS = [
  [
    'What kind of websites do you develop?',
    'I build business websites, e-commerce stores and custom frontend experiences. My work includes company websites, restaurant and hospitality websites, online stores, real estate websites and healthcare websites.',
  ],
  [
    'Which technologies and platforms do you work with?',
    'My work spans WordPress and Elementor, Shopify, Wix, React and Next.js. I also use HTML, CSS, JavaScript, TypeScript and REST APIs as part of website development.',
  ],
  [
    'Do you develop e-commerce websites?',
    'Yes. I work on e-commerce experiences including storefront layouts, product presentation, collections and responsive shopping interfaces across CMS and custom website projects.',
  ],
  [
    'Can you convert Figma designs into websites?',
    'Yes. I can translate Figma layouts into responsive website sections and reusable interface components, while paying attention to typography, spacing, visual consistency and usability.',
  ],
  [
    'How do you approach website performance?',
    'I look at image optimization, loading behaviour, responsive implementation, code structure and Core Web Vitals. I also check the experience across different screen sizes and browsers.',
  ],
  [
    'What kind of projects have you worked on?',
    'My portfolio includes projects across home services, fashion, food and hospitality, real estate, furniture, fragrance, automotive services and healthcare. You can explore the selected work section to see the live websites.',
  ],
  [
    'How can we discuss a project or opportunity?',
    'Connect with me on LinkedIn or email me with a short overview of the role, project requirements and timeline. I will review the details and get back to you.',
  ],
];

export default function Faq() {
  return (
    <section className="faq wrap" id="faq">
      <div className="sticky">
        <div className="eyebrow">Frequently asked questions</div>
        <h2>Frequently asked questions.</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="faq portrait"
          className="faq-portrait"
          src="/images/faq-portrait.webp"
          width={1448}
          height={1086}
        />
      </div>
      <div>
        {FAQS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
