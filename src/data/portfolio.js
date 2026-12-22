// ─────────────────────────────────────────────────────────────
// THE DIVE LOG — a portfolio staged as a deep-sea descent.
// The framing is a dive; the substance is honest. Finds are
// capabilities, roles are dive sites, tools are the gear
// locker, and contact is the lit habitat on the seafloor.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Jumana Baharul",
  role: "AI Engineer",
  focus: "Machine learning · Generative AI & retrieval · Full-stack",
  location: "Chennai, India",
  email: "jumanabaharul@gmail.com",
  github: "https://github.com/JumanaBaharul/",
  linkedin: "https://linkedin.com/in/jumana-baharul/",
  leetcode: "https://leetcode.com/u/Jumana_Baharul/",
  education: {
    school: "Shiv Nadar University, Chennai",
    degree: "B.Tech — Artificial Intelligence & Data Science",
    period: "2022 — 2026",
    cgpa: "8.845 / 10",
  },
};

export const title = {
  label: "DIVE LOG · 001",
  name: "JUMANA BAHARUL",
  tagline: "I build grounded AI systems for developers and operations teams.",
  sub: "With RepoLens, developers can verify an answer against the exact lines of code in the revision they asked about.",
  pressStart: "VIEW PROJECTS",
  skip: "Get in touch",
};

export const courses = [
  {
    period: "Apr 2026 — Present",
    org: "Sorim Technologies",
    role: "Software Engineer — AI Platform",
    current: true,
  },
  {
    period: "Aug — Oct 2025",
    org: "Infosys Springboard",
    role: "Artificial Intelligence Intern",
    summary: "Built a shipment delay predictor for logistics teams. The interface supports individual and batch predictions and explains likely reasons for delays.",
    learned: [
      "Built a shipment delay predictor with risk scores and likely causes of delay",
      "Shipped both real-time and batch prediction modes",
    ],
    stack: ["Python", "XGBoost", "Streamlit"],
  },
  {
    period: "Jun — Jul 2025",
    org: "AICTE",
    role: "Artificial Intelligence Intern",
    summary: "Built a salary prediction dashboard with automated data preparation and feature engineering for individual and batch estimates.",
    learned: [
      "End-to-end salary prediction with automated preprocessing and feature engineering",
      "Single and batch prediction paths through an interactive dashboard",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
  },
  {
    period: "May — Jul 2025",
    org: "Outlook Publishing",
    role: "Data Analyst Intern",
    summary: "Analysed subscription patterns by brand and demographic group. Forecast churn over three years to identify periods with the highest renewal risk.",
    learned: [
      "Built subscription dashboards by brand and demographic group",
      "Three-year churn forecasting that identified critical expiry windows",
    ],
    stack: ["Tableau", "Forecasting", "SQL"],
  },
  {
    period: "Dec 2024 — Apr 2025",
    org: "LedgerBooks",
    role: "Junior Web Developer Intern",
    summary: "Built React interfaces and Node.js services for a cryptocurrency accounting module backed by Cassandra.",
    learned: [
      "React front end for a crypto-accounting module",
      "Node.js services and data handling in a Cassandra environment",
    ],
    stack: ["React", "Node.js", "Cassandra"],
  },
  {
    period: "Dec 2023 — Nov 2024",
    org: "SportJacks",
    role: "Full Stack Developer Intern",
    summary: "Developed Next.js interfaces and Node.js APIs with Express. Improved page performance and responsive layouts across devices.",
    learned: [
      "Next.js interfaces alongside Node.js and Express services",
      "Responsiveness and performance improvements across devices",
    ],
    stack: ["Next.js", "Node.js", "Express"],
  },
];

// ── WORLD 1-4 · GEAR LOCKER — tools as equipment ────────────
export const inventory = [
  { item: "mask", name: "Machine learning", note: "Training, evaluating and shipping learned systems", items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "XGBoost", "OpenCV"] },
  { item: "tank", name: "Generative AI & retrieval", note: "Grounding, retrieval, orchestration, evaluation", items: ["OpenAI", "Anthropic", "Gemini", "Groq", "RAG", "Embeddings", "Whisper"] },
  { item: "sonar", name: "Backend & full stack", note: "The services and interfaces around the model", items: ["Go", "Python", "TypeScript", "FastAPI", "React", "Next.js", "Node.js"] },
  { item: "chest", name: "Infrastructure & data", note: "Storage, delivery and the checks that keep it honest", items: ["MongoDB", "PostgreSQL", "Supabase", "Docker", "GitHub Actions", "Playwright"] },
];

// ── Side quests — earlier work, kept short ──────────────────
export const bonus = [
  { name: "ShipmentSure", note: "Delivery punctuality prediction", repo: "https://github.com/JumanaBaharul/ShipmentSure" },
  { name: "MedBot", note: "Embeddings versus a fine-tuned transformer", repo: "https://github.com/JumanaBaharul/Health-Diagnosis-Assisstant" },
  { name: "Chest X-ray screening", note: "Multi-architecture CNN comparison", repo: "https://github.com/JumanaBaharul/COVID-19-Diagnosis-Using-Chest-X-rays" },
  { name: "Tamper detection", note: "Error-level analysis with CNNs", repo: "https://github.com/JumanaBaharul/Image-Forgery-Detection" },
  { name: "Behavioural risk", note: "Sparse autoencoder with gradient boosting", repo: "https://github.com/JumanaBaharul/Child-Mind-Institute---Problematic-Internet-Use" },
  { name: "Demand forecasting", note: "Classical and recurrent baselines", repo: "https://github.com/JumanaBaharul/Demand-Forecasting" },
  { name: "Information spread", note: "Graph neural networks over claim propagation", repo: "https://github.com/JumanaBaharul/Graph-Based-Rumor-and-Misinformation-Propagation" },
  { name: "Salary prediction", note: "End-to-end tabular pipeline with a dashboard", repo: "https://github.com/JumanaBaharul/Employee-Salary-Prediction" },
];

export const clear = {
  stamp: "DIVE LOGGED",
  headline: "Let's talk.",
  body: "For AI engineering roles, collaborations or questions about a project, send me an email.",
  availability: "AI engineering",
  quote: "If it can't say \"I don't know\", it isn't done.",
  nextLevel: "CHENNAI, INDIA",
};

export const footer = {
  note: "© 2026 Jumana Baharul · Chennai, India",
};
