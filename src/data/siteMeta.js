export const siteMeta = {
  title: "Ruochen Feng - Data Science, ML Systems, and Data-Intensive Engineering",
  description:
    "Ruochen Feng builds reliable data, machine-learning, and AI systems across forecasting, evidence retrieval, and research software.",
  url: "https://ruochenfeng.com/",
  image: "https://ruochenfeng.com/og.png",
};

export const staticRoutes = [
  {
    path: "/",
    title: siteMeta.title,
    description: siteMeta.description,
  },
  {
    path: "/resume/",
    title: "Resumes - Ruochen Feng",
    description:
      "Ruochen Feng's resumes for data science, applied ML, ML systems, and data-intensive software engineering roles.",
  },
  {
    path: "/projects/rentguard-ai/",
    title: "RentGuard AI - Ruochen Feng",
    description:
      "A team-built, evidence-grounded lease review agent with cited extraction, exact cost calculations, and explicit unknowns.",
  },
  {
    path: "/projects/commonground-nyc/",
    title: "CommonGround NYC - Ruochen Feng",
    description:
      "A two-stage team project that compares commute fairness and researches feasible NYC cafes with cited, bounded agents.",
  },
  {
    path: "/projects/pubmind-biomedical-evidence/",
    title: "PubMind Biomedical Evidence - Ruochen Feng",
    description:
      "A stateful biomedical evidence workflow combining PubMed retrieval, BioMistral classification, durable review state, and human verification.",
  },
  {
    path: "/projects/finsight-rag/",
    title: "FinSight RAG - Ruochen Feng",
    description:
      "A source-auditable financial news retrieval system with evidence ledgers, counter-evidence checks, and forward-return evaluation.",
  },
  {
    path: "/projects/histopathology-research-tooling/",
    title: "Histopathology Research Tooling - Ruochen Feng",
    description:
      "Public-safe case studies of a GPU-backed pancreatic H&E modeling pipeline and a browser-based StarDist spatial QA viewer.",
  },
  {
    path: "/projects/venture-outcomes/",
    title: "Venture Outcomes Under Censoring - Ruochen Feng",
    description:
      "A cohort-aware analysis of startup outcomes that makes incomplete observation and survivorship bias explicit.",
  },
];
