import { useEffect } from 'react';
import { 
  X, Download, Printer, Copy, Check, 
  ExternalLink, Mail, Phone, MapPin, Briefcase, GraduationCap 
} from 'lucide-react';
import { personalInfo, technicalSkills, projects, experiences, education, languages } from '../data/portfolioData';

const GithubIcon = ({ size = 16, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`lucide lucide-github ${className}`}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ResumeModal({ isOpen, onClose, onShowToast }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const textContent = `
========================================================================
MUHAMMAD RAMZAN
AI ENGINEER | PYTHON BACKEND DEVELOPER
Karachi, Pakistan • ${personalInfo.email} • ${personalInfo.phone}
Portfolio: https://github.com/RA-Chaudhry • GitHub: RA-Chaudhry
========================================================================

PROFESSIONAL SUMMARY
${personalInfo.summary}

TECHNICAL SKILLS
• AI / GenAI: RAG, AI Agents, LLM Integration, Prompt Engineering, Embeddings, Vector Search, Hybrid Retrieval (BM25 + RRF), Reranking, NLP
• LLM APIs: OpenAI, Gemini, Claude, Groq
• Backend: Python, FastAPI, Flask, REST APIs, Celery, WebSockets, SQLAlchemy, Pydantic, JWT
• Databases & Vector Stores: PostgreSQL, MySQL, SQLite, Redis, ChromaDB, Pinecone, FAISS
• Cloud / DevOps: Docker, Git, GitHub, Vercel, AWS (basic)
• Tools: FFmpeg, yt-dlp, PyMuPDF, Docling, Sentence Transformers

PROJECTS
1. AI Research Assistant — RAG-based Document Q&A
   Python, FastAPI, RAG, PyMuPDF, Docling, Sentence Transformers, BM25, RRF, FlashRank, SQLite, Groq, Gemini
   • Built a RAG assistant for semantic search over PDFs, returning citation-based answers with precise passage and page retrieval.
   • Implemented hybrid retrieval (dense + BM25 + Reciprocal Rank Fusion) with reranking, plus fallback LLM providers for reliability and service continuity.

2. DocuClip — AI Video Intelligence & Viral Clip Generator
   Python, FastAPI, Celery, Redis, PostgreSQL, SQLAlchemy, Pydantic, FFmpeg, yt-dlp, OpenAI, Claude
   • Built an automated pipeline using FastAPI, Celery and Redis to analyze long-form YouTube videos asynchronously, keeping the main API thread non-blocking.
   • Integrated OpenAI and Claude LLMs for transcript analysis and hook detection, then generated short-form .mp4 clips with FFmpeg.
   • Designed a self-repair mechanism (ensure_clip_files_exist) with retry and fallback download configurations to reduce failures and prevent crashes; exploring AWS for scalable deployment.

3. AI Receptionist — Logic Pulse (ongoing)
   Python, FastAPI, LLMs, STT/TTS, WebSockets, SQLAlchemy
   • Developing an AI receptionist with FastAPI, LLMs, STT/TTS and WebSockets, supporting conversational interactions and appointment handling.
   • Implemented conversation flow, intent/entity handling, appointment validation, database persistence and backend error handling; voice/SMS integrations and production hardening are in progress.

PROFESSIONAL EXPERIENCE
SCADA Operations Intern — Stingray Technologies (Dec 2025 – Mar 2026)
Deployed at Pakistan State Oil (PSO) Terminal — Pakistan's first fully automated oil terminal, Faisalabad
• Monitored real-time industrial SCADA systems in a live automated terminal, supporting continuous uptime and operational safety.
• Assisted with SCADA-to-database integration, data logging, automated reporting and alarm/parameter monitoring, coordinating with engineers on new features.

EDUCATION
• BS Computer Science — Govt. College University Faisalabad, Sahiwal Campus (2021 – 2025) | CGPA: 3.38 / 4.00
• FSc Pre-Engineering — Govt. Higher Secondary School 73/5L, Sahiwal (2019 – 2021) | Score: 801/1100
• Matric (Science) — KM Heera Science Secondary School (2017 – 2018) | Score: 963/1100

LANGUAGES
Urdu — Native | English — Professional Working Proficiency
`;

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Muhammad_Ramzan_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast("Resume downloaded as text file!");
  };

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div 
        className="resume-modal-container glass"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="resume-modal-topbar">
          <div className="resume-modal-title">
            <span>CV Preview: <strong>Muhammad Ramzan</strong></span>
          </div>

          <div className="resume-modal-actions">
            <button 
              className="resume-action-btn-small glass"
              onClick={handlePrint}
              title="Print / Save as PDF"
            >
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>

            <button 
              className="resume-action-btn-small glass"
              onClick={handleDownloadText}
              title="Download Text CV"
            >
              <Download size={16} />
              <span>Download Text</span>
            </button>

            <button 
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Paper Resume Body */}
        <div className="resume-paper-body printable-area">
          {/* Header */}
          <div className="resume-header text-center">
            <h1 className="resume-name">MUHAMMAD RAMZAN</h1>
            <h2 className="resume-subheading">AI ENGINEER | PYTHON BACKEND DEVELOPER</h2>
            
            <div className="resume-contact-row">
              <span>{personalInfo.location}</span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              <span>•</span>
              <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}>{personalInfo.phone}</a>
              <span>•</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub: RA-Chaudhry</a>
            </div>
          </div>

          <hr className="resume-divider" />

          {/* Professional Summary */}
          <div className="resume-section">
            <h3 className="resume-section-heading">PROFESSIONAL SUMMARY</h3>
            <p className="resume-text">
              {personalInfo.summary}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="resume-section">
            <h3 className="resume-section-heading">TECHNICAL SKILLS</h3>
            <div className="resume-skills-table">
              <div className="skill-row">
                <strong className="skill-label">AI / GenAI:</strong>
                <span className="skill-values">RAG, AI Agents, LLM Integration, Prompt Engineering, Embeddings, Vector Search, Hybrid Retrieval (BM25 + RRF), Reranking, NLP</span>
              </div>
              <div className="skill-row">
                <strong className="skill-label">LLM APIs:</strong>
                <span className="skill-values">OpenAI, Gemini, Claude, Groq</span>
              </div>
              <div className="skill-row">
                <strong className="skill-label">Backend:</strong>
                <span className="skill-values">Python, FastAPI, Flask, REST APIs, Celery, WebSockets, SQLAlchemy, Pydantic, JWT</span>
              </div>
              <div className="skill-row">
                <strong className="skill-label">Databases & Vector Stores:</strong>
                <span className="skill-values">PostgreSQL, MySQL, SQLite, Redis, ChromaDB, Pinecone, FAISS</span>
              </div>
              <div className="skill-row">
                <strong className="skill-label">Cloud / DevOps:</strong>
                <span className="skill-values">Docker, Git, GitHub, Vercel, AWS (basic)</span>
              </div>
              <div className="skill-row">
                <strong className="skill-label">Tools:</strong>
                <span className="skill-values">FFmpeg, yt-dlp, PyMuPDF, Docling, Sentence Transformers</span>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="resume-section">
            <h3 className="resume-section-heading">PROJECTS</h3>
            
            {/* Project 1 */}
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>AI Research Assistant — RAG-based Document Q&A</strong>
              </div>
              <div className="resume-item-stack">
                Python, FastAPI, RAG, PyMuPDF, Docling, Sentence Transformers, BM25, RRF, FlashRank, SQLite, Groq, Gemini
              </div>
              <ul className="resume-bullets">
                <li>Built a RAG assistant for semantic search over PDFs, returning citation-based answers with precise passage and page retrieval.</li>
                <li>Implemented hybrid retrieval (dense + BM25 + Reciprocal Rank Fusion) with reranking, plus fallback LLM providers for reliability and service continuity.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div className="resume-item mt-3">
              <div className="resume-item-header">
                <strong>DocuClip — AI Video Intelligence & Viral Clip Generator</strong>
              </div>
              <div className="resume-item-stack">
                Python, FastAPI, Celery, Redis, PostgreSQL, SQLAlchemy, Pydantic, FFmpeg, yt-dlp, OpenAI, Claude
              </div>
              <ul className="resume-bullets">
                <li>Built an automated pipeline using FastAPI, Celery and Redis to analyze long-form YouTube videos asynchronously, keeping the main API thread non-blocking.</li>
                <li>Integrated OpenAI and Claude LLMs for transcript analysis and hook detection, then generated short-form .mp4 clips with FFmpeg.</li>
                <li>Designed a self-repair mechanism (ensure_clip_files_exist) with retry and fallback download configurations to reduce failures and prevent crashes; exploring AWS for scalable deployment.</li>
              </ul>
            </div>

            {/* Project 3 */}
            <div className="resume-item mt-3">
              <div className="resume-item-header">
                <strong>AI Receptionist — Logic Pulse (ongoing)</strong>
              </div>
              <div className="resume-item-stack">
                Python, FastAPI, LLMs, STT/TTS, WebSockets, SQLAlchemy
              </div>
              <ul className="resume-bullets">
                <li>Developing an AI receptionist with FastAPI, LLMs, STT/TTS and WebSockets, supporting conversational interactions and appointment handling.</li>
                <li>Implemented conversation flow, intent/entity handling, appointment validation, database persistence and backend error handling; voice/SMS integrations and production hardening are in progress.</li>
              </ul>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="resume-section">
            <h3 className="resume-section-heading">PROFESSIONAL EXPERIENCE</h3>
            <div className="resume-item">
              <div className="resume-exp-header">
                <div>
                  <strong>SCADA Operations Intern</strong> — Stingray Technologies
                </div>
                <div className="resume-date">Dec 2025 – Mar 2026</div>
              </div>
              <div className="resume-location-italic">
                Deployed at Pakistan State Oil (PSO) Terminal — Pakistan's first fully automated oil terminal, Faisalabad
              </div>
              <ul className="resume-bullets">
                <li>Monitored real-time industrial SCADA systems in a live automated terminal, supporting continuous uptime and operational safety.</li>
                <li>Assisted with SCADA-to-database integration, data logging, automated reporting and alarm/parameter monitoring, coordinating with engineers on new features.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="resume-section">
            <h3 className="resume-section-heading">EDUCATION</h3>
            
            <div className="resume-edu-item">
              <div className="resume-exp-header">
                <div>
                  <strong>BS Computer Science</strong> — Govt. College University Faisalabad, Sahiwal Campus
                </div>
                <div className="resume-date">2021 – 2025</div>
              </div>
              <div className="resume-grade-text">CGPA: 3.38 / 4.00</div>
            </div>

            <div className="resume-edu-item mt-2">
              <div className="resume-exp-header">
                <div>
                  <strong>FSc Pre-Engineering</strong> — Govt. Higher Secondary School 73/5L, Sahiwal (801/1100)
                </div>
                <div className="resume-date">2019 – 2021</div>
              </div>
            </div>

            <div className="resume-edu-item mt-2">
              <div className="resume-exp-header">
                <div>
                  <strong>Matric (Science)</strong> — KM Heera Science Secondary School (963/1100)
                </div>
                <div className="resume-date">2017 – 2018</div>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="resume-section">
            <h3 className="resume-section-heading">LANGUAGES</h3>
            <p className="resume-text">
              Urdu — Native | English
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
