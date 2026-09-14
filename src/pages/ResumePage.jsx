import { SiteHeader } from "../components/SiteHeader";
import { links } from "../data/profile";


export function ResumePage() {
  return (
    <div className="site-shell resume-page-shell">
      <SiteHeader compact />
      <main className="resume-page section-frame">
        <header>
          <p className="section-kicker">Resume</p>
          <h1>Data Science, Applied ML, and Data-Intensive Engineering.</h1>
          <p>
            Two focused versions of the same background, organized for different recruiter screens.
            Both center on reliable systems, measurable evaluation, and defensible technical work.
          </p>
        </header>
        <section className="resume-options" aria-label="Resume downloads">
          <article>
            <div>
              <span>Data Science / Applied ML</span>
              <h2>Modeling, evaluation, and data systems</h2>
              <p>Forecasting, experimentation, model evaluation, data engineering, and applied ML.</p>
            </div>
            <a className="button primary" href={links.resumes.dataScience} target="_blank" rel="noopener noreferrer">
              Open DS resume
            </a>
          </article>
          <article>
            <div>
              <span>Software Engineering / ML Systems</span>
              <h2>Backend, pipelines, and research software</h2>
              <p>Data-intensive services, ML workflows, backend engineering, and system reliability.</p>
            </div>
            <a
              className="button secondary"
              href={links.resumes.softwareEngineering}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open SWE resume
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
