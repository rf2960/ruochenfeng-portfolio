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
          description="Published quantitative work and current biomedical systems research, presented at the level appropriate for an active lab project."
        />

        <div className="research-boundary" aria-label="Unpublished research availability">
          <p className="section-kicker">Reya Lab research</p>
          <h3>Biomedical evidence and image-analysis systems</h3>
          <p>
            My current work covers literature review systems, GPU-backed H&E modeling, nuclear
            segmentation, and browser-based spatial inspection. The case study shows system design
            through licensed reference material and synthetic QA artifacts; study data and
            unpublished findings remain with the lab.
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
