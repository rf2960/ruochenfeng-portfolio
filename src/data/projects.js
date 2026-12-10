import { asset } from "../utils/asset";

export const projects = [
  {
    slug: "rentguard-ai",
    label: "Evidence-grounded agent · Team project",
    title: "RentGuard AI",
    deck:
      "A pre-signing lease review that separates confirmed costs, possible charges, and questions a renter still needs answered.",
    image: asset("case-assets/rentguard/lease-review-flow.svg"),
    imageAlt: "Illustration of a lease moving through cited extraction, exact cost calculation, agent review, and a report with explicit unknowns",
    repo: "https://github.com/yc4745-jpg/rentguard-ai",
    repoLabel: "Team repository",
    artifact: "https://rentguard-ai-1053619589756.us-east1.run.app/",
    artifactLabel: "Try RentGuard",
    secondaryLink: "https://github.com/yc4745-jpg/rentguard-ai/pulls?q=is%3Apr+author%3Arf2960+is%3Amerged",
    secondaryLinkLabel: "My merged PRs",
    metrics: [
      ["12 / 12", "offline eval cases"],
      ["PDF + TXT", "cited parsing"],
      ["Decimal", "cost arithmetic"],
    ],
    tags: ["Python", "Streamlit", "Gemini", "Semantic RAG", "Cloud Run"],
    problem:
      "A renter can see the advertised monthly rent while missing a fee, a conditional penalty, or an attachment that changes the real decision. A fluent summary alone does not show which claims come from the lease.",
    built:
      "Our three-person team built a lease-review agent that extracts cited terms, calculates supported costs in code, checks optional NYC building records, investigates concerns, and subjects its findings to a Critic and publication guardrails. The report keeps unresolved amounts visible instead of silently treating them as zero.",
    team:
      "I owned PDF/TXT parsing, Decimal cost utilities, sample inputs, and document/cost checks. I also tested a real lease and merged follow-up fixes for partial reviews, conditional charges, and utility checkbox handling. Andrew led architecture, integration, evaluation, UI, and deployment; Wenyu built building-data, Investigator, Critic, and guardrail modules.",
    decisions: [
      "Kept monetary arithmetic and fee applicability in deterministic code, so a contingent charge cannot quietly inflate a required total.",
      "Retained page-level evidence and explicit Unknown values when a lease omits an amount or a document cannot be fully read.",
      "Used bounded model calls and a disclosed partial-result path when a long lease exceeds a review stage's time budget.",
    ],
    evaluation:
      "The recorded offline suite passed 12 of 12 cases, and a separate live lease review exposed fee-classification issues that were fixed and retested. Those checks demonstrate particular behaviors; they do not measure legal accuracy across leases or establish that every extracted clause is correct.",
    availability:
      "The public team repository is the canonical source and the Cloud Run demo is available. Built-in sample reports are synthetic. Real lease uploads should remain private, and the report is a review aid rather than legal advice.",
    gallery: [],
  },
  {
    slug: "commonground-nyc",
    label: "Multi-agent decision support · Team project",
    title: "CommonGround NYC",
    deck:
      "A meetup agent that exposes who bears the commute burden, then researches cafes against each person's actual constraints.",
    image: asset("case-assets/commonground/research-evidence-synthetic.png"),
    imageAlt: "Synthetic CommonGround research example showing a cafe evidence card and an explicit missing opening-hours conclusion",
    repo: "https://github.com/rf2960/commonground-nyc-research",
    repoLabel: "Project 2 code",
    artifact: "https://commonground-nyc-research-1053619589756.us-east1.run.app/",
    artifactLabel: "Try research agent",
    secondaryLink: "https://github.com/rf2960/commonground-nyc",
    secondaryLinkLabel: "Project 1 code",
    metrics: [
      ["7", "tools in Project 1"],
      ["5", "agent instances in Project 2"],
      ["50 / 50", "fixed-data contract cases"],
    ],
    tags: ["Python", "Multi-agent", "Google Routes", "Google Places", "Evaluation"],
    problem:
      "A geographic midpoint can ask one friend to travel much longer than everyone else. Even a fair area is not useful if its cafes fail individual commute limits, price or rating constraints, or opening-hours evidence.",
    built:
      "In Project 1 our team compared fairness, total travel time, and cafe quality with seven transparent tools. Project 2 extended that system with a Lead, three parallel Researchers, and a Writer. A bounded second round can expand the search or check an exact cafe route, while the final answer cites provider evidence and reports missing facts.",
    team:
      "I built the Project 1 fairness objective and helped integrate the decision UI and deployment. For Project 2 I owned Lead/Writer orchestration, the parallel runner, MTA-backed expansion, and integration and evaluation work. Andrew owned transit and exact-route research; Wenyu owned cafe research, opening evidence, and the evidence UI.",
    decisions: [
      "Showed per-person commute times beside each objective so the group can see whose time a recommendation uses.",
      "Kept hard feasibility checks in code and limited the research loop to one justified follow-up.",
      "Treated missing opening hours or route evidence as a gap, never as proof that a cafe meets the request.",
    ],
    evaluation:
      "The 50 provenance-recorded fixed-data contract cases passed, and public Cloud Run smoke runs exercised real Places and Routes calls. The screenshot is a synthetic missing-evidence example. Live availability and travel estimates can change, so the fixed-data score is not a field accuracy rate.",
    availability:
      "Both course-stage repositories and their public demos are available. The case study links to the Project 2 service and to each stage's code; live provider results depend on current data and service availability.",
    gallery: [],
  },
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
    title: "Histopathology Research Tooling",
    deck:
      "A GPU-backed H&E modeling pipeline and a browser-based spatial QA viewer for active biomedical research.",
    metaDescription:
      "Public-safe case studies of a GPU-backed pancreatic H&E modeling pipeline and a browser-based StarDist spatial QA viewer.",
    image: asset("case-assets/public-safe/cc0-pancreatic-histopathology.jpg"),
    imageAlt: "Public CC0 pancreatic H&E reference micrograph, not Reya Lab research data",
    imageCredit:
      "Public-safe representative visual; no study data, sample identifiers, or unpublished results shown. CC0 reference image.",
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
      "I developed two related systems: a CUDA-backed PyTorch workflow for slide-aware H&E modeling, and a lightweight browser viewer for inspecting serialized StarDist boundaries. The public materials preserve the engineering ideas without exposing study data or unpublished results.",
    decisions: [
      "Designed evaluation around held-out source groups to reduce leakage from correlated image tiles.",
      "Separated heavy image processing from a lightweight serialized review artifact.",
      "Kept the browser artifact independent from heavy image processing so review did not require the training environment.",
    ],
    evaluation:
      "Unpublished research results are intentionally not reported here. The linked demo uses generated shapes and synthetic boundaries only.",
    availability:
      "Research code, study data, model weights, and unpublished results remain private pending publication. The linked QA demo is synthetic, and the displayed micrograph is an independently published CC0 reference image.",
    subcases: [
      {
        title: "Pancreas H&E Modeling Pipeline",
        image: asset("case-assets/public-safe/histopathology-architecture.svg"),
        imageAlt: "Public-safe architecture diagram for the pancreatic H&E modeling workflow",
        caption:
          "Public-safe representative visual; no study data, sample identifiers, or unpublished results shown.",
        summary:
          "A slide-aware PyTorch workflow built for long-running experiments on correlated pathology tiles.",
        points: [
          "Validated tile manifests and preserved source-slide grouping before training.",
          "Used CUDA batching, multi-worker data loading, persisted checkpoints, and resumable fold execution.",
          "Recorded configurations, split logic, evaluation caveats, and output provenance in model-card-style documentation.",
        ],
      },
      {
        title: "StarDist Spatial QA Viewer",
        image: asset("case-assets/public-safe/synthetic-spatial-overlay.svg"),
        imageAlt: "Synthetic nuclear segmentation boundaries in a browser review interface",
        caption:
          "Public-safe representative visual; no study data, sample identifiers, or unpublished results shown.",
        summary:
          "A browser inspection layer for reviewing large-image segmentation output without reopening the compute pipeline.",
        points: [
          "Serialized centroids, polygon boundaries, and patch-level summaries into lightweight review artifacts.",
          "Rendered Canvas overlays with region selection, threshold inspection, and boundary visibility controls.",
          "Separated automated segmentation from human review so questionable regions remained easy to inspect.",
        ],
      },
    ],
    gallery: [],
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
