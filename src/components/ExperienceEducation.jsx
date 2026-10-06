import { useState } from 'react';
import { 
  Briefcase, GraduationCap, Calendar, MapPin, 
  Award, CheckCircle2, ChevronRight, Building
} from 'lucide-react';
import { experiences, education } from '../data/portfolioData';

export default function ExperienceEducation() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="experience" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">CAREER & ACADEMICS</span>
        <h2 className="section-title">
          EXPERIENCE & <span className="text-gradient">EDUCATION</span>
        </h2>
        <p className="section-subtitle text-muted">
          A blend of industrial SCADA automation operations, hands-on software development internships, and formal computer science education.
        </p>
      </div>

      {/* Switcher Tabs */}
      <div className="timeline-switcher-wrapper">
        <button
          className={`timeline-tab-btn ${activeTab === 'experience' ? 'active glass' : 'glass-subtle'}`}
          onClick={() => setActiveTab('experience')}
        >
          <Briefcase size={18} className={activeTab === 'experience' ? 'text-neon-cyan' : 'text-muted'} />
          <span>Work Experience & SCADA ({experiences.length})</span>
        </button>

        <button
          className={`timeline-tab-btn ${activeTab === 'education' ? 'active glass' : 'glass-subtle'}`}
          onClick={() => setActiveTab('education')}
        >
          <GraduationCap size={18} className={activeTab === 'education' ? 'text-neon-pink' : 'text-muted'} />
          <span>Education & Credentials ({education.length})</span>
        </button>
      </div>

      {/* Timeline Content */}
      <div className="timeline-container-vip mt-10">
        {activeTab === 'experience' && (
          <div className="timeline-tree">
            {experiences.map((exp, idx) => (
              <div key={idx} className="timeline-vip-item">
                <div className="timeline-vip-dot dot-cyan"></div>
                
                <div className="timeline-vip-card glass">
                  <div className="timeline-vip-header">
                    <div>
                      <div className="timeline-role-row">
                        <h3 className="timeline-role-title">{exp.role}</h3>
                        <span className="timeline-type-pill">{exp.badge}</span>
                      </div>
                      <div className="timeline-company-row text-neon-cyan">
                        <Building size={16} />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="timeline-period-badge glass">
                      <Calendar size={14} className="text-neon-pink" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="timeline-location-row text-muted mt-2">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>

                  <div className="timeline-points-list mt-4">
                    {exp.points.map((pt, pIdx) => (
                      <div key={pIdx} className="timeline-point-row">
                        <CheckCircle2 size={16} className="text-neon-cyan flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="timeline-tech-tags mt-4">
                    {exp.tech.map((t, tIdx) => (
                      <span key={tIdx} className="timeline-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="timeline-tree">
            {education.map((edu, idx) => (
              <div key={idx} className="timeline-vip-item">
                <div className="timeline-vip-dot dot-pink"></div>
                
                <div className="timeline-vip-card glass">
                  <div className="timeline-vip-header">
                    <div>
                      <h3 className="timeline-role-title">{edu.degree}</h3>
                      <div className="timeline-company-row text-neon-pink">
                        <GraduationCap size={16} />
                        <span>{edu.institution} ({edu.campus})</span>
                      </div>
                    </div>

                    <div className="timeline-period-badge glass">
                      <Calendar size={14} className="text-neon-cyan" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div className="timeline-grade-box mt-3">
                    <Award size={18} className="text-neon-cyan" />
                    <span className="grade-highlight">{edu.grade}</span>
                  </div>

                  <p className="timeline-desc text-muted mt-3">
                    {edu.highlights}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
