import { links, profileFacts } from "../data/profile";
import { asset } from "../utils/asset";


export function Hero() {
  return (
    <>
      <section className="hero section-frame" id="home" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Former Google Maps Data Scientist Intern
          </p>
          <h1 id="hero-title">
            Ruochen
            <br />
            Feng
          </h1>
          <p className="hero-lede">
            I work across data science and engineering, with a focus on forecasting, applied
            machine learning, and the software around models.
          </p>
          <p className="hero-context">
            At Google Maps, I built weather-aware demand models and automated diagnostics. At
            Columbia, I develop biomedical evidence and image-analysis tools. M.S. Data Science,
            Dec 2026.
          </p>
          <div className="hero-actions" aria-label="Primary links">
            <a className="button primary" href="#work">
              Selected work
            </a>
            <a className="button secondary" href="/resume">
              Resume
            </a>
            <a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <img
          className="hero-portrait"
          src={asset("feng-portrait.webp")}
          alt="Ruochen Feng"
          width="300"
          height="390"
          fetchPriority="high"
        />
        <a className="hero-next" href="#experience">
          Experience <span aria-hidden="true">↓</span>
        </a>
      </section>
      <section className="profile-strip" aria-label="Profile at a glance">
        <div className="profile-strip-inner">
          {profileFacts.map(([label, value]) => (
            <div className="profile-fact" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
