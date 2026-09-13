import { SiteHeader } from "../components/SiteHeader";
import { links } from "../data/profile";


export function ResumePage() {
  return (
    <div className="site-shell resume-page-shell">
      <SiteHeader compact />
      <main className="resume-page section-frame">
        <header>
          <p className="section-kicker">Resume</p>
          <h1>Data Science and Applied ML.</h1>
          <p>
            One resume, centered on statistical modeling, evaluation, data systems, and applied
            machine learning.
          </p>
        </header>
        <section className="resume-options" aria-label="Resume downloads">
          <article>
            <div>
              <span>Primary</span>
              <h2>Ruochen Feng</h2>
              <p>Forecasting, experimentation, model evaluation, data engineering, and applied ML.</p>
            </div>
            <a className="button primary" href={links.resumes.dataScience} target="_blank" rel="noopener noreferrer">
              Open PDF
            </a>
          </article>
        </section>
        <a className="resume-back" href="/">
          <span aria-hidden="true">←</span> Back to portfolio
        </a>
      </main>
    </div>
  );
}
