import { useState } from 'react';
import { 
  Brain, Sparkles, Server, Database, Layers, Cpu,
  CheckCircle2, Code2, Terminal
} from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';

const iconMap = {
  Brain: Brain,
  Sparkles: Sparkles,
  Server: Server,
  Database: Database,
  Layers: Layers,
  Cpu: Cpu
};

export default function TechMatrix() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all' 
    ? technicalSkills 
    : technicalSkills.filter(c => c.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section id="tech" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">SKILLS & TECH STACK</span>
        <h2 className="section-title">
          TECHNICAL <span className="text-gradient">MATRIX</span>
        </h2>
        <p className="section-subtitle text-muted">
          A battle-tested technology stack centered around modern AI orchestration, high-speed LLM inference, asynchronous task execution, and resilient vector search.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="tech-filters-wrapper">
        <button 
          className={`filter-pill ${activeCategory === 'all' ? 'active' : 'glass'}`}
          onClick={() => setActiveCategory('all')}
        >
          All Technologies ({technicalSkills.reduce((acc, cat) => acc + cat.items.length, 0)})
        </button>
        <button 
          className={`filter-pill ${activeCategory === 'ai' ? 'active' : 'glass'}`}
          onClick={() => setActiveCategory('ai')}
        >
          AI & RAG
        </button>
        <button 
          className={`filter-pill ${activeCategory === 'backend' ? 'active' : 'glass'}`}
          onClick={() => setActiveCategory('backend')}
        >
          Backend & Tasks
        </button>
        <button 
          className={`filter-pill ${activeCategory === 'database' ? 'active' : 'glass'}`}
          onClick={() => setActiveCategory('database')}
        >
          Vector & Relational DBs
        </button>
        <button 
          className={`filter-pill ${activeCategory === 'media' ? 'active' : 'glass'}`}
          onClick={() => setActiveCategory('media')}
        >
          Media & Processing
        </button>
      </div>

      {/* Tech Cards Grid */}
      <div className="tech-grid mt-8">
        {filteredSkills.map((category, idx) => {
          const IconComponent = iconMap[category.icon] || Code2;
          return (
            <div key={idx} className="tech-matrix-card glass">
              <div className="tech-card-header">
                <div className={`tech-card-icon-wrapper ${category.accent}`}>
                  <IconComponent size={24} />
                </div>
                <div>
                  <h3 className="tech-card-title">{category.category}</h3>
                  <span className="tech-count-badge text-muted">{category.items.length} tools</span>
                </div>
              </div>

              <div className="tech-items-flow mt-5">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="tech-chip glass">
                    <span className="tech-chip-dot"></span>
                    <span className="tech-chip-name">{item}</span>
                  </div>
                ))}
              </div>

              <div className="tech-card-glow-line"></div>
            </div>
          );
        })}
      </div>

      {/* Tech Mastery Banner */}
      <div className="tech-summary-banner glass mt-10">
        <div className="summary-banner-content">
          <Terminal size={24} className="text-neon-cyan" />
          <p className="text-muted">
            <strong className="text-white">Core Architectural Pattern:</strong> Event-driven asynchronous microservices (FastAPI + Celery + Redis) paired with Hybrid Dense/Sparse RAG pipelines (BM25 + FlashRank Reranker) for ultra-low latency, citation-grounded enterprise AI.
          </p>
        </div>
      </div>
    </section>
  );
}
