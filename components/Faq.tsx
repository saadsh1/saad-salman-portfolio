const FAQS = [
  ['What is your professional focus?', 'CMS and frontend development, with a focus on responsive, high-performance websites.'],
  ['Which platforms do you work with?', 'WordPress, Shopify, Wix, React, Next.js and Odoo.'],
  ['How do you turn designs into websites?', 'I translate Figma layouts into reusable, responsive components and sections.'],
  ['Do you work with e-commerce websites?', 'My CMS experience includes building and maintaining Shopify websites.'],
  ['How can we connect?', 'You can reach me through LinkedIn or email.'],
  ['How do you optimize websites?', 'I work on Core Web Vitals, image optimization, lazy loading, code splitting and on-page SEO.'],
  ['What is your design experience?', 'I have worked with Figma, wireframes, user flows and scalable design systems.'],
  ['What is your technical background?', 'My experience includes HTML, CSS, JavaScript, PHP, React, Next.js, REST APIs and Git. My profile also lists Python, Django and Flutter.'],
  ['What is your educational background?', 'I completed BS Information Technology at The University of Lahore and Intermediate ICS at Government College University, Lahore.'],
  ['How can we discuss a project?', 'Send a message with your project requirements through LinkedIn or email.'],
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
