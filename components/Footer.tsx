export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <a className="footer-logo" href="#home">
            SAAD SALMAN.
          </a>
          <div className="eyebrow">{"Let's move forward"}</div>
          <h3>Building digital experiences that work.</h3>
          <p>Frontend development, CMS solutions and e-commerce experiences.</p>
        </div>
        <div className="footer-links">
          <small>Explore</small>
          <a href="#home">Home</a>
          <a href="#projects">Selected work</a>
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#faq">FAQs</a>
        </div>
        <div className="footer-links">
          <small>Connect</small>
          <a
            href="https://www.linkedin.com/in/muhammad-saad-salman-69ad/"
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="footer-name">MUHAMMAD SAAD SALMAN.</div>
      <div className="fine">
        <span>© 2026 Muhammad Saad Salman. All rights reserved.</span>
      </div>
    </footer>
  );
}
