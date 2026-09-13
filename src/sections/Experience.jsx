import { SectionHeading } from "../components/SectionHeading";
import { experiences } from "../data/experience";


export function Experience() {
  const [google, ...earlier] = experiences;

  return (
    <section className="experience-section section-band" id="experience">
      <div className="section-frame">
        <SectionHeading
          index="01"
          kicker="Experience"
          title="Modeling, evaluation, and delivery."
          description="Forecasting at Google Maps, biomedical research at Columbia, and earlier work in data engineering and risk analytics."
        />

        <article className="google-feature">
          <div className="experience-meta">
            <p>{google.label}</p>
            <span>{google.period}</span>
            <span>{google.location}</span>
          </div>
          <div className="google-main">
            <p className="google-wordmark">Google Maps</p>
            <h3>{google.role}</h3>
            <p className="google-summary">{google.summary}</p>
            <ul>
              {google.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="tag-row">
              {google.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </article>

        <div className="experience-list">
          {earlier.map((item) => (
            <article className="experience-item" key={`${item.company}-${item.role}`}>
              <div className="experience-date">
                <span>{item.period}</span>
                <small>{item.location}</small>
              </div>
              <div>
                <p className="experience-company">{item.company}</p>
                <h3>{item.role}</h3>
              </div>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
