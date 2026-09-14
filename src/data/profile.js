import { asset } from "../utils/asset";


export const links = {
  github: "https://github.com/rf2960",
  linkedin: "https://www.linkedin.com/in/ruochenfeng/",
  email: "mailto:rf2960@columbia.edu",
  resumes: {
    dataScience: `${asset("Feng_Resume_DS.pdf")}?v=20260913`,
    softwareEngineering: `${asset("Feng_Resume_SWE.pdf")}?v=20260913`,
  },
};

export const navItems = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Selected work" },
  { id: "research", label: "Research" },
  { id: "education", label: "About" },
];

export const profileFacts = [
  ["Experience", "Google Maps · Data Scientist Intern · Summer 2026"],
  ["Education", "Columbia M.S. Data Science · Dec 2026"],
  ["Focus", "Data science · ML systems · data-intensive engineering"],
];

export const capabilities = [
  {
    title: "Forecasting and product analytics",
    text: "Residual modeling, backtesting, experimentation, causal inference, and diagnostic analysis",
  },
  {
    title: "ML and AI systems",
    text: "PyTorch, scikit-learn, Hugging Face, retrieval-grounded LLM workflows, and human review",
  },
  {
    title: "Data and backend engineering",
    text: "Python, SQL, Spark, Kafka, Flask, SQLite, PostgreSQL, AWS, and GCP",
  },
  {
    title: "Research engineering",
    text: "GPU batching, reproducible evaluation, resumable jobs, spatial outputs, and browser-based QA",
  },
];
