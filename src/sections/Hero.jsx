import { links, profileFacts } from "../data/profile";
import { asset } from "../utils/asset";


export function Hero() {
  return (
    <>
      <section className="hero section-frame" id="home" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Data Science · ML Systems · Data-Intensive Engineering
          </p>
          <h1 id="hero-title">
            Ruochen
            <br />
            Feng
          </h1>
          <p className="hero-lede">
            I turn models, evaluation, and data pipelines into systems that people can inspect,
            trust, and use.
          </p>
          <p className="hero-context">
            My work spans forecasting at Google Maps, retrieval-grounded biomedical evidence,
            and GPU-backed research software at Columbia. M.S. Data Science, Dec 2026.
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
