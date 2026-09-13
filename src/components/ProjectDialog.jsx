import { useEffect, useRef } from "react";


const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function ProjectDialog({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = [...(panelRef.current?.querySelectorAll(focusableSelector) || [])];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="case-layer" role="dialog" aria-modal="true" aria-labelledby="case-title">
      <button className="case-backdrop" type="button" onClick={onClose} aria-label="Close case study" />
      <article className="case-panel" ref={panelRef}>
        <header className="case-header">
          <div>
            <p>{project.label}</p>
            <h2 id="case-title">{project.title}</h2>
          </div>
          <button
            className="case-close"
            type="button"
            onClick={onClose}
            ref={closeRef}
            aria-label="Close case study"
            title="Close"
          >
            ×
          </button>
        </header>
        <div className="case-hero">
          <div className="case-visual">
            <img src={project.image} alt={project.imageAlt} />
            {project.imageCredit ? (
              <p className="asset-credit">
                <a href={project.imageCreditUrl} target="_blank" rel="noopener noreferrer">
                  {project.imageCredit} <span aria-hidden="true">↗</span>
                </a>
              </p>
            ) : null}
          </div>
          <div>
            <p>{project.deck}</p>
            <div className="project-metrics">
              {project.metrics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <ProjectLinks project={project} buttonStyle />
          </div>
        </div>
        <div className="case-content">
          <section>
            <p className="section-kicker">Problem</p>
            <h3>What needed to change</h3>
            <p>{project.problem}</p>
          </section>
          <section>
            <p className="section-kicker">System</p>
            <h3>What I built</h3>
            <p>{project.built}</p>
          </section>
          <section className="case-wide">
            <p className="section-kicker">Technical decisions</p>
            <h3>Choices that shaped the work</h3>
            <ul>
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
          <section>
            <p className="section-kicker">Evaluation</p>
            <h3>What the evidence supports</h3>
            <p>{project.evaluation}</p>
          </section>
          <section className="case-limit">
            <p className="section-kicker">Availability</p>
            <h3>Public boundary</h3>
            <p>{project.availability}</p>
          </section>
        </div>
        {project.gallery.length ? (
          <div className="case-gallery">
            {project.gallery.map((image, index) => (
              <img
                src={image}
                alt={`${project.title} supporting artifact ${index + 1}`}
                loading="lazy"
                key={image}
              />
            ))}
          </div>
        ) : null}
      </article>
    </div>
  );
}

export function ProjectLinks({ project, buttonStyle = false }) {
  if (!project.repo && !project.artifact) return null;

  return (
    <div className="project-links">
      {project.repo ? (
        <a
          className={buttonStyle ? "button primary" : "text-link"}
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.repoLabel || "View repository"}
          {buttonStyle ? null : <span aria-hidden="true"> ↗</span>}
        </a>
      ) : null}
      {project.artifact ? (
        <a
          className={buttonStyle ? "button secondary" : "text-link"}
          href={project.artifact}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.artifactLabel || "View artifact"}
          {buttonStyle ? null : <span aria-hidden="true"> ↗</span>}
        </a>
      ) : null}
    </div>
  );
}
