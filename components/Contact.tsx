import { ArrowUpRight, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section className="contact wrap" id="contact">
      <div>
        <div className="eyebrow">Get in touch</div>
        <h2>
          {"Let's build"}
          <br />
          {"what's next."}
        </h2>
        <p>Let’s discuss your website, frontend development or CMS project.</p>
        <div className="contact-meta">
          <Linkedin />
          <span>Project enquiries &amp; professional connections</span>
        </div>
        <a
          className="cta"
          href="https://www.linkedin.com/in/muhammad-saad-salman-69ad/"
          rel="noopener"
          target="_blank"
        >
          Connect on LinkedIn <ArrowUpRight />
        </a>
        <a className="text-link" href="mailto:saadshykh69@gmail.com">
          Get in touch <ArrowUpRight />
        </a>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="contact portrait"
        loading="lazy"
        src="/images/contact.webp"
        width={1448}
        height={1086}
      />
      <p style={{ fontSize: 12, opacity: 0.75, margin: '12px 0' }}>
        Portfolio imagery is AI-generated for illustrative purposes.
      </p>
    </section>
  );
}
