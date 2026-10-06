import { useState, useEffect } from 'react';
import { 
  ArrowRight, Copy, Check, FileText, Sparkles, 
  Terminal, Database, Brain, Zap, ArrowDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onNavigate, onOpenResume, onShowToast }) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Typewriter effect for rotating taglines
  useEffect(() => {
    const currentTagline = personalInfo.taglines[taglineIndex];
    const typingSpeed = isDeleting ? 30 : 60;
    const pauseDuration = 2200;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentTagline.length) {
          setDisplayedText(currentTagline.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentTagline.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % personalInfo.taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, taglineIndex]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    onShowToast("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg">
        <div className="glow-node node-1"></div>
        <div className="glow-node node-2"></div>
        <div className="glow-node node-3"></div>
      </div>

      <div className="container hero-container">
        {/* Left Column: Text & CTAs */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-pill glass">
            <span className="status-dot"></span>
            <span className="status-text">Open to AI Engineer & Backend Roles</span>
          </div>

          <div className="hero-titles-wrapper">
            <h1 className="hero-title">
              MUHAMMAD <span className="text-gradient animated-name">RAMZAN</span>
            </h1>
            
            <div className="typewriter-container">
              <span className="typewriter-prefix text-neon-cyan">&gt; </span>
              <span className="typewriter-text">{displayedText}</span>
              <span className="typewriter-cursor">|</span>
            </div>
          </div>

          <p className="hero-description">
            Designing and building <strong>LLM-powered systems</strong>, <strong>Hybrid RAG pipelines</strong> (BM25 + RRF + Cross-Encoder Reranking), and <strong>high-throughput async backends</strong> using FastAPI, Celery, Redis, and Vector DBs. Industrial automation exposure from SCADA operations at Pakistan State Oil.
          </p>

          {/* Action CTAs */}
          <div className="hero-actions">
            <button 
              className="primary-btn"
              onClick={() => onNavigate('projects')}
            >
              <span>Explore Projects</span>
              <ArrowRight size={18} className="btn-icon" />
            </button>

            <button 
              className="secondary-btn"
              onClick={() => onNavigate('architecture')}
            >
              <Brain size={18} className="text-neon-cyan" />
              <span>System Architecture</span>
            </button>

            <button 
              className="resume-action-btn glass"
              onClick={onOpenResume}
              title="Preview & Download CV"
            >
              <FileText size={17} className="text-neon-pink" />
              <span>Resume</span>
            </button>
          </div>

          {/* Quick Copy Email Bar */}
          <div className="hero-email-bar glass" onClick={handleCopyEmail}>
            <span className="email-label">Direct Contact:</span>
            <code className="email-code">{personalInfo.email}</code>
            <button className="copy-icon-btn" aria-label="Copy Email">
              {copied ? <Check size={16} className="text-green" /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        {/* Right Column: Cyber Avatar & Floating Badges */}
        <div className="hero-avatar-column">
          <div className="cyber-avatar-frame">
            {/* Glowing Orbit Rings */}
            <div className="avatar-orbit-ring ring-1"></div>
            <div className="avatar-orbit-ring ring-2"></div>
            
            <div className="avatar-inner glass">
              {!imageError ? (
                <img 
                  src="/profile.jpg" 
                  alt="Muhammad Ramzan - AI Engineer" 
                  className="profile-img" 
                  onError={() => setImageError(true)} 
                />
              ) : (
                <div className="placeholder-icon">MR</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="scroll-indicator" onClick={() => onNavigate('about')}>
        <span className="scroll-text">Scroll to explore</span>
        <ArrowDown size={16} className="scroll-arrow" />
      </div>
    </section>
  );
}
