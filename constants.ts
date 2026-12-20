import { Project, Experience, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: "Savin Kumar N",
  title: "AI Developer / GenAI & LLM Developer",
  company: "Spotcheck Global",
  email: "savinkumarnsk10@gmail.com",
  phone: "+91-9597-934436",
  linkedin: "savinkumarn",
  github: "savinkumarnsk",
  location: "Coimbatore, India",
  summary:
    "AI Developer specializing in Generative AI, RAG, Graph RAG, and Agentic AI, with hands-on experience building production healthcare and insurance automation. Experienced in medical RAG systems, AI agents, parallel OCR document processing, PII anonymization, workflow automation, and high-performance backend engineering."
};

export const HERO_METRICS = [
  { label: "SQL → Postgres Migration", value: "5–6h → 30–40s", detail: "AsyncIO parallel workers", color: "emerald" },
  { label: "Payer Portals Automated", value: "50+ Portals", detail: "Playwright & HTTPX", color: "cyan" },
  { label: "Monthly Billing Volume", value: "1 Lakh+ / mo", detail: "n8n + 2-yr history check", color: "blue" },
  { label: "Career Velocity", value: "4 Months", detail: "Intern → AI Developer", color: "violet" }
] as const;

export const EXPERIENCES: Experience[] = [
  {
    role: "AI Developer / GenAI & LLM Developer",
    company: "Spotcheck Global",
    location: "Coimbatore, India",
    period: "Apr 2025 – Present",
    highlight: "Promoted from Intern to AI Developer within 4 months",
    points: [
      "Built a medical intelligence system with two RAG architectures: vector RAG on PostgreSQL pgvector and Graph RAG on LightRAG + Neo4j, for grounded medical question answering on the Axora.ai platform.",
      "Built an AI agent that ingests varied JSON and HTML responses from external APIs, analyzes their structure, and extracts the required fields into one standardized static JSON schema.",
      "Developed a parallel OCR pipeline with Tesseract and Python libraries to process medical documents at scale, feeding clean text into LLM and RAG systems.",
      "Built a standalone PII anonymization system using Microsoft Presidio that masks patient data before any AI step, including scraped data, so sensitive information never reaches an LLM.",
      "Automated 50+ payer portals with Playwright and HTTPX for insurance verification, using async processing, queues, and circuit-breaker patterns.",
      "Built an n8n insurance billing agent that processes 1 lakh+ patient records per month from CSV, using CPT codes, descriptions, and departments to generate outpatient bills for UAE hospitals, and checks 2 years of history to classify first visits and follow-ups.",
      "Cut a SQL-to-PostgreSQL data migration from 5–6 hours to 30–40 seconds by redesigning the multi-join process into parallel AsyncIO workers.",
      "Designed an AI-powered error-handling flow in n8n: failures route to an agent that identifies what failed, where, and why, then emails the responsible developers across production and development.",
      "Promoted from Intern to AI Developer within 4 months for contributions to production AI systems."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Data Migration Optimization (SQL to PostgreSQL)",
    category: "Automation & Data",
    tech: ["Python", "AsyncIO", "PostgreSQL", "SQL", "Data Migration"],
    description: [
      "Optimized a SQL to PostgreSQL migration involving multiple complex joins that previously took 5 to 6 hours per database.",
      "Redesigned the migration pipeline with AsyncIO parallel processing for concurrent execution."
    ],
    impact: "Cut migration time from 5–6 hours to 30–40 seconds per database, completing large multi-year migrations in under a minute."
  },
  {
    title: "Medical Intelligence System using RAG (pgvector)",
    category: "RAG & AI",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "LangChain", "Embeddings", "RAG"],
    description: [
      "Built a medical question answering system using retrieval-augmented generation on PostgreSQL pgvector.",
      "Implemented vector embeddings and semantic search to retrieve relevant medical context on the Axora.ai platform."
    ],
    impact: "Delivers grounded, context-aware answers from medical data using semantic search."
  },
  {
    title: "Medical Knowledge Base using Graph RAG (LightRAG)",
    category: "RAG & AI",
    tech: ["Python", "LightRAG", "Neo4j", "Graph RAG", "Knowledge Graphs", "LLMs"],
    description: [
      "Built a second RAG system using LightRAG and Neo4j for structured medical knowledge retrieval.",
      "Combined knowledge-graph relationships with semantic search across connected medical information."
    ],
    impact: "Improved answer quality on connected medical information by combining graph relationships with vector search."
  },
  {
    title: "Insurance Billing Automation Agent",
    category: "Automation & Data",
    tech: ["n8n", "Python", "FastAPI", "CSV Processing", "Workflow Automation"],
    description: [
      "Built an n8n automation that processes 1 lakh+ patient records per month from CSV files.",
      "Uses CPT code, description, and department to generate outpatient bills for UAE hospitals while checking the previous 2 years of data to identify first visits and follow-ups."
    ],
    impact: "Automated outpatient billing for 1 lakh+ monthly patient records with 2-year historical first-visit and follow-up detection."
  },
  {
    title: "Payer Portal Scraping and Automation",
    category: "Automation & Data",
    tech: ["Python", "Playwright", "HTTPX", "AsyncIO", "Web Scraping", "Automation"],
    description: [
      "Automated data collection and insurance verification across 50+ payer portals using Playwright and HTTPX.",
      "Implemented async processing, queues, and circuit-breaker patterns for speed and reliability."
    ],
    impact: "Streamlined insurance verification across 50+ payer portals with high speed and fault-tolerant reliability."
  },
  {
    title: "Patient Data Anonymization System",
    category: "Automation & Data",
    tech: ["Python", "Presidio", "PII Detection", "Data Privacy", "LLM Security"],
    description: [
      "Built a standalone anonymizer using Microsoft Presidio to detect and mask sensitive patient data.",
      "Sanitizes all inputs—including scraped data—before they reach any LLM or AI workflow."
    ],
    impact: "Ensures private patient information is never exposed to LLMs or downstream AI workflows."
  },
  {
    title: "Parallel OCR Document Processing",
    category: "RAG & AI",
    tech: ["Python", "Tesseract", "OCR", "Parallel Processing", "Document Processing"],
    description: [
      "Built an OCR system with parallel processing using Tesseract to convert medical documents into clean text.",
      "Produces clean text output ready to serve as input for LLM and RAG pipelines."
    ],
    impact: "Accelerated medical document conversion into clean, structured text for LLM and RAG pipelines."
  },
  {
    title: "AI Agent for JSON/HTML Data Standardization",
    category: "AI Agents",
    tech: ["Python", "LLMs", "AI Agents", "Prompt Engineering", "JSON", "HTML Parsing"],
    description: [
      "Built an AI agent that ingests JSON and HTML responses in varying formats from external APIs.",
      "Analyzes response structure and extracts required fields into one standard static JSON output."
    ],
    impact: "Standardized inconsistent external API responses into a single predictable static JSON format."
  },
  {
    title: "AI-Powered Error Handling for n8n Workflows",
    category: "AI Agents",
    tech: ["n8n", "AI Agents", "LLMs", "Error Handling", "Monitoring", "Automation"],
    description: [
      "Built an error flow that sends any failure in an n8n workflow directly to an AI agent.",
      "Diagnoses what failed, where, and why, then emails the responsible developers in both production and development."
    ],
    impact: "Delivers proactive root-cause failure alerts to developers in production and development before anyone else notices."
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Generative AI & Agentic AI",
    items: [
      "LLMs",
      "AI Agents",
      "Multi-Agent Systems",
      "Agent Orchestration",
      "Prompt Engineering",
      "RAG",
      "Graph RAG",
      "Function Calling",
      "Tool Integration",
      "LLM Evaluation",
      "Local/On-Premise LLMs"
    ]
  },
  {
    category: "AI Frameworks",
    items: [
      "LangChain",
      "LangGraph",
      "LightRAG",
      "LlamaIndex",
      "AutoGen",
      "CrewAI",
      "Hugging Face",
      "OpenAI API",
      "Claude"
    ]
  },
  {
    category: "NLP, OCR & Data Privacy",
    items: [
      "Tesseract",
      "Parallel OCR",
      "Document Intelligence",
      "Presidio (PII Anonymization)",
      "NLP",
      "Embeddings",
      "Knowledge Graphs",
      "PyTorch",
      "Scikit-learn"
    ]
  },
  {
    category: "Databases & Retrieval",
    items: [
      "PostgreSQL",
      "pgvector",
      "Neo4j",
      "Pinecone",
      "ChromaDB",
      "Weaviate",
      "MySQL",
      "MongoDB",
      "Redis",
      "Semantic Search"
    ]
  },
  {
    category: "Backend, Cloud & MLOps",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Microservices",
      "AsyncIO",
      "HTTPX",
      "Docker",
      "CI/CD",
      "Azure"
    ]
  },
  {
    category: "Automation & Programming",
    items: [
      "Python",
      "SQL",
      "C++",
      "JavaScript",
      "Bash",
      "n8n",
      "Playwright",
      "BeautifulSoup",
      "Scrapy",
      "Web Scraping"
    ]
  }
];

export const EDUCATION: Education = {
  degree: "B.Tech – Artificial Intelligence & Data Science",
  institution: "Hindusthan Institute of Technology",
  location: "Coimbatore, India",
  period: "Jul 2021 – Apr 2025",
  cgpa: "8.61 / 10",
  coursework: [
    "Deep Learning",
    "Machine Learning",
    "NLP",
    "Computer Vision",
    "Data Structures",
    "DBMS"
  ]
};
