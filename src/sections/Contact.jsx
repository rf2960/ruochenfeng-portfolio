import { links } from "../data/profile";


export function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="section-frame contact-inner">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>Seeking 2027 full-time opportunities.</h2>
          <p>
            Seeking 2027 full-time roles in Data Science, ML Systems, and Data-Intensive Software
            Engineering. Graduating from Columbia in December 2026 and based in the New York metro
            area.
          </p>
        </div>
        <div className="contact-links">
          <a href={links.email}>rf2960@columbia.edu</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="/resume">Resume</a>
        </div>
      </div>
      <div className="footer-line section-frame">
        <span>Ruochen Feng · New York metro</span>
        <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
