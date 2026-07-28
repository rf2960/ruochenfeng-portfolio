import { useEffect, useRef, useState } from "react";

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const links = {
  resume: asset("Feng_Resume.pdf"),
  github: "https://github.com/rf2960",
  linkedin: "https://www.linkedin.com/in/ruochenfeng/",
  email: "mailto:rf2960@columbia.edu",
};

const navItems = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
];

const proofPoints = [
  ["139 metros", "forecast coverage"],
  ["31% relative", "baseline WAPE reduction"],
  ["43,213", "pathology tiles"],
  ["18,354", "biomedical papers"],
];

const experiences = [
  {
    company: "Google Maps",
    role: "Data Scientist Intern",
    period: "Jun 2026 - Present",
    location: "Seattle, WA",
    current: true,
    summary:
      "Building weather-aware forecasting infrastructure and diagnostic tools for Navigation Trips.",
    bullets: [
      "Combined 6+ years of weather history with trip, session, and forecast data across 139 metros and 310K+ metro-day records.",
      "Productionized versioned backcasting, 200+ weather and calendar features, data-quality audits, and model-monitoring artifacts.",
      "Reduced baseline forecast WAPE from 8.10% to 5.57% (31% relative) and built a Gemini analytics copilot for evidence-grounded anomaly diagnosis.",
    ],
    tags: ["Forecasting", "Backcasting", "Model monitoring", "Gemini", "GCP"],
  },
  {
    company: "Columbia University Irving Medical Center",
    role: "Machine Learning Researcher, Reya Lab",
    period: "Sep 2025 - Present",
    location: "New York, NY",
    summary:
      "Developing research-grade ML and data tools for pathology imaging and biomedical evidence review.",
  },
  {
    company: "VeriSilicon",
    role: "Data Engineer Intern",
    period: "Jul 2023 - Sep 2023",
    location: "Shanghai, China",
    summary:
      "Built cloud reporting and experiment-analysis pipelines over 100K+ customer and usage records.",
  },
  {
    company: "OCBC Bank",
    role: "Risk Analyst Intern",
    period: "Apr 2023 - Jun 2023",
    location: "Shanghai, China",
    summary:
      "Unified roughly 10M transaction and position records for exposure analysis, risk dashboards, and volatility modeling.",
  },
];

const projects = [
  {
    slug: "pubmed-llm-evidence",
    label: "Biomedical NLP system",
    title: "PubMed LLM Evidence Pipeline",
    deck:
      "A lab-facing workflow that turns gene requests into reviewable PubMed evidence, with queue state and human judgment kept visible.",
    image: asset("case-assets/pubmed/demo-results.png"),
    imageAlt: "PubMed evidence results interface with ranked biomedical papers",
    repo: "https://github.com/rf2960/pubmed-llm",
    metrics: [
      ["18,354", "paper records"],
      ["135", "genes"],
      ["Human review", "in the loop"],
    ],
    tags: ["Python", "BioMistral-7B", "Flask", "SQLite", "PubMed / PMC"],
    problem:
      "Lab members needed a maintainable way to request gene updates and review functional cancer evidence without relying on scattered notebooks or manual database edits.",
    built:
      "I connected a password-protected Flask interface, SQLite request queue, PubMed and PMC retrieval, bounded GPU workers, biomedical rules, BioMistral classification, review notes, CSV export, and database sync.",
    decisions: [
      "Separated the CPU-only interface from GPU-backed processing.",
      "Made rule and LLM disagreement visible instead of collapsing it into one score.",
      "Framed confidence as triage support, not a calibrated probability.",
    ],
    limits:
      "The system supports evidence review; it is not a clinical decision tool and does not yet have a formal gold-label benchmark.",
    gallery: [
      asset("case-assets/pubmed/demo-home.png"),
      asset("case-assets/pubmed/review-queue.png"),
      asset("case-assets/pubmed/workflow-roadmap.png"),
    ],
  },
  {
    slug: "pancreas-he-pathology",
    label: "Biomedical computer vision",
    title: "Pancreas H&E Pathology Model",
    deck:
      "A supervised tissue-classification pipeline built around leakage control, held-out-slide evaluation, and interpretable threshold tuning.",
    image: asset("case-assets/pathology/threshold_tuning_summary.png"),
    imageAlt: "Threshold tuning results for the H and E pathology classifier",
    repo: "https://github.com/rf2960/pancreas-he-pathology",
    metrics: [
      ["43,213", "annotated tiles"],
      ["5", "tissue classes"],
      ["0.413 to 0.573", "held-out macro-F1"],
    ],
    tags: ["PyTorch", "WideResNet", "scikit-learn", "QuPath", "Validation"],
    problem:
      "Pathology tiles are slide-correlated and class-imbalanced, so a strong-looking random split can hide leakage and weak rare-class behavior.",
    built:
      "I built coordinate-aware data preparation, an ImageNet-pretrained WideResNet-50-2 classifier, class balancing, leave-one-slide-out validation, threshold tuning, and reproducible evaluation artifacts.",
    decisions: [
      "Used held-out tissue evaluation instead of relying on random tile splits.",
      "Reported macro-F1 alongside accuracy to keep rare classes visible.",
      "Kept private slide data out of the public repository while publishing the workflow and figures.",
    ],
    limits:
      "This is research software, not a clinically validated model. The public repository documents the validation boundary explicitly.",
    gallery: [
      asset("case-assets/pathology/pipeline_overview.png"),
      asset("case-assets/pathology/example_tile_mosaic.png"),
      asset("case-assets/pathology/qupath_to_ml_workflow.png"),
    ],
  },
  {
    slug: "stardist-nuclear-segmentation",
    label: "Research tooling",
    title: "StarDist Nuclear Segmentation",
    deck:
      "A high-resolution tissue-microarray workflow that pairs large-scale nuclear segmentation with a browser-based spatial QA viewer.",
    image: asset("case-assets/pathology/stardist-selected-patch-core1-r3-c2.png"),
    imageAlt: "Detected cell nuclei overlaid on a high-resolution H and E tissue patch",
    repo: "https://github.com/rf2960/stardist-nuclear-segmentation",
    artifact: asset("stardist-tma-viewer.html"),
    metrics: [
      ["80K+", "nuclear masks"],
      ["7", "tissue cores"],
      ["Browser QA", "spatial review"],
    ],
    tags: ["StarDist", "OpenSlide", "Pathology", "HTML / JS", "Spatial QA"],
    problem:
      "Whole-slide and tissue-microarray output is too large to validate from summary tables alone; researchers need to inspect where detections occur.",
    built:
      "I implemented slide-region processing, mask and centroid export, spatial overlays, and an interactive browser viewer that lets collaborators move from core-level context to individual patches.",
    decisions: [
      "Kept the full-resolution processing pipeline separate from the lightweight public viewer.",
      "Published real model output rather than a decorative demo.",
      "Designed the artifact for visual QA before downstream quantitative analysis.",
    ],
    limits:
      "The masks are model-generated research artifacts and still require domain review before biological interpretation.",
    gallery: [
      asset("case-assets/pathology/stardist-core1-overview-detections.png"),
      asset("case-assets/pathology/stardist-7-cores-overview-cover.png"),
    ],
  },
];

const supportingProjects = [
  {
    title: "Finance News Analyzer",
    type: "RAG workflow",
    description:
      "A source-visible Streamlit workflow for ticker news retrieval, evidence packets, and short-horizon signal evaluation.",
    image: asset("case-assets/finance/finsight-streamlit-market-scan.png"),
    repo: "https://github.com/rf2960/finance-news-analyzer",
    artifact: asset("finance-news-demo.html"),
  },
  {
    title: "Venture Outcomes Under Censoring",
    type: "Interactive data story",
    description:
      "A cohort-aware view of startup outcomes that makes timing, survivorship bias, and incomplete observation explicit.",
    image: asset("case-assets/investments/venture-artifact-cohort-section.png"),
    repo: "https://github.com/rf2960/market-investment-visualization",
    artifact: "https://rf2960.github.io/market-investment-visualization/",
  },
];

const publications = [
  {
    type: "Working paper",
    title:
      "Leveraging Mathematical Modelling to Evaluate Malaria Vaccination Roll-out Strategies in Cameroon",
    authors: "Ruochen Feng, Qing Han, Sarafa A. Iyaniwura, Jude D. Kong",
    venue: "SSRN, 2025",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5250090",
  },
  {
    type: "Conference chapter",
    title:
      "A Novel Kalman Filter Algorithm Using Stance Detection for an Inertial Navigation System",
    authors: "Zhijian Shi, Ruochen Feng, Rui Lin, Gareth Peter Lewis",
    venue: "Lecture Notes in Electrical Engineering, Springer, 2020",
    link: "https://link.springer.com/chapter/10.1007/978-981-15-8411-4_260",
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const openFromPath = () => {
      const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
      setActiveProject(projects.find((project) => project.slug === slug) || null);
    };
    openFromPath();
    window.addEventListener("popstate", openFromPath);
    return () => window.removeEventListener("popstate", openFromPath);
  }, []);

  const openProject = (project) => {
    setActiveProject(project);
    window.history.pushState({ project: project.slug }, "", `/projects/${project.slug}`);
  };

  const closeProject = () => {
    setActiveProject(null);
    window.history.pushState({}, "", "/");
  };

  return (
    <div className="site-shell">
      <SiteHeader activeSection={activeSection} />
      <main>
        <Hero />
        <ProofStrip />
        <Experience />
        <SelectedWork openProject={openProject} />
        <Research />
        <About />
        <Contact />
      </main>
      {activeProject ? (
        <ProjectDialog project={activeProject} onClose={closeProject} />
      ) : null}
    </div>
  );
}

function SiteHeader({ activeSection }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Ruochen Feng, home">
        <span className="brand-mark">RF</span>
        <span className="brand-name">Ruochen Feng</span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            className={activeSection === item.id ? "active" : ""}
            href={`#${item.id}`}
            key={item.id}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-resume" href={links.resume} target="_blank" rel="noreferrer">
        Resume
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-frame" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Data Scientist Intern at Google Maps
        </p>
        <h1 id="hero-title">
          Ruochen
          <br />
          Feng
        </h1>
        <p className="hero-lede">
          I build reliable ML systems that connect messy data, rigorous evaluation,
          and decisions people can act on.
        </p>
        <p className="hero-context">
          Columbia M.S. in Data Science. Working across forecasting, model
          observability, biomedical ML, and evidence-grounded AI.
        </p>
        <div className="hero-actions" aria-label="Primary links">
          <a className="button primary" href="#work">
            View selected work
          </a>
          <a className="button secondary" href={links.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="hero-identity" aria-label="Profile summary">
        <img src={asset("ruochen-photo.jpg")} alt="Ruochen Feng" />
        <div>
          <strong>ML systems · Forecasting · Applied AI</strong>
          <span>New York metro · Expected Dec 2026</span>
        </div>
      </div>
      <a className="hero-next" href="#experience">
        Explore experience <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="Selected impact">
      <div className="proof-inner">
        {proofPoints.map(([value, label]) => (
          <div className="proof-point" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [google, ...earlier] = experiences;
  return (
    <section className="experience-section section-band" id="experience">
      <div className="section-frame">
        <SectionHeading
          index="01"
          kicker="Experience"
          title="From data pipelines to production-scale ML."
          description="My work has moved steadily closer to the full system: data quality, modeling, evaluation, monitoring, and the interface people use to understand results."
        />

        <article className="google-feature">
          <div className="experience-meta">
            <p>Current role</p>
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
            <div className="tag-row tag-row-dark">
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

function SelectedWork({ openProject }) {
  return (
    <section className="work-section section-band" id="work">
      <div className="section-frame">
        <SectionHeading
          index="02"
          kicker="Selected work"
          title="Systems with evidence, not just demos."
          description="Three projects chosen for what they reveal about how I work: define the decision, build the pipeline, expose uncertainty, and document the boundary."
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

        <div className="supporting-work">
          <div className="supporting-heading">
            <p className="section-kicker">Additional systems</p>
            <h3>More ways I explore data products.</h3>
          </div>
          <div className="supporting-grid">
            {supportingProjects.map((project) => (
              <article className="supporting-project" key={project.title}>
                <img src={project.image} alt="" loading="lazy" />
                <div>
                  <span>{project.type}</span>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="inline-links">
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                    <a href={project.artifact} target="_blank" rel="noreferrer">
                      View artifact <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ index, project, onOpen }) {
  return (
    <article className={`project-row ${index % 2 ? "project-row-reverse" : ""}`}>
      <button
        className="project-media"
        onClick={onOpen}
        type="button"
        aria-label={`Open ${project.title} case study`}
      >
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span>Open case study</span>
      </button>
      <div className="project-copy">
        <p className="project-index">
          0{index + 1} <span>{project.label}</span>
        </p>
        <h3>{project.title}</h3>
        <p className="project-deck">{project.deck}</p>
        <div className="project-metrics" aria-label={`${project.title} metrics`}>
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
          <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          {project.artifact ? (
            <a className="text-link" href={project.artifact} target="_blank" rel="noreferrer">
              Live viewer <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function Research() {
  return (
    <section className="research-section section-band" id="research">
      <div className="section-frame">
        <SectionHeading
          index="03"
          kicker="Research"
          title="Models are useful when the question stays visible."
          description="My research spans public-health modeling, biomedical imaging, and research tools. The common thread is disciplined evaluation tied to a real scientific decision."
        />
        <div className="research-layout">
          <div className="publication-list">
            {publications.map((paper) => (
              <article className="publication" key={paper.title}>
                <p>{paper.type}</p>
                <h3>{paper.title}</h3>
                <span>{paper.authors}</span>
                <div>
                  <small>{paper.venue}</small>
                  <a href={paper.link} target="_blank" rel="noreferrer">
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
              <span>IHMPE Research & Impact Day 2025</span>
              Poster presentation on malaria vaccination roll-out strategies in
              Cameroon.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-band" id="about">
      <div className="section-frame">
        <SectionHeading
          index="04"
          kicker="About"
          title="A data scientist who likes the whole system."
          description="I am most useful at the boundaries: between analysis and engineering, research and product, model output and the person who has to trust it."
        />

        <div className="about-grid">
          <div className="education">
            <p className="section-kicker">Education</p>
            <article>
              <span>Expected Dec 2026</span>
              <h3>Columbia University</h3>
              <p>M.S. in Data Science · GPA 3.83 / 4.00</p>
            </article>
            <article>
              <span>2021 - 2025</span>
              <h3>University of Toronto</h3>
              <p>
                H.B.Sc. with High Distinction · Mathematics & Statistics double
                major · Computer Science minor · GPA 3.94 / 4.00
              </p>
            </article>
          </div>

          <div className="capabilities">
            <p className="section-kicker">Working toolkit</p>
            <Capability
              title="Forecasting & analytics"
              text="Backcasting, time series, feature engineering, experimentation, causal inference"
            />
            <Capability
              title="ML systems"
              text="PyTorch, scikit-learn, TensorFlow, evaluation, monitoring, diagnostic tooling"
            />
            <Capability
              title="Data platforms"
              text="Python, SQL, Spark, Kafka, GCP Vertex AI, AWS, PostgreSQL"
            />
            <Capability
              title="Applied AI"
              text="RAG, structured outputs, tool calling, human review, evidence-grounded workflows"
            />
          </div>
        </div>

        <div className="trajectory">
          <div className="trajectory-intro">
            <p className="section-kicker">Evolution path</p>
            <h3>What I am building toward.</h3>
          </div>
          <ol>
            <li>
              <span>01</span>
              <strong>Reliable foundations</strong>
              <p>Data contracts, quality checks, reproducible pipelines, and honest baselines.</p>
            </li>
            <li>
              <span>02</span>
              <strong>Decision-aware models</strong>
              <p>Evaluation that reflects the user, failure mode, and cost of being wrong.</p>
            </li>
            <li>
              <span>03</span>
              <strong>Inspectable AI systems</strong>
              <p>Tools that expose evidence, uncertainty, and the path from signal to action.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Capability({ title, text }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="section-frame contact-inner">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>Let&apos;s build something that holds up.</h2>
          <p>
            I am interested in early-career data science, machine learning, and
            applied AI roles where rigorous analysis meets real systems.
          </p>
        </div>
        <div className="contact-links">
          <a href={links.email}>rf2960@columbia.edu</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={links.resume} target="_blank" rel="noreferrer">
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="footer-line section-frame">
        <span>Ruochen Feng · New York metro</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

function SectionHeading({ index, kicker, title, description }) {
  return (
    <header className="section-heading">
      <p className="section-index">{index}</p>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <p className="section-description">{description}</p>
    </header>
  );
}

function ProjectDialog({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="case-layer" role="dialog" aria-modal="true" aria-labelledby="case-title">
      <button className="case-backdrop" type="button" onClick={onClose} aria-label="Close case study" />
      <article className="case-panel">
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
          <img src={project.image} alt={project.imageAlt} />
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
            <div className="project-actions">
              <a className="button primary" href={project.repo} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {project.artifact ? (
                <a
                  className="button secondary"
                  href={project.artifact}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live viewer
                </a>
              ) : null}
            </div>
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
            <p className="section-kicker">Engineering judgment</p>
            <h3>Decisions that shaped the work</h3>
            <ul>
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
          <section className="case-wide case-limit">
            <p className="section-kicker">Boundary</p>
            <h3>What this does not claim</h3>
            <p>{project.limits}</p>
          </section>
        </div>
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
      </article>
    </div>
  );
}

export default App;
