import { SectionHeading } from "../components/SectionHeading";
import { publications } from "../data/publications";
import { asset } from "../utils/asset";


export function Research() {
  return (
    <section className="research-section section-band" id="research">
      <div className="section-frame">
        <SectionHeading
          index="03"
          kicker="Research"
          title="Research and publications."
          description="Published work and current biomedical research, with unpublished material kept private until the lab authorizes release."
        />

        <div className="research-boundary" aria-label="Unpublished research availability">
          <p className="section-kicker">Reya Lab research</p>
          <h3>Biomedical evidence systems and histopathology tooling</h3>
          <p>
            I have worked on literature triage, GPU-backed image modeling, nuclear segmentation,
            and browser-based spatial QA. Research code, data, images, model outputs, weights, and
            unpublished results are private pending publication. The portfolio uses synthetic
            demos and independently licensed reference images where a visual example is useful.
          </p>
        </div>

        <div className="research-layout">
          <div className="publication-list">
            {publications.map((paper) => (
              <article className="publication" key={paper.title}>
                <p>{paper.type}</p>
                <h3>{paper.title}</h3>
                <span>{paper.authors}</span>
                <div>
                  <small>{paper.venue}</small>
                  <a href={paper.link} target="_blank" rel="noopener noreferrer">
                    Read paper <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <figure className="research-moment">
            <img
              src={asset("research-impact-day-poster.jpg")}
              alt="Ruochen Feng presenting malaria vaccination modeling research at IHMPE Research and Impact Day"
              loading="lazy"
            />
            <figcaption>
              <span>IHMPE Research and Impact Day 2025</span>
              Poster presentation on mathematical modeling for malaria vaccination rollout in
              Cameroon.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
