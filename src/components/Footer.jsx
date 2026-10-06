import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-vip glass">
      <div className="container footer-vip-container">
        {/* Top Tier */}
        <div className="footer-top-row">
          <div className="footer-brand-info">
            <div className="logo cursor-pointer" onClick={() => onNavigate('home')}>
              <span className="text-gradient logo-text">{personalInfo.brandName}</span>
              <span className="logo-tag">AI / Backend</span>
            </div>
            <p className="footer-tagline text-muted mt-2">
              AI Systems, Hybrid RAG Pipelines & Asynchronous Backend Engineering.
            </p>
          </div>

          <div className="footer-nav-links">
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>About</a>
            <a href="#tech" onClick={(e) => { e.preventDefault(); onNavigate('tech'); }}>Tech Matrix</a>
            <a href="#architecture" onClick={(e) => { e.preventDefault(); onNavigate('architecture'); }}>Architecture</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); onNavigate('projects'); }}>Projects</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); onNavigate('experience'); }}>Experience</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>Contact</a>
          </div>

          <div className="footer-social-box">
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <button 
              className="back-to-top-btn glass" 
              onClick={scrollToTop}
              title="Back to Top"
            >
              <ArrowUp size={16} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Tier */}
        <div className="footer-bottom-row">
          <div className="footer-system-status">
            <span className="status-ping-dot"></span>
            <span>All System Workflows Nominal</span>
          </div>

          <div className="footer-copyright text-muted">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React 19 & Vanilla CSS.
          </div>
        </div>
      </div>
    </footer>
  );
}
