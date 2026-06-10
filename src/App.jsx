import { useState, useEffect } from 'react';
import { 
  Mail, Phone, Bot, Database, ArrowRight,
  Cog, Briefcase, Code2, MessageCircle, Mic, Menu, X
} from 'lucide-react';

const GithubIcon = ({ size = 20, className = "" }) => (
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
import emailjs from '@emailjs/browser';
import ParticleNetwork from './ParticleNetwork';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'tech', 'capabilities', 'experience', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const techStack = [
    { category: 'Backend & Frameworks', items: ['Python', 'FastAPI', 'Flask'] },
    { category: 'AI Models & APIs', items: ['OpenAI', 'Gemini', 'Claude APIs', 'AI Agents'] },
    { category: 'Knowledge Bases & DBs', items: ['RAG Pipelines', 'Pinecone', 'ChromaDB', 'FAISS', 'MySQL', 'SQLite'] },
    { category: 'Automation & ML Tools', items: ['Whisper', 'SBERT', 'Transformers', 'n8n Automation', 'Docker (basic)'] }
  ];

  const capabilities = [
    { 
      title: 'AI Chatbots', 
      subtitle: 'Customer Support, Education', 
      desc: 'Intelligent conversational agents integrated with custom databases to serve attendance, FAQs, and record querying with multi-turn conversation capabilities.',
      icon: <MessageCircle size={36} className="text-neon-cyan" /> 
    },
    { 
      title: 'Voice AI Agents', 
      subtitle: 'Speech-to-Speech', 
      desc: 'Real-time voice translation and conversation pipelines utilizing speech recognition (STT) and text-to-speech (TTS) systems for low-latency interfaces.',
      icon: <Mic size={36} className="text-neon-pink" /> 
    },
    { 
      title: 'Business Automation', 
      subtitle: 'n8n & Workflow Orchestration', 
      desc: 'Workflow orchestration connecting multiple web services, databases, and LLM nodes to automate manual processes and optimize operations.',
      icon: <Cog size={36} className="text-neon-purple" /> 
    },
    { 
      title: 'RAG Knowledge Systems', 
      subtitle: 'Retrieval-Augmented Generation', 
      desc: 'Context-aware search systems that extract relevant matches from custom document stores using advanced vector database searching (Pinecone, ChromaDB).',
      icon: <Database size={36} className="text-neon-cyan" /> 
    }
  ];

  const projects = [
    { 
      title: 'RAG Pipeline & AI Agent System', 
      desc: 'High-performance retrieval-augmented generation pipeline with multi-agent reasoning, capable of autonomous tool calling and executing complex analytical workflows.', 
      tech: ['Python', 'LangChain', 'OpenAI API', 'Pinecone', 'FastAPI'],
      role: 'Lead Developer',
      github: 'https://github.com/RA-Chaudhry'
    },
    { 
      title: 'School Chatbot System', 
      desc: 'Flask-based chatbot using MySQL to serve student attendance, fee records, and assignment notifications. Includes interactive admin panel for administration.', 
      tech: ['Flask', 'MySQL', 'LLM API', 'Python'],
      role: 'Python Developer',
      github: 'https://github.com/RA-Chaudhry'
    },
    { 
      title: 'Medical Lab Report System', 
      desc: 'Offline-capable laboratory report system featuring automated processing, patient record logging, and report sheet compilation.', 
      tech: ['FastAPI', 'Python', 'SQLite', 'ReportLab'],
      role: 'Backend Developer',
      github: 'https://github.com/RA-Chaudhry'
    },
    { 
      title: 'Project Similarity Analyzer', 
      desc: 'Academic plagiarism checking application using sentence transformers for semantic layout analysis and document similarity matching.', 
      tech: ['Flask', 'SBERT', 'Transformers', 'Python'],
      role: 'NLP Developer',
      github: 'https://github.com/RA-Chaudhry/Project-Similarity-Analyser'
    },
    { 
      title: 'Voice Translator (Urdu ↔ English)', 
      desc: 'Real-time speech-to-speech translation pipeline leveraging high-quality transcriptions, prompt-based translations, and audio voice synthesis.', 
      tech: ['Python', 'Whisper STT', 'Gemini API', 'Edge TTS'],
      role: 'AI Engineer',
      github: 'https://github.com/RA-Chaudhry/Voice_Translater'
    }
  ];

  return (
    <div className="App">
      <ParticleNetwork />
      {/* HEADER & NAVIGATION */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="logo cursor-pointer" onClick={() => scrollTo('home')}>
            <span className="text-gradient">M. RAMZAN</span>
          </div>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
          
          <nav className={`nav-links ${mobileMenuOpen ? 'mobile-open' : 'desktop-nav'}`}>
            <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('about');}}>About</a>
            <a href="#tech" className={activeSection === 'tech' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('tech');}}>Tech Stack</a>
            <a href="#capabilities" className={activeSection === 'capabilities' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('capabilities');}}>Capabilities</a>
            <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('experience');}}>Experience</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('projects');}}>Projects</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={(e) => {e.preventDefault(); scrollTo('contact');}}>Contact</a>
            
            <a href="https://github.com/RA-Chaudhry" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">
              <GithubIcon size={18} />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-bg">
          <div className="glow-node node-1"></div>
          <div className="glow-node node-2"></div>
        </div>
        
        <div className="container hero-container">
          <div className="hero-image-wrapper glass">
            {/* Profile Picture Placeholder/Image */}
            <div className="profile-placeholder">
              {!imageError ? (
                <img 
                  src="/profile.jpg" 
                  alt="Muhammad Ramzan" 
                  className="profile-img" 
                  onError={() => setImageError(true)} 
                />
              ) : (
                <div className="placeholder-icon">MR</div>
              )}
            </div>
          </div>

          <div className="hero-content">
            <div className="hero-subtitle">
              <span className="typing-text">Building AI Agents, RAG Systems & Automation Solutions</span>
            </div>
            
            <div style={{ display: 'inline-block', maxWidth: '100%' }}>
              <h1 className="hero-title typing-title">
                MUHAMMAD <span className="text-gradient animated-name">RAMZAN</span>
              </h1>
            </div>

            <h2 className="hero-subheading text-neon-cyan font-semibold mb-6">
              AI Automation Engineer | Python Backend Developer
            </h2>
            
            <p className="hero-description">
              I build real-world AI systems including RAG pipelines, chatbots, automation tools, and voice-based AI applications.
            </p>
            
            <div className="hero-actions">
              <button className="secondary-btn" onClick={() => scrollTo('projects')}>
                View Projects
              </button>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* ABOUT ME SECTION */}
        <section id="about" className="section container">
          <h2 className="section-title"><span className="text-gradient">ABOUT ME</span></h2>
          <div className="glass about-card">
            <div className="about-content">
              <p className="about-text">
                I am a Python Developer and AI Automation Engineer with hands-on experience in building RAG pipelines, AI agents, and backend systems using FastAPI and Flask.
                <br/><br/>
                I have worked with LLM APIs including OpenAI, Gemini, and Claude, and implemented real-world automation workflows using n8n.
                <br/><br/>
                My focus is on building scalable, production-ready AI solutions that solve real business problems.
              </p>
            </div>
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section id="tech" className="section container">
          <h2 className="section-title"><span className="text-gradient">TECH STACK</span></h2>
          <div className="tech-grid">
            {techStack.map((category, idx) => (
              <div key={idx} className="tech-category-card glass">
                <h3 className="tech-category-title">{category.category}</h3>
                <div className="tech-items-container">
                  {category.items.map((item, i) => (
                    <span key={i} className="tech-item-badge">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT I CAN BUILD SECTION */}
        <section id="capabilities" className="section container">
          <div className="section-header text-center">
            <h2 className="section-title"><span className="text-gradient">WHAT I CAN BUILD</span></h2>
            <p className="section-subtitle text-muted">Developing robust, responsive, and production-ready applications powered by modern LLMs and intelligent workflow automation.</p>
          </div>
          
          <div className="capabilities-grid">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="capability-card glass">
                <div className="capability-icon-bg">{cap.icon}</div>
                <h3 className="capability-title">{cap.title}</h3>
                <h4 className="capability-subtitle text-neon-cyan">{cap.subtitle}</h4>
                <p className="capability-desc text-muted">{cap.desc}</p>
                <div className="capability-hover-bar"></div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="section container">
           <h2 className="section-title"><span className="text-gradient">PROFESSIONAL EXPERIENCE</span></h2>
           
           <div className="timeline">
             <div className="timeline-item glass">
                <div className="timeline-dot"></div>
                <div className="timeline-header">
                  <div className="timeline-meta">
                    <h4><Briefcase size={18}/> Stingray Technologies - Pakistan State Oil Depot</h4>
                    <span className="badge">Dec 2023 - Present</span>
                  </div>
                  <h3>SCADA Automation Supervisor</h3>
                </div>
                <ul className="timeline-details text-muted mt-4">
                  <li>Worked on real-time industrial automation systems, building strong foundations for intelligent and automated systems.</li>
                  <li>Supervising day-to-day SCADA operations at Pakistan's first fully automated oil terminal.</li>
                  <li>Leading team responsible for fuel storage, transfer, and dispatch via SCADA dashboards.</li>
                  <li>Managing SCADA-to-database integration ensuring reliable data logging and tracking.</li>
                  <li>Managing alarm monitoring, alerts, and operational compliance.</li>
                </ul>
             </div>

             <div className="timeline-item glass mt-8">
                <div className="timeline-dot bg-cyan"></div>
                <div className="timeline-header">
                  <div className="timeline-meta">
                    <h4><Code2 size={18}/> Masterpiece Software House</h4>
                    <span className="badge">Jan 2023 - Mar 2023</span>
                  </div>
                  <h3>Python Developer (Intern)</h3>
                </div>
                <ul className="timeline-details text-muted mt-4">
                  <li>Developed and maintained Python-based automation tools to solve real-world problems.</li>
                  <li>Built Project Similarity Analyzer using Flask and SBERT for plagiarism detection.</li>
                  <li>Gained hands-on experience in backend development, REST API integration, and workflow design.</li>
                </ul>
             </div>
           </div>
        </section>
        
        {/* PROJECTS SECTION */}
        <section id="projects" className="section container">
           <h2 className="section-title"><span className="text-gradient">FEATURED PROJECTS</span></h2>
           
           <div className="projects-grid">
             {projects.map((proj, idx) => (
               <div key={idx} className="project-card glass">
                 <div className="project-content">
                    <h3 className="project-title">{proj.title}</h3>
                    
                    <div className="project-role-badge">
                      <span className="role-label">Role:</span> <span className="role-value">{proj.role}</span>
                    </div>
                    
                    <p className="project-desc text-muted">{proj.desc}</p>
                    
                    <div className="project-tech">
                      {proj.tech.map((t, i) => (
                        <span key={i} className="tech-tag">{t}</span>
                      ))}
                    </div>
                 </div>
                 
                 <div className="project-actions">
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="project-github-btn glass">
                      <GithubIcon size={16} />
                      <span>GitHub Repo</span>
                    </a>
                 </div>
               </div>
             ))}
           </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section container">
           <div className="contact-wrapper glass">
              <div className="contact-info">
                <h2 className="contact-title"><span className="text-gradient">GET IN TOUCH</span></h2>
                <p className="contact-desc text-muted">
                  I am open to new opportunities, backend roles, and automation projects. Feel free to send a message or contact me directly using the information below.
                </p>
                
                <div className="contact-methods mt-8">
                  <a href="mailto:ramzan.builds@gmail.com" className="method-item glass">
                    <div className="method-icon"><Mail size={24} className="text-neon-cyan"/></div>
                    <div>
                      <h5>Email Me</h5>
                      <p className="text-muted">ramzan.builds@gmail.com</p>
                    </div>
                  </a>
                  
                  <a href="tel:03703770800" className="method-item glass mt-4">
                    <div className="method-icon"><Phone size={24} className="text-neon-pink"/></div>
                    <div>
                      <h5>Call Me</h5>
                      <p className="text-muted">0370-3770800</p>
                    </div>
                  </a>

                  <a href="https://github.com/RA-Chaudhry" target="_blank" rel="noopener noreferrer" className="method-item glass mt-4">
                    <div className="method-icon"><GithubIcon size={24} className="text-neon-purple"/></div>
                    <div>
                      <h5>GitHub</h5>
                      <p className="text-muted">https://github.com/RA-Chaudhry</p>
                    </div>
                  </a>
                </div>
              </div>
              
              <div className="contact-form-placeholder">
                <div className="hero-bg" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0}}>
                   <div className="glow-node node-2" style={{width: '200px', height: '200px', opacity: 0.3}}></div>
                </div>
                <form className="form-content" style={{position: 'relative', zIndex: 1}} onSubmit={(e) => {
                  e.preventDefault();
                  
                  if (!formData.name || !formData.email || !formData.message) return;
                  
                  setSubmitStatus('sending');
                  
                  const serviceId = 'service_360i738';
                  const templateId = 'template_tc22zio'; 
                  const publicKey = '3KDXyfeBlywGlNpsU';
                  
                  const templateParams = {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                  };

                  emailjs.send(serviceId, templateId, templateParams, publicKey)
                    .then((result) => {
                        console.log(result.text);
                        setSubmitStatus('success');
                        setFormData({ name: '', email: '', message: '' });
                        setTimeout(() => setSubmitStatus(null), 5000);
                    }, (error) => {
                        console.log(error.text);
                        setSubmitStatus('error');
                        setTimeout(() => setSubmitStatus(null), 5000);
                    });
                }}>
                  <h3 className="mb-6">Send A <span className="text-neon-purple font-bold">Message</span></h3>
                  
                  {submitStatus === 'success' && (
                    <div style={{color: '#4ade80', marginBottom: '15px', background: 'rgba(74, 222, 128, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(74, 222, 128, 0.2)'}}>
                      Thanks! Your message has been sent successfully.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div style={{color: '#f87171', marginBottom: '15px', background: 'rgba(248, 113, 113, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(248, 113, 113, 0.2)'}}>
                      Failed to send message. Please verify your Template ID.
                    </div>
                  )}

                  <div className="input-group">
                    <input type="text" placeholder="Your Name" className="glass-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} disabled={submitStatus === 'sending'} />
                  </div>
                  <div className="input-group">
                    <input type="email" placeholder="Your Email" className="glass-input" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} disabled={submitStatus === 'sending'} />
                  </div>
                  <div className="input-group">
                    <textarea placeholder="Tell me about your project..." rows="4" className="glass-input" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} disabled={submitStatus === 'sending'}></textarea>
                  </div>
                  <button type="submit" className="primary-btn w-full mt-4" style={{width: '100%', justifyContent: 'center', opacity: submitStatus === 'sending' ? 0.7 : 1}} disabled={submitStatus === 'sending'}>
                    <span className="text-gradient">{submitStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              </div>
           </div>
        </section>
      </main>
      
      {/* FOOTER */}
      <footer className="footer glass">
        <div className="container footer-content">
          <div className="footer-logo">
             <span className="text-gradient">MUHAMMAD RAMZAN</span>
             <p>AI Automation Engineer | Python Backend Developer</p>
          </div>
          <div className="footer-copyright text-muted">
            &copy; {new Date().getFullYear()} Muhammad Ramzan. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
