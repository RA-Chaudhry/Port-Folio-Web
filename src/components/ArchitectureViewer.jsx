import { useState } from 'react';
import { 
  Brain, Zap, Mic, ArrowRight, CheckCircle2, 
  Layers, Database, Sparkles, Server, GitFork
} from 'lucide-react';
import { architecturePipelines } from '../data/portfolioData';

export default function ArchitectureViewer({ onNavigate }) {
  const [activePipelineId, setActivePipelineId] = useState('rag-pipeline');

  const activePipeline = architecturePipelines.find(p => p.id === activePipelineId) || architecturePipelines[0];

  return (
    <section id="architecture" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">SYSTEM DESIGN & DATA FLOW</span>
        <h2 className="section-title">
          INTERACTIVE <span className="text-gradient">ARCHITECTURE</span>
        </h2>
        <p className="section-subtitle text-muted">
          Deep-dive into the concrete engineering workflows, hybrid retrieval pipelines, and asynchronous worker orchestration powering my production AI applications.
        </p>
      </div>

      {/* Pipeline Selector Tabs */}
      <div className="architecture-tabs-container">
        {architecturePipelines.map((pipeline) => {
          const isActive = pipeline.id === activePipelineId;
          return (
            <button
              key={pipeline.id}
              className={`arch-tab-btn ${isActive ? 'active glass' : 'glass-subtle'}`}
              onClick={() => setActivePipelineId(pipeline.id)}
            >
              <div className="arch-tab-icon">
                {pipeline.id === 'rag-pipeline' && <Brain size={20} className={isActive ? 'text-neon-cyan' : 'text-muted'} />}
                {pipeline.id === 'docuclip-pipeline' && <Zap size={20} className={isActive ? 'text-neon-pink' : 'text-muted'} />}
                {pipeline.id === 'voice-receptionist' && <Mic size={20} className={isActive ? 'text-neon-purple' : 'text-muted'} />}
              </div>
              <div className="arch-tab-text">
                <span className="arch-tab-name">{pipeline.name}</span>
                <span className="arch-tab-badge">{pipeline.badge}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Pipeline Showcase Box */}
      <div className="arch-showcase-box glass mt-8">
        <div className="arch-header-info">
          <div>
            <span className="arch-pill-tag text-neon-cyan">{activePipeline.badge}</span>
            <h3 className="arch-main-title mt-2">{activePipeline.name}</h3>
            <p className="arch-main-subtitle text-muted">{activePipeline.subtitle}</p>
          </div>
          <button 
            className="secondary-btn-compact glass"
            onClick={() => onNavigate('projects')}
          >
            <span>View Related Project</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <p className="arch-summary-desc mt-4">
          {activePipeline.description}
        </p>

        {/* Step-by-Step Flow Grid */}
        <div className="arch-steps-grid mt-8">
          {activePipeline.steps.map((step, idx) => (
            <div key={idx} className="arch-step-card glass">
              <div className="arch-step-top">
                <span className="arch-step-num text-gradient">{step.num}</span>
                <span className="arch-step-tech-badge">{step.tech}</span>
              </div>
              <h4 className="arch-step-title">{step.title}</h4>
              <p className="arch-step-desc text-muted">{step.desc}</p>
              
              {/* Visual Connector Arrow if not last */}
              {idx < activePipeline.steps.length - 1 && (
                <div className="arch-connector-arrow">
                  <ArrowRight size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
