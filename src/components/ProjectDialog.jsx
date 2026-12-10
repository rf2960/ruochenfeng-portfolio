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
    const siteContent = document.getElementById("site-content");
    const previousInert = siteContent?.inert;
    const previousAriaHidden = siteContent?.getAttribute("aria-hidden");
    document.body.style.overflow = "hidden";
    if (siteContent) {
      siteContent.inert = true;
      siteContent.setAttribute("aria-hidden", "true");
    }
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
      if (siteContent) {
        siteContent.inert = previousInert;
        if (previousAriaHidden === null) siteContent.removeAttribute("aria-hidden");
        else siteContent.setAttribute("aria-hidden", previousAriaHidden);
      }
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
            <h3>{project.team ? "What we built" : "What I built"}</h3>
            <p>{project.built}</p>
          </section>
          {project.team ? (
            <section className="case-wide">
              <p className="section-kicker">Collaboration</p>
              <h3>My contribution and the team</h3>
              <p>{project.team}</p>
            </section>
          ) : null}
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
        {project.subcases?.length ? (
          <section className="case-subcases" aria-label={`${project.title} research workflows`}>
            <div className="case-subcases-heading">
              <p className="section-kicker">Two research workflows</p>
              <h3>Different systems, one emphasis on inspectable results.</h3>
            </div>
            {project.subcases.map((subcase, index) => (
              <article className="case-subcase" key={subcase.title}>
                <figure>
                  <img src={subcase.image} alt={subcase.imageAlt} loading="lazy" />
                  <figcaption>{subcase.caption}</figcaption>
                </figure>
                <div>
                  <p className="section-kicker">
                    Workflow {String(index + 1).padStart(2, "0")}
                  </p>
                  <h4>{subcase.title}</h4>
                  <p>{subcase.summary}</p>
                  <ul>
                    {subcase.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>
        ) : null}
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
  if (!project.repo && !project.artifact && !project.secondaryLink) return null;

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
      {project.secondaryLink ? (
        <a
          className={buttonStyle ? "button secondary" : "text-link"}
          href={project.secondaryLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.secondaryLinkLabel || "Related work"}
          {buttonStyle ? null : <span aria-hidden="true"> ↗</span>}
        </a>
      ) : null}
    </div>
  );
}
