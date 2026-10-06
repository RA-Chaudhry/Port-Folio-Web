import { useState } from 'react';
import { 
  FolderGit2, ExternalLink, Brain, Zap, Mic,
  Layers, CheckCircle, ArrowUpRight, GitBranch, ArrowRight
} from 'lucide-react';
import { projects } from '../data/portfolioData';

const GithubIcon = ({ size = 18, className = "" }) => (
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

export default function Projects({ onNavigate }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">FEATURED WORK & REPOSITORIES</span>
        <h2 className="section-title">
          PRODUCTION <span className="text-gradient">PROJECTS</span>
        </h2>
        <p className="section-subtitle text-muted">
          Real-world applications spanning Hybrid RAG document systems, distributed async video intelligence pipelines, and real-time voice streaming architectures.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="project-filters-wrapper">
        <button 
          className={`filter-pill ${filter === 'all' ? 'active' : 'glass'}`}
          onClick={() => setFilter('all')}
        >
          All Projects ({projects.length})
        </button>
        <button 
          className={`filter-pill ${filter === 'ai' ? 'active' : 'glass'}`}
          onClick={() => setFilter('ai')}
        >
          AI & RAG Systems
        </button>
        <button 
          className={`filter-pill ${filter === 'backend' ? 'active' : 'glass'}`}
          onClick={() => setFilter('backend')}
        >
          Distributed & Async Backends
        </button>
        <button 
          className={`filter-pill ${filter === 'voice' ? 'active' : 'glass'}`}
          onClick={() => setFilter('voice')}
        >
          Voice & Speech AI
        </button>
      </div>

      {/* Projects Grid */}
      <div className="projects-cards-grid mt-8">
        {filteredProjects.map((proj) => (
          <div 
            key={proj.id} 
            className={`project-vip-card glass ${proj.featured ? 'featured-card' : ''}`}
          >
            {/* Top Bar */}
            <div className="proj-card-top">
              <div className="proj-header-meta">
                <span className={`proj-status-badge ${proj.featured ? 'badge-featured' : 'badge-standard'}`}>
                  {proj.status}
                </span>
                <span className="proj-role-badge">
                  Role: <strong>{proj.role}</strong>
                </span>
              </div>
              <a 
                href={proj.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="proj-icon-link glass"
                title="View GitHub Repository"
              >
                <GithubIcon size={18} />
              </a>
            </div>

            {/* Title & Tagline */}
            <div className="proj-title-group mt-3">
              <h3 className="proj-title">{proj.title}</h3>
              <p className="proj-tagline text-neon-cyan">{proj.tagline}</p>
            </div>

            {/* Description */}
            <p className="proj-desc text-muted mt-3">
              {proj.desc}
            </p>

            {/* Key Engineering Highlights */}
            <div className="proj-highlights-box mt-4">
              <span className="highlights-title">Key Architectural Highlights:</span>
              <ul className="highlights-list">
                {proj.highlights.map((point, pIdx) => (
                  <li key={pIdx} className="highlight-item">
                    <span className="highlight-bullet"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Pills */}
            <div className="proj-tech-wrap mt-5">
              {proj.tech.map((t, tIdx) => (
                <span key={tIdx} className="proj-tech-tag">
                  {t}
                </span>
              ))}
            </div>

            {/* Card Footer Actions */}
            <div className="proj-card-footer mt-6">
              {proj.architectureId ? (
                <button 
                  className="arch-jump-btn glass"
                  onClick={() => onNavigate('architecture')}
                >
                  <Brain size={15} className="text-neon-cyan" />
                  <span>View System Flow</span>
                </button>
              ) : <div></div>}

              <a 
                href={proj.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="proj-primary-github-btn"
              >
                <GithubIcon size={16} />
                <span>GitHub Code</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
