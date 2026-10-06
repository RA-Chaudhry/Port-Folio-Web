export const personalInfo = {
  name: "Muhammad Ramzan",
  brandName: "M. RAMZAN",
  title: "AI Engineer | Python Backend Developer",
  taglines: [
    "AI Engineer & Python Backend Developer",
    "RAG Pipelines & LLM Integration Specialist",
    "FastAPI, Celery & Redis Async Backends",
    "Industrial SCADA Automation Exposure"
  ],
  location: "Karachi, Pakistan",
  email: "ramzan.builds@gmail.com",
  phone: "+92 345 9543855",
  whatsappUrl: "https://wa.me/923459543855",
  github: "https://github.com/RA-Chaudhry",
  summary: "AI/Automation-focused Python developer who designs and builds LLM-powered systems: RAG pipelines, AI agents and asynchronous backend services. Experienced in integrating OpenAI, Gemini, Claude and Groq APIs using FastAPI, Celery, Redis and vector databases (ChromaDB, Pinecone, FAISS). Comfortable owning a project end-to-end, from prompt design and retrieval architecture to async orchestration, with basic working knowledge of AWS. Industrial exposure from a SCADA internship at Pakistan's first fully automated oil terminal. Seeking an AI / Python backend internship in Pakistan to build reliable, cost-efficient AI systems."
};

export const technicalSkills = [
  {
    category: "AI / GenAI",
    icon: "Brain",
    accent: "neon-cyan",
    items: [
      "RAG",
      "AI Agents",
      "LLM Integration",
      "Prompt Engineering",
      "Embeddings",
      "Vector Search",
      "Hybrid Retrieval (BM25 + RRF)",
      "Reranking",
      "NLP"
    ]
  },
  {
    category: "LLM APIs",
    icon: "Sparkles",
    accent: "neon-pink",
    items: [
      "OpenAI",
      "Gemini",
      "Claude",
      "Groq"
    ]
  },
  {
    category: "Backend",
    icon: "Server",
    accent: "neon-purple",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "Celery",
      "WebSockets",
      "SQLAlchemy",
      "Pydantic",
      "JWT"
    ]
  },
  {
    category: "Databases & Vector Stores",
    icon: "Database",
    accent: "neon-cyan",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Redis",
      "ChromaDB",
      "Pinecone",
      "FAISS"
    ]
  },
  {
    category: "Cloud / DevOps",
    icon: "Layers",
    accent: "neon-purple",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "AWS (basic)"
    ]
  },
  {
    category: "Tools & Libraries",
    icon: "Cpu",
    accent: "neon-pink",
    items: [
      "FFmpeg",
      "yt-dlp",
      "PyMuPDF",
      "Docling",
      "Sentence Transformers"
    ]
  }
];

export const architecturePipelines = [
  {
    id: "rag-pipeline",
    name: "AI Research Assistant — Hybrid RAG Workflow",
    subtitle: "Dense + BM25 + Reciprocal Rank Fusion + FlashRank Reranker",
    badge: "RAG Architecture",
    description: "Semantic search over PDFs returning citation-based answers with passage retrieval and fallback LLMs.",
    steps: [
      {
        num: "01",
        title: "Document Parsing",
        tech: "Docling / PyMuPDF",
        desc: "Extract text and structured document hierarchy from PDF files."
      },
      {
        num: "02",
        title: "Hybrid Retrieval",
        tech: "BM25 + Dense Vectors",
        desc: "Dual-retrieval combining keyword-matching (BM25) and semantic vector search."
      },
      {
        num: "03",
        title: "Reciprocal Rank Fusion",
        tech: "RRF Algorithm",
        desc: "Merge dense and sparse search rankings into an optimal unified score distribution."
      },
      {
        num: "04",
        title: "Passage Reranking",
        tech: "FlashRank",
        desc: "Cross-encoder reranking of candidate passages for maximum precision."
      },
      {
        num: "05",
        title: "Fallback LLM Generation",
        tech: "Groq / Gemini",
        desc: "Generate citation-anchored answers with automatic fallback across providers for continuity."
      }
    ]
  },
  {
    id: "docuclip-pipeline",
    name: "DocuClip — Async Video Intelligence Pipeline",
    subtitle: "FastAPI + Celery + Redis Non-Blocking Architecture",
    badge: "Async Workflow",
    description: "Asynchronous processing pipeline to analyze long-form YouTube videos and generate short-form clips.",
    steps: [
      {
        num: "01",
        title: "API Ingestion",
        tech: "FastAPI + Pydantic",
        desc: "Validates YouTube URL and enqueues task asynchronously."
      },
      {
        num: "02",
        title: "Async Task Dispatch",
        tech: "Celery + Redis",
        desc: "Offloads processing to background worker, keeping main API thread non-blocking."
      },
      {
        num: "03",
        title: "Transcript & Hook Detection",
        tech: "OpenAI / Claude",
        desc: "Analyzes transcripts to detect high-engagement hooks and timestamp cutpoints."
      },
      {
        num: "04",
        title: "Video Generation",
        tech: "FFmpeg + yt-dlp",
        desc: "Extracts media and renders short-form .mp4 clips."
      },
      {
        num: "05",
        title: "Self-Repair Verification",
        tech: "ensure_clip_files_exist",
        desc: "Retry and fallback download configurations to prevent failures and ensure clip availability."
      }
    ]
  },
  {
    id: "voice-receptionist",
    name: "AI Receptionist — Logic Pulse Workflow",
    subtitle: "FastAPI + WebSockets + STT/TTS Conversational Flow",
    badge: "Conversational Flow",
    description: "Conversational AI receptionist supporting real-time dialogue and appointment handling.",
    steps: [
      {
        num: "01",
        title: "Audio Streaming",
        tech: "WebSockets",
        desc: "Bidirectional real-time audio and text streaming."
      },
      {
        num: "02",
        title: "Speech Processing",
        tech: "STT / TTS",
        desc: "Converts voice to text for intent processing and synthesizes replies."
      },
      {
        num: "03",
        title: "Intent & Entity Handling",
        tech: "LLMs + FastAPI",
        desc: "Extracts appointment slots, caller intents, and conversation state."
      },
      {
        num: "04",
        title: "Database Persistence",
        tech: "SQLAlchemy",
        desc: "Validates appointment slots, handles backend errors, and persists data."
      }
    ]
  }
];

export const projects = [
  {
    id: "ai-research-assistant",
    title: "AI Research Assistant — RAG-based Document Q&A",
    tagline: "Semantic search over PDFs with citation-based answers",
    category: "ai",
    featured: true,
    status: "RAG Project",
    role: "AI Developer",
    desc: "Built a RAG assistant for semantic search over PDFs, returning citation-based answers with precise passage and page retrieval.",
    highlights: [
      "Built a RAG assistant for semantic search over PDFs, returning citation-based answers with precise passage and page retrieval.",
      "Implemented hybrid retrieval (dense + BM25 + Reciprocal Rank Fusion) with reranking, plus fallback LLM providers for reliability and service continuity."
    ],
    tech: ["Python", "FastAPI", "RAG", "PyMuPDF", "Docling", "Sentence Transformers", "BM25", "RRF", "FlashRank", "SQLite", "Groq", "Gemini"],
    github: "https://github.com/RA-Chaudhry",
    architectureId: "rag-pipeline"
  },
  {
    id: "docuclip",
    title: "DocuClip — AI Video Intelligence & Viral Clip Generator",
    tagline: "Automated async pipeline for long-form video analysis",
    category: "backend",
    featured: true,
    status: "Async Pipeline",
    role: "Python / Backend Developer",
    desc: "Built an automated pipeline using FastAPI, Celery and Redis to analyze long-form YouTube videos asynchronously, keeping the main API thread non-blocking.",
    highlights: [
      "Built an automated pipeline using FastAPI, Celery and Redis to analyze long-form YouTube videos asynchronously, keeping the main API thread non-blocking.",
      "Integrated OpenAI and Claude LLMs for transcript analysis and hook detection, then generated short-form .mp4 clips with FFmpeg.",
      "Designed a self-repair mechanism (ensure_clip_files_exist) with retry and fallback download configurations to reduce failures and prevent crashes; exploring AWS for scalable deployment."
    ],
    tech: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "SQLAlchemy", "Pydantic", "FFmpeg", "yt-dlp", "OpenAI", "Claude"],
    github: "https://github.com/RA-Chaudhry",
    architectureId: "docuclip-pipeline"
  },
  {
    id: "ai-receptionist",
    title: "AI Receptionist — Logic Pulse (ongoing)",
    tagline: "Conversational interactions & appointment handling with WebSockets",
    category: "voice",
    featured: true,
    status: "Ongoing Project",
    role: "AI / Backend Developer",
    desc: "Developing an AI receptionist with FastAPI, LLMs, STT/TTS and WebSockets, supporting conversational interactions and appointment handling.",
    highlights: [
      "Developing an AI receptionist with FastAPI, LLMs, STT/TTS and WebSockets, supporting conversational interactions and appointment handling.",
      "Implemented conversation flow, intent/entity handling, appointment validation, database persistence and backend error handling; voice/SMS integrations and production hardening are in progress."
    ],
    tech: ["Python", "FastAPI", "LLMs", "STT/TTS", "WebSockets", "SQLAlchemy"],
    github: "https://github.com/RA-Chaudhry",
    architectureId: "voice-receptionist"
  },
  {
    id: "voice-translator",
    title: "Voice Translator (Urdu ↔ English)",
    tagline: "Speech-to-speech translation pipeline",
    category: "voice",
    featured: false,
    status: "Project",
    role: "Python Developer",
    desc: "Speech-to-speech translation pipeline leveraging transcriptions, prompt-based translations, and audio voice synthesis.",
    highlights: [
      "Real-time speech-to-speech translation pipeline leveraging high-quality transcriptions, prompt-based translations, and audio voice synthesis."
    ],
    tech: ["Python", "Whisper STT", "Gemini API", "Edge TTS"],
    github: "https://github.com/RA-Chaudhry/Voice_Translater"
  },
  {
    id: "project-similarity",
    title: "Project Similarity Analyzer",
    tagline: "Document similarity matching using Sentence Transformers",
    category: "ai",
    featured: false,
    status: "Project",
    role: "NLP Developer",
    desc: "Academic plagiarism checking application using sentence transformers for semantic layout analysis and document similarity matching.",
    highlights: [
      "Academic plagiarism checking application using sentence transformers for semantic layout analysis and document similarity matching."
    ],
    tech: ["Flask", "SBERT", "Transformers", "Python"],
    github: "https://github.com/RA-Chaudhry/Project-Similarity-Analyser"
  }
];

export const experiences = [
  {
    role: "SCADA Operations Intern",
    company: "Stingray Technologies",
    location: "Deployed at Pakistan State Oil (PSO) Terminal — Pakistan's first fully automated oil terminal, Faisalabad",
    period: "Dec 2025 – Mar 2026",
    badge: "SCADA Operations",
    type: "Internship",
    description: "Deployed at Pakistan State Oil (PSO) Terminal — Pakistan's first fully automated oil terminal, Faisalabad",
    points: [
      "Monitored real-time industrial SCADA systems in a live automated terminal, supporting continuous uptime and operational safety.",
      "Assisted with SCADA-to-database integration, data logging, automated reporting and alarm/parameter monitoring, coordinating with engineers on new features."
    ],
    tech: ["SCADA Systems", "Database Integration", "Data Logging", "Parameter Monitoring"]
  },
  {
    role: "Python Developer (Intern)",
    company: "Madtronics Software House",
    location: "Sahiwal, Pakistan",
    period: "Jan 2023 – Mar 2023",
    badge: "Python Internship",
    type: "Internship",
    description: "Developed and maintained Python-based automation tools to solve real-world problems.",
    points: [
      "Developed and maintained Python-based automation tools to solve real-world problems.",
      "Built Project Similarity Analyzer using Flask and SBERT for plagiarism detection.",
      "Gained hands-on experience in backend development, REST API integration, and workflow design."
    ],
    tech: ["Python", "Flask", "SBERT", "REST APIs"]
  }
];

export const education = [
  {
    degree: "BS Computer Science",
    institution: "Govt. College University Faisalabad",
    campus: "Sahiwal Campus",
    period: "2021 – 2025",
    grade: "CGPA: 3.38 / 4.00",
    highlights: "BS Computer Science from GCUF, Sahiwal Campus."
  },
  {
    degree: "FSc Pre-Engineering",
    institution: "Govt. Higher Secondary School 73/5L",
    campus: "Sahiwal",
    period: "2019 – 2021",
    grade: "Score: 801 / 1100",
    highlights: "Pre-Engineering studies."
  },
  {
    degree: "Matric (Science)",
    institution: "KM Heera Science Secondary School",
    campus: "Sahiwal",
    period: "2017 – 2018",
    grade: "Score: 963 / 1100",
    highlights: "Science studies."
  }
];

export const languages = [
  { name: "Urdu", level: "Native", proficiency: 100 },
  { name: "English", level: "Working Proficiency", proficiency: 40 }
];

