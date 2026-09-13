import { ProjectLinks } from "../components/ProjectDialog";
import { SectionHeading } from "../components/SectionHeading";
import { projects } from "../data/projects";


export function SelectedWork({ openProject }) {
  return (
    <section className="work-section section-band" id="work">
      <div className="section-frame">
        <SectionHeading
          index="02"
          kicker="Selected work"
          title="Selected systems and analyses."
          description="Four projects that show how I work: retrieve evidence, test assumptions, preserve provenance, and build interfaces people can inspect."
        />
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectRow
              index={index}
              key={project.slug}
              project={project}
              onOpen={() => openProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ index, project, onOpen }) {
  return (
    <article className={`project-row ${index % 2 ? "project-row-reverse" : ""}`}>
      <div className="project-visual">
        <button
          className="project-media"
          onClick={onOpen}
          type="button"
          aria-label={`Open ${project.title} case study`}
        >
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
          <span>Open case study</span>
        </button>
        {project.imageCredit ? <p className="asset-credit">{project.imageCredit}</p> : null}
      </div>
      <div className="project-copy">
        <p className="project-index">
          {String(index + 1).padStart(2, "0")} <span>{project.label}</span>
        </p>
        <h3>{project.title}</h3>
        <p className="project-deck">{project.deck}</p>
        <div className="project-metrics" aria-label={`${project.title} evidence`}>
          {project.metrics.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-actions">
          <button className="button primary" type="button" onClick={onOpen}>
            Case details
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
