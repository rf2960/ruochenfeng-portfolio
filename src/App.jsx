import { useEffect, useState } from "react";

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const links = {
  resume: asset("Feng_Resume.pdf"),
  github: "https://github.com/rf2960",
  linkedin: "https://www.linkedin.com/in/ruochenfeng/",
  email: "mailto:rf2960@columbia.edu",
};

const chapters = [
  { id: "identity", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "ongoing", label: "Ongoing" },
  { id: "contact", label: "Contact" },
];

const projects = [
  {
    slug: "finance-news-analyzer",
    title: "Finance News Analyzer",
    type: "RAG + Agent Workflow",
    deck:
      "Ticker-level news analysis with retrieval, source audit, and short-horizon signal evaluation.",
    image: asset("case-assets/finance/finsight-rag-cover.svg"),
    repo: "https://github.com/rf2960/finance-news-analyzer",
    artifact: asset("finance-news-demo.html"),
    artifactLabel: "Demo",
    report: asset("case-assets/finance/finsight-final-report.pdf"),
    tags: ["RAG", "Agents", "Streamlit", "TF-IDF", "Evaluation"],
    stats: [
      ["3", "agent stages"],
      ["TF-IDF", "retrieval"],
      ["5d / 20d", "evaluation"],
    ],
    problem:
      "Financial news is noisy and changes quickly. A useful tool needs to show sources, uncertainty, and how a signal was produced.",
    built:
      "I built a local Streamlit dashboard that ingests ticker-relevant news, retrieves evidence chunks, adds market context, and produces signal packets with citations, confidence, risks, counter-evidence, and an agent trace.",
    decisions: [
      "Use TF-IDF retrieval with a keyword fallback so the demo can run locally.",
      "Separate the workflow into Analyst, Strategist, and Decision stages.",
      "Show source cards and evaluation results next to the generated signal.",
    ],
    tradeoffs: [
      "The UI runs locally; a public live demo would need separate Streamlit hosting.",
      "The retrieval layer is TF-IDF, not a dense vector index.",
      "The evaluation sample is a class-project check, not a trading claim.",
    ],
    learned:
      "For RAG products, the interface matters because users need to inspect the evidence, not just read the answer.",
    demo:
      "The demo page shows captured Streamlit screens, the final report, and the system architecture.",
    future: [
      "Deploy the Streamlit app.",
      "Test FAISS or Chroma retrieval.",
      "Improve citation grounding and source verification.",
      "Add ticker-level monitoring views.",
    ],
    gallery: [
      asset("case-assets/finance/finsight-streamlit-evidence.png"),
      asset("case-assets/finance/finsight-streamlit-evaluation.png"),
      asset("case-assets/finance/finsight-streamlit-market-scan.png"),
      asset("case-assets/finance/finsight-system-architecture-web.png"),
    ],
  },
  {
    slug: "pubmed-llm-evidence",
    title: "PubMed LLM Evidence Pipeline",
    type: "Biomedical NLP system",
    deck:
      "Lab-facing pipeline for gene requests, PubMed evidence retrieval, and LLM-assisted functional evidence classification.",
    image: asset("case-assets/pubmed/pipeline-flow.svg"),
    repo: "https://github.com/rf2960/pubmed-llm",
    artifact: null,
    tags: ["Biomedical NLP", "LLM Classification", "PubMed", "BioMistral", "SQLite"],
    stats: [
      ["18,354", "papers in DB snapshot"],
      ["132", "genes analyzed"],
      ["2,420", "functional-study rows"],
    ],
    overview:
      "A practical research tool for lab members who need to search existing gene-level evidence or request new genes for functional cancer-gene review.",
    problem:
      "Lab members need a maintainable way to request gene updates and review biomedical evidence from published literature without manually stitching together notebooks, screenshots, and database edits.",
    built:
      "The system connects a password-protected Hugging Face Flask website, a SQLite request queue, Colab/GPU maintenance scripts, PubMed and PMC retrieval, biomedical rules, a BioMistral-assisted classifier, reviewer notes, CSV export, and Google Drive database sync.",
    mlMethod:
      "The pipeline retrieves PubMed/PMC metadata and available text, applies biomedical filtering rules for perturbation and study-type signals, then uses BioMistral-7B as one classifier for structured functional-evidence labels. Rule/LLM disagreement and confidence bands are surfaced for human review instead of hidden.",
    workflow: [
      "Lab member searches or submits a gene request through the Hugging Face website.",
      "The request is stored in a SQLite queue with review and processing status.",
      "A Colab or GPU maintenance runner calls bounded scripts for pending or failed rows.",
      "The worker retrieves PubMed IDs, metadata, abstracts, and available PMC text.",
      "Rules and BioMistral classify candidate functional evidence and extract supporting snippets.",
      "Results, confidence bands, diagnostics, and review fields are written back to SQLite.",
      "The database is uploaded or synced through Google Drive for the website to read.",
    ],
    challenges: [
      "Long-running PubMed/PMC retrieval and BioMistral inference make processing slow.",
      "Colab works for maintenance but is not a stable production worker.",
      "Queue state, database backup, and Drive sync need clear operating discipline.",
      "The confidence score is evidence-support for triage, not a calibrated probability.",
      "The system needs to be understandable for lab members who are not maintaining the code.",
    ],
    contribution: [
      "Clarified and documented the maintenance workflow around queue processing, monthly refreshes, and Drive handoff.",
      "Helped shape the Hugging Face interface and review flow around search, requests, queue status, evidence tables, notes, and CSV export.",
      "Worked through the LLM classification workflow, rule/LLM diagnostics, and database-backed review state.",
      "Kept the project positioned as maintainable evidence triage rather than overclaiming full automation or clinical decision support.",
    ],
    recruiterValue:
      "This project shows applied AI system thinking: an LLM is only one part of a data pipeline that has users, state, maintenance scripts, database synchronization, review UX, and realistic limitations.",
    tradeoffs: [
      "The live Space is password protected, so the portfolio uses repo screenshots rather than a public app link.",
      "The system is not a generic vector-database RAG product and has not yet been evaluated against a formal gold-label benchmark.",
      "GPU-backed processing is handled outside the CPU-only website.",
    ],
    learned:
      "For research-facing LLM tools, the important engineering work is often queue state, evidence visibility, and human review routing.",
    demo:
      "The screenshots show the Hugging Face website, evidence-ranked results, and planned review-routing views from the public repository.",
    future: [
      "Create a manually reviewed gold-label set.",
      "Report precision, recall, F1, and disagreement cases.",
      "Add a verifier pass for weak evidence and rule/LLM disagreement.",
      "Move routine refreshes from Colab to a scheduled GPU worker when stable compute is available.",
    ],
    gallery: [
      asset("case-assets/pubmed/demo-results.png"),
      asset("case-assets/pubmed/demo-home.png"),
      asset("case-assets/pubmed/workflow-roadmap.png"),
      asset("case-assets/pubmed/review-queue.png"),
    ],
  },
  {
    slug: "pancreas-he-pathology",
    title: "Pancreas H&E Pathology AI",
    type: "Biomedical ML",
    deck:
      "A computer vision workflow for H&E tiles, with validation, threshold tuning, and model-card notes.",
    image: asset("case-assets/pathology/pipeline_overview.png"),
    repo: "https://github.com/rf2960/pancreas-he-pathology",
    artifact: null,
    tags: ["Computer Vision", "WideResNet", "Validation", "QuPath", "Model Card"],
    stats: [
      ["43,213", "annotated tiles"],
      ["39,944", "held-out predictions"],
      ["+39%", "macro-F1 lift"],
    ],
    problem:
      "Histopathology data needs careful validation: tiles are slide-correlated, classes are imbalanced, and raw scans cannot be published casually.",
    built:
      "I built a public workflow around QuPath annotation export, coordinate-aware tile parsing, WideResNet training, leave-one-slide-out validation, threshold tuning, model-card notes, and figure generation.",
    decisions: [
      "Make validation design explicit.",
      "Show artifacts without exposing private data.",
      "Frame threshold tuning as research evidence, not clinical deployment.",
    ],
    tradeoffs: [
      "The model is research-grade and not clinically deployable.",
      "Rare classes still make macro F1 more meaningful than accuracy alone.",
    ],
    learned:
      "The strongest parts of the project were leakage control, documentation, and clear limits.",
    gallery: [
      asset("case-assets/pathology/threshold_tuning_summary.png"),
      asset("case-assets/pathology/qupath_to_ml_workflow.png"),
    ],
  },
  {
    slug: "stardist-nuclear-segmentation",
    title: "StarDist Nuclear Segmentation",
    type: "Research tooling",
    deck:
      "A tissue microarray segmentation workflow with a browser viewer for reviewing detections.",
    image: asset("case-assets/pathology/stardist-7-cores-overview-cover.png"),
    repo: "https://github.com/rf2960/stardist-nuclear-segmentation",
    artifact: asset("stardist-tma-viewer.html"),
    artifactLabel: "Viewer",
    tags: ["StarDist", "OpenSlide", "Pathology", "HTML Viewer", "QA"],
    stats: [
      ["82K+", "nuclear masks"],
      ["7", "TMA cores"],
      ["HTML", "review artifact"],
    ],
    problem:
      "Segmentation output is hard to trust if reviewers only see aggregate counts.",
    built:
      "I assembled OpenSlide ingestion, StarDist inference, stain-gated filtering, overlap cleanup, and a shareable HTML viewer.",
    decisions: [
      "Treat visual QA as part of the pipeline.",
      "Keep the viewer self-contained so it can be opened without a local Python setup.",
    ],
    tradeoffs: [
      "The viewer is a curated public artifact, not the complete private slide collection.",
      "Segmentation still depends on stain quality, thresholds, and core detection.",
    ],
    learned:
      "For biomedical tools, review interfaces help people judge whether outputs are plausible.",
    gallery: [
      asset("case-assets/pathology/stardist-core1-overview-detections.png"),
      asset("case-assets/pathology/stardist-selected-patch-core1-r3-c2.png"),
    ],
  },
  {
    slug: "venture-outcomes",
    title: "Venture Outcomes Under Censoring",
    type: "Data storytelling",
    deck:
      "An interactive report on startup outcomes, cohort timing, and survivorship bias.",
    image: asset("case-assets/investments/venture-artifact-cohort-section.png"),
    repo: "https://github.com/rf2960/market-investment-visualization",
    artifact: "https://rf2960.github.io/market-investment-visualization/",
    artifactLabel: "Report",
    tags: ["Data Visualization", "Cohorts", "Survivorship Bias", "HTML"],
    stats: [
      ["HTML", "published report"],
      ["SVG", "static exports"],
      ["0", "causal claims"],
    ],
    problem:
      "Startup data invites misleading rankings because many companies are still operating simply because they have not had enough time to exit or fail.",
    built:
      "I built a report around founding cohort, funding depth, market fingerprints, and careful interpretation under survivorship bias.",
    decisions: [
      "Use mature cohorts for more interpretable comparisons.",
      "Keep the language descriptive rather than causal.",
      "Organize the report around a few interpretable views.",
    ],
    tradeoffs: [
      "The dataset is static and incomplete.",
      "Funding is aggregated, not a time-series treatment model.",
    ],
    learned:
      "Good analysis often starts by removing the easy but misleading conclusion.",
    gallery: [
      asset("case-assets/investments/venture-artifact-overview-section.png"),
      asset("case-assets/investments/venture-artifact-markets-section.png"),
    ],
  },
];

const publications = [
  {
    title: "Leveraging Mathematical Modelling to Evaluate Malaria Vaccination Roll-out Strategies in Cameroon",
    venue: "SSRN working paper, posted May 13, 2025",
    tag: "Working paper",
    authors: "Ruochen Feng, Qing Han, Sarafa A. Iyaniwura, Jude D. Kong",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5250090",
    description:
      "A mathematical modeling study evaluating malaria vaccination roll-out strategies in Cameroon, connecting transmission dynamics with public-health decision questions.",
  },
  {
    title: "A Novel Kalman Filter Algorithm Using Stance Detection for an Inertial Navigation System",
    venue: "Lecture Notes in Electrical Engineering, Springer Singapore, CSPS 2020, pp. 1968-1976",
    tag: "Conference chapter",
    authors: "Zhijian Shi, Ruochen Feng, Rui Lin, Gareth Peter Lewis",
    link: "https://link.springer.com/chapter/10.1007/978-981-15-8411-4_260",
    description:
      "A Springer conference chapter on stance-detection-assisted Kalman filtering for inertial navigation estimation.",
  },
];

const researchMoments = [
  {
    image: asset("research-activity-poster.jpg"),
    caption: "IHMPE Research & Impact Day 2025",
    note:
      "Poster presentation on mathematical modeling for malaria vaccination roll-out strategies in Cameroon.",
  },
  {
    image: asset("research-activity-group.jpg"),
    caption: "Research & impact community",
    note:
      "A small moment from the same research setting, included as context rather than personal branding.",
  },
];

const ongoingWork = {
  title: "AI Organoid Counter",
  tag: "Ongoing",
  image: asset("case-assets/research/organoid-counter.svg"),
  link: "https://github.com/ReyaLab/AI_Organoid_Counter",
  description:
    "An in-progress Python tool that uses a fine-tuned SegFormer segmentation model to count organoids in brightfield microscopy images.",
  details: [
    "Batch-oriented analysis for folders of microscopy images.",
    "GUI workflow built around model selection, tiling, masks, and spreadsheet outputs.",
    "The public repo is active and still in progress.",
  ],
};

const aboutNotes = [
  {
    title: "Education",
    body:
      "M.S. Data Science at Columbia University. H.B.Sc. from the University of Toronto, with a Mathematics and Statistics double major and Computer Science minor.",
  },
  {
    title: "Research",
    body:
      "Machine learning researcher at Columbia University Irving Medical Center, with work across biomedical imaging, single-cell data, public-health modeling, biomedical NLP, and lab-facing AI tools.",
  },
  {
    title: "Industry",
    body:
      "Incoming Data Scientist Intern at Google Maps, working on Navigation Trips forecasting. Previous internships covered financial data pipelines, SQL validation, and market-risk analysis.",
  },
  {
    title: "Current work",
    body:
      "Building applied ML and AI systems: RAG and agent workflows, PubMed/LLM evidence pipelines, pathology-image workflows, forecasting experiments, and visual data reports.",
  },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function useNarrativeMotion() {
  const [chapter, setChapter] = useState("identity");

  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const progress = clamp(window.scrollY / max, 0, 1);
      const intro = clamp(window.scrollY / Math.max(1, window.innerHeight * 0.82), 0, 1);
      root.style.setProperty("--story-progress", progress.toFixed(4));
      root.style.setProperty("--intro-progress", intro.toFixed(4));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setChapter(visible.target.id);
      },
      { threshold: [0.28, 0.45, 0.62] },
    );

    chapters.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return chapter;
}

function scrollToChapter(id, behavior = "smooth") {
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

function App() {
  const [focusedProject, setFocusedProject] = useState(null);
  const chapter = useNarrativeMotion();

  useEffect(() => {
    document.title = "Ruochen Feng - Data Science and Machine Learning";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      "Portfolio of Ruochen Feng: data science, machine learning, applied AI, LLM systems, research tooling, and data products.",
    );
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    const slug = path.startsWith("/projects/")
      ? window.location.pathname.replace("/projects/", "")
      : "";
    const project = projects.find((item) => item.slug === slug);
    if (project) {
      setFocusedProject(project);
      window.history.replaceState({}, "", "/");
      setTimeout(() => scrollToChapter("work", "auto"), 120);
      return;
    }

    const chapterByPath = {
      "/about": "about",
      "/projects": "work",
      "/research": "research",
      "/publications": "research",
      "/experience": "ongoing",
      "/creative": "ongoing",
      "/lab": "ongoing",
      "/ongoing": "ongoing",
      "/contact": "contact",
    };
    const hashChapter = window.location.hash.replace("#", "");
    const target = chapters.some((item) => item.id === hashChapter)
      ? hashChapter
      : chapterByPath[path];
    if (target) setTimeout(() => scrollToChapter(target, "auto"), 160);
  }, []);

  function openProject(project) {
    const run = () => setFocusedProject(project);
    if (document.startViewTransition) {
      document.startViewTransition(run);
    } else {
      run();
    }
  }

  function closeProject() {
    const run = () => setFocusedProject(null);
    if (document.startViewTransition) {
      document.startViewTransition(run);
    } else {
      run();
    }
  }

  useEffect(() => {
    if (!focusedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeProject();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [focusedProject]);

  return (
    <div className="narrative-shell" data-chapter={chapter} data-focus={focusedProject ? "open" : "closed"}>
      <div className="story-field" aria-hidden="true" />
      <CompactIdentity chapter={chapter} />
      <ChapterNav chapter={chapter} />

      <main>
        <Landing />
        <About />
        <SelectedWork onOpenProject={openProject} focusedSlug={focusedProject?.slug} />
        <Research />
        <Ongoing />
        <Ending />
      </main>

      {focusedProject && <ProjectFocus project={focusedProject} onClose={closeProject} />}
    </div>
  );
}

function CompactIdentity({ chapter }) {
  return (
    <button
      className="compact-identity"
      type="button"
      onClick={() => scrollToChapter("identity")}
      aria-label="Return to opening"
      data-visible={chapter === "identity" ? "false" : "true"}
    >
      <LogoMark />
      <span>Ruochen Feng</span>
    </button>
  );
}

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      RF
    </span>
  );
}

function ChapterNav({ chapter }) {
  return (
    <nav className="chapter-nav" aria-label="Narrative sections">
      {chapters.map((item) => (
        <button
          key={item.id}
          type="button"
          className={chapter === item.id ? "active" : ""}
          onClick={() => scrollToChapter(item.id)}
        >
          {item.label}
        </button>
      ))}
      <a href={links.resume} target="_blank" rel="noreferrer">
        Resume
      </a>
    </nav>
  );
}

function Landing() {
  return (
    <section className="stage landing-stage" id="identity" aria-label="Identity">
      <div className="hero-name-wrap">
        <LogoMark />
        <p className="stage-kicker">Data Science / ML / Applied AI</p>
        <h1 className="hero-name">
          <span>Ruochen</span>
          <span>Feng</span>
        </h1>
        <p className="identity-line">
          I build ML pipelines, LLM workflows, research tools, and data products that people can inspect and use.
        </p>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="stage about-stage" id="about" aria-label="About Ruochen Feng">
      <div className="chapter-label">01 / About</div>
      <div className="about-intro">
        <h2>Applied ML systems and research tools.</h2>
        <p>
          I focus on data pipelines, model workflows, evaluation, and AI demos
          that connect technical work to real users.
        </p>
      </div>
      <div className="about-body">
        <div className="about-notes">
          {aboutNotes.map((item) => (
            <article className="about-note" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SelectedWork({ onOpenProject, focusedSlug }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  function moveProject(direction) {
    setActiveIndex((index) => (index + direction + projects.length) % projects.length);
  }

  return (
    <section className="stage work-stage" id="work" aria-label="Selected work">
      <div className="chapter-label">02 / Selected work</div>
      <div className="work-heading">
        <h2>Selected work</h2>
        <p>
          Curated DS, ML, AI, and research-engineering projects with real
          systems, data workflows, evaluation, or user-facing evidence.
        </p>
      </div>
      <div className="work-controls" aria-label="Project carousel controls">
        <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project">
          Previous
        </button>
        <span>
          {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => moveProject(1)} aria-label="Next project">
          Next
        </button>
      </div>
      <div className="work-carousel" aria-live="polite">
        <div className="work-rail" style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}>
          {projects.map((project, index) => (
            <article className="work-slide" key={project.slug} aria-hidden={activeIndex !== index}>
              <button
                className="work-card"
                type="button"
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => onOpenProject(project)}
                style={{
                  viewTransitionName: focusedSlug === project.slug ? "none" : `project-${project.slug}`,
                }}
              >
                <span className="work-count">{String(index + 1).padStart(2, "0")}</span>
                <span className="work-copy">
                  <span>{project.type}</span>
                  <strong>{project.title}</strong>
                  <em>{project.deck}</em>
                  {project.tags && (
                    <span className="work-tags">
                      {project.tags.slice(0, 5).map((tag) => (
                        <i key={tag}>{tag}</i>
                      ))}
                    </span>
                  )}
                  <span className="work-action-row">
                    {project.repo && <i>GitHub</i>}
                    {project.artifact && <i>{project.artifactLabel || "Demo"}</i>}
                    {project.report && <i>Report</i>}
                  </span>
                </span>
                <span className="work-image">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
      <div className="work-dots" aria-label="Choose a project">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            className={activeIndex === index ? "active" : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${project.title}`}
          />
        ))}
      </div>
      <p className="work-current">{activeProject.title}</p>
    </section>
  );
}

function ProjectFocus({ project, onClose }) {
  return (
    <div className="focus-layer" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button className="focus-backdrop" type="button" onClick={onClose} aria-label="Close project" />
      <article className="focus-panel" style={{ viewTransitionName: `project-${project.slug}` }}>
        <header className="focus-header">
          <button className="close-button" type="button" onClick={onClose}>
            Back to flow
          </button>
          <p>{project.type}</p>
        </header>
        <div className="focus-hero">
          <div>
            <h2 id="project-title">{project.title}</h2>
            <p>{project.deck}</p>
            {project.tags && (
              <div className="focus-tags" aria-label={`${project.title} tags`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}
            <div className="focus-actions">
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {project.artifact && (
                <a href={project.artifact} target="_blank" rel="noreferrer">
                  {project.artifactLabel || "Open artifact"}
                </a>
              )}
              {project.report && (
                <a href={project.report} target="_blank" rel="noreferrer">
                  Report
                </a>
              )}
            </div>
          </div>
          <a
            className="focus-media"
            href={project.image}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size ${project.title} preview`}
          >
            <img src={project.image} alt={`${project.title} preview`} />
          </a>
        </div>

        <div className="focus-stats">
          {project.stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="focus-gallery">
          {project.gallery.map((src, index) => (
            <a
              className="focus-gallery-item"
              key={src}
              href={src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full-size ${project.title} visual ${index + 1}`}
            >
              <img src={src} alt={`${project.title} visual ${index + 1}`} loading="lazy" />
            </a>
          ))}
        </div>

        <div className="focus-grid">
          {project.overview && <FocusBlock title="Overview" body={project.overview} wide />}
          <FocusBlock title="Problem" body={project.problem} />
          <FocusBlock title="What I built" body={project.built} />
          {project.mlMethod && <FocusBlock title="AI / ML method" body={project.mlMethod} wide />}
          {project.workflow && <FocusList title="System workflow" items={project.workflow} ordered wide />}
          {project.challenges && <FocusList title="Technical challenges" items={project.challenges} wide />}
          {project.contribution && <FocusList title="My contribution" items={project.contribution} wide />}
          {project.recruiterValue && <FocusBlock title="Value for recruiters" body={project.recruiterValue} wide />}
          {project.decisions && <FocusList title="Key decisions" items={project.decisions} />}
          {project.tradeoffs && <FocusList title="Tradeoffs" items={project.tradeoffs} />}
          <FocusBlock title="What I learned" body={project.learned} wide />
          {project.demo && <FocusBlock title="Demo" body={project.demo} wide />}
          {project.future && <FocusList title="Limitations / future work" items={project.future} wide />}
        </div>
      </article>
    </div>
  );
}

function FocusBlock({ title, body, wide = false }) {
  return (
    <section className={wide ? "focus-block wide" : "focus-block"}>
      <h3>{title}</h3>
      <p>{body}</p>
    </section>
  );
}

function FocusList({ title, items, wide = false, ordered = false }) {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <section className={wide ? "focus-block wide" : "focus-block"}>
      <h3>{title}</h3>
      <ListTag>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ListTag>
    </section>
  );
}

function Research() {
  return (
    <section className="stage research-stage" id="research" aria-label="Research and publications">
      <div className="chapter-label">03 / Research</div>
      <div className="research-layout">
        <div className="research-intro">
          <h2>Research and publications</h2>
          <p>
            Publications and research activity, separated from software projects.
          </p>
        </div>
        <div className="publication-list">
          {publications.map((paper) => (
            <article className="publication" key={paper.title}>
              <span>{paper.tag}</span>
              <h3>{paper.title}</h3>
              <p className="publication-authors">{paper.authors}</p>
              <p>{paper.description}</p>
              <div className="publication-meta">
                <small>{paper.venue}</small>
                <a href={paper.link} target="_blank" rel="noreferrer">
                  Open paper
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="research-moment">
        <div>
          <span>Activity highlight</span>
          <h3>IHMPE Research & Impact Day 2025</h3>
          <p>
            A poster presentation connected to the malaria vaccination modeling work.
          </p>
        </div>
        <div className="moment-gallery">
          {researchMoments.map((moment) => (
            <figure key={moment.image}>
              <img src={moment.image} alt={moment.caption} loading="lazy" />
              <figcaption>
                <strong>{moment.caption}</strong>
                <span>{moment.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

    </section>
  );
}

function Ongoing() {
  return (
    <section className="stage ongoing-stage" id="ongoing" aria-label="Ongoing work">
      <div className="chapter-label">04 / Ongoing</div>
      <article className="ongoing-card">
        <div>
          <span>{ongoingWork.tag}</span>
          <h2>{ongoingWork.title}</h2>
          <p>{ongoingWork.description}</p>
          <ul>
            {ongoingWork.details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a href={ongoingWork.link} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <span className="ongoing-media">
          <img src={ongoingWork.image} alt="" loading="lazy" />
        </span>
      </article>
    </section>
  );
}

function Ending() {
  return (
    <section className="stage ending-stage" id="contact" aria-label="Contact">
      <div className="ending-card">
        <p className="chapter-label">05 / Contact</p>
        <h2>Contact</h2>
        <p>
          Open to data science, applied ML, research tooling, and product-oriented AI work.
        </p>
        <div className="ending-links">
          <a href={links.email}>Email</a>
          <a href={links.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default App;
