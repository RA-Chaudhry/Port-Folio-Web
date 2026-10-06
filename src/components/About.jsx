import { CheckCircle2, ArrowRight } from 'lucide-react';
import { personalInfo, languages } from '../data/portfolioData';

export default function About({ onNavigate }) {
  return (
    <section id="about" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">ENGINEERING PROFILE</span>
        <h2 className="section-title">
          ABOUT <span className="text-gradient">MUHAMMAD RAMZAN</span>
        </h2>
        <p className="section-subtitle text-muted">
          AI & Python Backend Developer specializing in RAG pipelines, AI agents, and asynchronous backend services.
        </p>
      </div>

      {/* Main Narrative Card */}
      <div className="about-main-card glass">
        <div className="about-main-content">
          <div className="about-terminal-header">
            <span className="terminal-dot dot-red"></span>
            <span className="terminal-dot dot-yellow"></span>
            <span className="terminal-dot dot-green"></span>
            <span className="terminal-file">ramzan_profile.py</span>
          </div>

          <div className="about-text-body">
            <p className="lead-paragraph">
              {personalInfo.summary}
            </p>

            <div className="about-highlights-grid mt-6">
              <div className="about-highlight-item">
                <CheckCircle2 size={18} className="text-neon-cyan" />
                <span>RAG Pipelines & Hybrid Retrieval (BM25 + RRF)</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} className="text-neon-pink" />
                <span>FastAPI, Celery & Redis Async Backend Services</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} className="text-neon-purple" />
                <span>SCADA Operations at Pakistan State Oil Terminal</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} className="text-neon-cyan" />
                <span>BS Computer Science (CGPA: 3.38 / 4.00)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info Card */}
        <div className="about-meta-sidebar glass">
          <h3 className="meta-sidebar-title">Quick Facts</h3>
          
          <div className="meta-list">
            <div className="meta-row">
              <span className="meta-label">Location</span>
              <span className="meta-val">{personalInfo.location}</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Primary Stack</span>
              <span className="meta-val">Python, FastAPI, Celery</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">AI Focus</span>
              <span className="meta-val">RAG, AI Agents, LLMs</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Education</span>
              <span className="meta-val">BS CS (GCUF Faisalabad)</span>
            </div>
          </div>

          <div className="languages-box mt-6">
            <h4 className="languages-title">Languages</h4>
            {languages.map((lang, idx) => (
              <div key={idx} className="language-item">
                <div className="language-header">
                  <span>{lang.name}</span>
                  <span className="text-muted">{lang.level} ({lang.proficiency}%)</span>
                </div>
                <div className="language-bar-bg">
                  <div 
                    className="language-bar-fill" 
                    style={{ width: `${lang.proficiency}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button 
            className="secondary-btn w-full mt-6"
            onClick={() => onNavigate('contact')}
          >
            <span>Get In Touch</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
