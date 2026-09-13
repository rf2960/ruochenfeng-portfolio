import { asset } from "../utils/asset";

export const projects = [
  {
    slug: "pubmind-biomedical-evidence",
    label: "Biomedical NLP",
    title: "PubMind Biomedical Evidence",
    deck:
      "A maintainable workflow for retrieving, classifying, and reviewing functional evidence from biomedical literature.",
    image: asset("case-assets/pubmed/demo-results.png"),
    imageAlt: "PubMind evidence review interface with ranked biomedical papers",
    repo: "https://github.com/rf2960/pubmed-llm",
    repoLabel: "View repository",
    metrics: [
      ["18,354", "paper records"],
      ["135", "cancer-associated genes"],
      ["Human review", "built into the workflow"],
    ],
    tags: ["Python", "BioMistral-7B", "Flask", "SQLite", "PubMed / PMC"],
    problem:
      "Functional-evidence review is slow and inconsistent when retrieval, model output, and reviewer decisions live in separate notebooks and files.",
    built:
      "I built a stateful workflow that joins PubMed and PMC retrieval, biomedical rules, BioMistral classification, structured evidence extraction, reviewer annotations, and durable SQLite state. A resumable GPU worker processes queued requests while the web application remains lightweight.",
    decisions: [
      "Separated the CPU web interface from GPU inference and made interrupted work resumable.",
      "Preserved evidence, rule/model disagreement, and review state instead of reducing each paper to a single opaque label.",
      "Positioned model output as review prioritization, not clinical judgment or a calibrated probability.",
    ],
    evaluation:
      "The system is operational across the recorded literature corpus and exposes reviewable evidence for every result. A formal gold-label benchmark has not yet been completed, so no precision, recall, or F1 claim is made.",
    availability: "Public repository; the deployed lab interface is access-controlled.",
    gallery: [
      asset("case-assets/pubmed/demo-home.png"),
      asset("case-assets/pubmed/review-queue.png"),
      asset("case-assets/pubmed/workflow-roadmap.png"),
    ],
  },
  {
    slug: "finsight-rag",
    label: "Information retrieval and evaluation",
    title: "FinSight RAG",
    deck:
      "A source-auditable financial news system that turns retrieved evidence into testable short-horizon hypotheses.",
    image: asset("case-assets/finance/finsight-system-architecture-web.png"),
    imageAlt: "FinSight retrieval, evidence, verification, and evaluation architecture",
    repo: "https://github.com/rf2960/finance-news-analyzer",
    repoLabel: "View repository",
    artifact: asset("finance-news-demo.html"),
    artifactLabel: "Open demo notes",
    metrics: [
      ["Hybrid retrieval", "BM25 and TF-IDF"],
      ["5d / 20d", "forward-return checks"],
      ["Evidence ledger", "source-level audit"],
    ],
    tags: ["Python", "Streamlit", "RAG", "Evaluation", "Source audit"],
    problem:
      "A plausible market narrative is not useful unless its sources, counter-evidence, and later outcomes can be inspected.",
    built:
      "I built a retrieval and verification workflow with ticker-aware ranking, source scoring, structured evidence packets, counter-evidence checks, and evaluation against realized forward returns and simple baselines.",
    decisions: [
      "Kept retrieval scores and source provenance visible to the reader.",
      "Separated evidence gathering, skeptical review, and signal synthesis into inspectable stages.",
      "Evaluated generated hypotheses after the fact instead of treating fluent output as success.",
    ],
    evaluation:
      "The repository includes retrieval-quality checks and forward-return evaluation artifacts. It is an educational research prototype, not investment advice or a production trading system.",
    availability: "Public repository with reproducible documentation and evaluation artifacts.",
    gallery: [
      asset("case-assets/finance/finsight-streamlit-market-scan.png"),
      asset("case-assets/finance/finsight-streamlit-evidence.png"),
      asset("case-assets/finance/finsight-streamlit-evaluation.png"),
    ],
  },
  {
    slug: "histopathology-research-tooling",
    label: "Private research tooling",
    title: "Histopathology ML and Spatial QA",
    deck:
      "GPU-backed image-modeling workflows and browser-based inspection tools for unpublished biomedical research.",
    image: asset("case-assets/public-safe/cc0-pancreatic-histopathology.jpg"),
    imageAlt: "Public CC0 pancreatic H&E reference micrograph, not Reya Lab research data",
    imageCredit: "Public CC0 pancreatic H&E reference image; not study data",
    imageCreditUrl:
      "https://commons.wikimedia.org/wiki/File:Histopathology_of_pancreatic_well-differentiated_neuroendocrine_tumor_with_vesicular_and_salt-and-pepper_chromatin.jpg",
    artifact: asset("synthetic-spatial-qa.html"),
    artifactLabel: "Open synthetic QA demo",
    metrics: [
      ["GPU-backed", "batched model execution"],
      ["Slide-held-out", "evaluation design"],
      ["Canvas QA", "spatial inspection"],
    ],
    tags: ["PyTorch", "CUDA", "StarDist", "JavaScript Canvas", "Research QA"],
    problem:
      "Large pathology images create two engineering problems at once: experiments must run reliably for long periods, and spatial model output must remain inspectable rather than disappearing into aggregate tables.",
    built:
      "For unpublished research, I developed GPU-batched image-processing workflows with resumable slide-level execution and persisted artifacts, plus a browser QA interface for inspecting spatial output. The public demo uses generated regions and boundaries; the micrograph shown here is an external CC0 reference image, not study data or model output.",
    decisions: [
      "Designed evaluation around held-out source groups to reduce leakage from correlated image tiles.",
      "Separated heavy image processing from a lightweight serialized review artifact.",
      "Withheld real images, identifiers, model outputs, metrics, code, and weights from the public portfolio.",
    ],
    evaluation:
      "Unpublished research results are intentionally not reported here. The linked demo uses generated shapes and synthetic boundaries only.",
    availability:
      "Research code and data are private pending publication. The linked QA demo is synthetic, and the displayed micrograph is an independently published CC0 reference image.",
    gallery: [asset("case-assets/public-safe/histopathology-architecture.svg")],
  },
  {
    slug: "venture-outcomes",
    label: "Applied data science",
    title: "Venture Outcomes Under Censoring",
    deck:
      "An interactive analysis of startup outcomes that makes cohort timing, survivorship bias, and incomplete observation explicit.",
    image: asset("case-assets/investments/venture-artifact-cohort-section.png"),
    imageAlt: "Cohort analysis from the Venture Outcomes interactive report",
    repo: "https://github.com/rf2960/market-investment-visualization",
    repoLabel: "View repository",
    artifact: "https://rf2960.github.io/market-investment-visualization/",
    artifactLabel: "Open report",
    metrics: [
      ["Cohort-aware", "time-to-outcome framing"],
      ["Interactive", "market comparisons"],
      ["Reproducible", "report build"],
    ],
    tags: ["Python", "Quarto", "Data visualization", "Cohorts", "Bias analysis"],
    problem:
      "Naive startup-status comparisons mix mature and recent companies, making active status look like an outcome rather than incomplete observation.",
    built:
      "I reframed the analysis around founding cohorts and censoring, built reproducible summaries from the source dataset, and published an interactive report for comparing funding depth, market category, and observed outcomes.",
    decisions: [
      "Compared mature cohorts separately from recent companies.",
      "Kept descriptive association distinct from causal claims.",
      "Used interaction to support comparison without hiding the underlying sample structure.",
    ],
    evaluation:
      "The report emphasizes analytical validity and transparent caveats rather than a predictive success claim.",
    availability: "Public repository and live report.",
    gallery: [
      asset("case-assets/investments/venture-artifact-overview-section.png"),
      asset("case-assets/investments/venture-artifact-markets-section.png"),
    ],
  },
];
