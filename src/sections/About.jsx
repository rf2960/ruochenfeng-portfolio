import { SectionHeading } from "../components/SectionHeading";
import { capabilities } from "../data/profile";


export function About() {
  return (
    <section className="about-section section-band" id="education">
      <div className="section-frame">
        <SectionHeading
          index="04"
          kicker="About"
          title="A statistical foundation, with an engineer's bias toward implementation."
          description="I am completing an M.S. in Data Science at Columbia and looking for early-career work where data-intensive systems, rigorous evaluation, and applied ML meet."
        />

        <div className="about-grid">
          <div className="education">
            <p className="section-kicker">Education</p>
            <article>
              <span>Expected Dec 2026</span>
              <h3>Columbia University</h3>
              <p>M.S. in Data Science · GPA 3.7 / 4.0</p>
            </article>
            <article>
              <span>2021 - 2025</span>
              <h3>University of Toronto</h3>
              <p>
                H.B.Sc. with High Distinction · Mathematics and Statistics double major · Computer
                Science minor · GPA 3.9 / 4.0
              </p>
            </article>
          </div>

          <div className="capabilities">
            <p className="section-kicker">Technical focus</p>
            {capabilities.map((capability) => (
              <article key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="engineering-approach">
          <div className="approach-intro">
            <p className="section-kicker">Working method</p>
            <h3>How I move from a model to a dependable tool.</h3>
          </div>
          <ol>
            <li>
              <span>01</span>
              <strong>Make the baseline explicit</strong>
              <p>Start with data contracts, validation, and a benchmark that is easy to challenge.</p>
            </li>
            <li>
              <span>02</span>
              <strong>Inspect failure by slice</strong>
              <p>Evaluate across time, geography, cohort, or source group instead of one aggregate score.</p>
            </li>
            <li>
              <span>03</span>
              <strong>Ship evidence with output</strong>
              <p>Monitoring, provenance, and review interfaces are part of the system design.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
