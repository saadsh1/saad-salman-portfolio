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
        <p>Have a website project, an opportunity or an idea worth building? Let's connect and discuss the next step.</p>
        <div className="contact-meta">
          <Linkedin />
          <span>Project enquiries &amp; professional connections</span>
        </div>
        <a
          className="cta"
          href="https://www.linkedin.com/in/muhammad-saad-salman-69ad/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Connect on LinkedIn <ArrowUpRight />
        </a>
        <a className="text-link" href="mailto:saadshykh69@gmail.com">
          Email me <ArrowUpRight />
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
    </section>
  );
}
