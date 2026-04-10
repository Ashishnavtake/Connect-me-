export const navigation = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" }
];

export const profile = {
  name: "ASHISH",
  fullName: "Ashish Navtake",
  email: "ashishnavtake0@gmail.com",
  phone: "+91 9665433061",
  linkedin: "https://linkedin.com/in/ashish-navtake03",
  github: "https://github.com/ashishnavtake",
  gmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=ashishnavtake0@gmail.com",
  photo: "/images/ashish-hero.jpeg"
};

export const heroStats = [
  { label: "Models shipped", value: "18+" },
  { label: "Latency reduction", value: "42%" },
  { label: "Inference uptime", value: "99.9%" }
];

export const featuredProjects = [
  {
    title: "Retail Demand Command Center",
    category: "Forecasting + MLOps",
    summary:
      "Unified demand forecasting pipeline with drift alerts, scenario planning, and regional rollout controls.",
    problem:
      "Inventory planners were over-ordering during demand spikes and missing regional anomalies.",
    processing:
      "Merged POS, logistics, and campaign data into daily feature views with anomaly repair and lag windows.",
    architecture:
      "Temporal fusion transformer ensemble with Bayesian calibration and feature store backed retraining.",
    results: ["MAPE down 21%", "Stockouts down 17%", "Retraining time cut from 4h to 42m"],
    stack: ["PyTorch", "FastAPI", "Airflow", "Supabase"],
    accent: "from-emerald-300/30 via-emerald-500/10 to-transparent"
  },
  {
    title: "Support Insight Copilot",
    category: "RAG + NLP",
    summary:
      "LLM assistant for ticket triage, semantic retrieval, and answer drafting across support operations.",
    problem:
      "Agents needed faster context retrieval from fragmented docs and historical ticket threads.",
    processing:
      "Chunked multilingual docs, embedded past resolutions, and normalized customer metadata for retrieval.",
    architecture:
      "Hybrid semantic plus lexical retrieval with reranking, guardrails, and human-in-the-loop review.",
    results: ["First response time down 38%", "Deflection up 26%", "CSAT up 11 points"],
    stack: ["FastAPI", "Transformers", "Redis", "Docker"],
    accent: "from-sky-300/30 via-cyan-500/10 to-transparent"
  },
  {
    title: "Vision Quality Watch",
    category: "Computer Vision",
    summary:
      "Real-time defect detection for manufacturing lines with explainability overlays and operator feedback loops.",
    problem:
      "Quality teams were relying on manual inspection that missed fine-grained defects at speed.",
    processing:
      "Built augmentation-heavy datasets, active learning review queues, and edge-ready image preprocessing.",
    architecture:
      "CNN backbone with feature pyramid detection head and low-latency ONNX deployment on edge devices.",
    results: ["Precision 96.2%", "Review workload down 54%", "Inference under 90ms"],
    stack: ["OpenCV", "ONNX", "Weights & Biases", "AWS"],
    accent: "from-fuchsia-300/30 via-violet-500/10 to-transparent"
  }
];

export const architectureSteps = [
  {
    title: "Signal Intake",
    text: "Streaming events, text corpora, and business metadata enter the ingestion layer with schema validation."
  },
  {
    title: "Feature + Retrieval Layer",
    text: "Prepared features and vector indexes are refreshed through scheduled jobs and quality monitors."
  },
  {
    title: "Inference Services",
    text: "FastAPI exposes model endpoints with caching, tracing, and rollback-safe versioning."
  },
  {
    title: "Decision UX",
    text: "The portfolio and client dashboards surface confidence, rationale, and measurable outcomes."
  }
];

export const skillGroups = [
  {
    title: "AI / ML",
    items: [
      "Transformers",
      "CNNs",
      "RAG",
      "Time-Series",
      "Evaluation",
      "Generative AI",
      "Agentic AI",
      "NLP"
    ]
  },
  {
    title: "Engineering",
    items: ["CI/CD", "MLOps", "MySQL", "NoSQL", "System Design", "Testing"]
  },
  {
    title: "Tools",
    items: ["Docker", "HuggingFace", "W&B", "Vector Databases", "Data Analysis", "AWS"]
  }
];

export const timeline = [
  {
    period: "2024 - Present",
    title: "Freelance AI Engineer",
    detail:
      "Building end-to-end AI products as a freelancer, including multimodal systems, voice assistants, and applied ML services."
  },
  {
    period: "Current Focus",
    title: "ALM Research & Development",
    detail:
      "Working on an Audio Language Model that understands speech, detects background music and environmental sounds, and responds with richer context-aware intelligence."
  },
  {
    period: "Key Build",
    title: "MediScan AI+ & Voice AI Systems",
    detail:
      "Delivered practical AI solutions across clinical multimodal reasoning, voice interactions, and computer vision with FastAPI, Gemini API, Groq API, and YOLO."
  }
];

export const writingHighlights = [
  "MediScan AI+ for multimodal medical triage and smart clinical note generation",
  "AI Voice Assistant with low-latency STT, TTS, and modular task orchestration",
  "Helmet Detection System using YOLOv8 for real-time video safety monitoring"
];

export const focusAreas = [
  "Generative AI, agentic workflows, and multimodal system design.",
  "Freelance delivery across voice assistants, medical AI, and real-time vision use cases.",
  "Current ALM work focused on speech understanding, BGM detection, and intelligent responses."
];
