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
      <div className="contact-details"><div className="eyebrow">Direct contact</div><a href="mailto:saadshykh69@gmail.com">saadshykh69@gmail.com</a><a href="tel:+923244696948">+92 324 4696948</a><p>Lahore, Pakistan</p></div>
      
    </section>
  );
}
