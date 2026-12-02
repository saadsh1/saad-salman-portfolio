const FAQS = [
  [
    'What is your professional focus?',
    'I specialise in CMS and frontend development, building responsive, high-performance websites that look great and work smoothly on every device. I care about clean structure, fast load times and interfaces that are easy for both visitors and clients to use.',
  ],
  [
    'Which platforms do you work with?',
    'On the CMS side I work with WordPress, Shopify and Wix (including Wix Studio and Velo). For custom builds I use React and Next.js, and I have also developed themes for Odoo. I pick the platform that best fits the project, the budget and how the client wants to manage content.',
  ],
  [
    'How do you turn designs into websites?',
    'I start from the Figma layout and break it into reusable components and sections, so the site stays consistent and easy to update. Every section is built mobile-first and tested across screen sizes and browsers, keeping spacing, typography and interactions true to the original design.',
  ],
  [
    'Do you work with e-commerce websites?',
    'Yes. My CMS work includes building and maintaining Shopify stores, from setting up product pages and collections to customising themes. I focus on clear product presentation, a smooth checkout path and fast-loading pages, because these directly affect sales.',
  ],
  [
    'How can we connect?',
    'The quickest way is WhatsApp or LinkedIn, and you can also reach me by email. Share a short overview of what you need and I will get back to you to discuss the next steps.',
  ],
  [
    'How do you optimize websites?',
    'I work on Core Web Vitals, image optimisation, lazy loading and code splitting to keep pages fast. Alongside performance, I handle on-page SEO basics such as clean headings, meta tags and semantic markup, and check cross-browser compatibility so the site performs well everywhere.',
  ],
  [
    'What is your design experience?',
    'I design in Figma, from wireframes and user flows to polished, responsive interfaces. I also build scalable design systems with consistent colours, typography and components, which makes development faster and keeps the product visually consistent as it grows.',
  ],
  [
    'What is your technical background?',
    'My core stack includes HTML, CSS, JavaScript, PHP, React, Next.js, REST APIs and Git. I have worked on SSR and SSG pages and API integrations, and my profile also includes Python, Django and Flutter, which helps me understand projects beyond the frontend.',
  ],
  [
    'What is your educational background?',
    'I completed a BS in Information Technology at The University of Lahore, and my Intermediate in Computer Science (ICS) at Government College University, Lahore. Alongside my studies I have kept building practical skills through real client and agency projects.',
  ],
  [
    'How can we discuss a project?',
    'Send me a message on WhatsApp, LinkedIn or email with your project goals, the pages or features you need, any design references and your timeline. I will review it and reply with a suggested approach and next steps.',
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
