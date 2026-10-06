import { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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

export default function Navbar({ activeSection, onNavigate, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'tech', label: 'Tech Matrix' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience & Edu' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div 
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          {/* Logo Brand */}
          <div className="logo cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="logo-badge">
              <span className="logo-pulse"></span>
              <span className="text-gradient logo-text">{personalInfo.brandName}</span>
            </div>
            <span className="logo-tag">AI / Backend</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav nav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="header-actions">
            <button 
              className="resume-nav-btn glass"
              onClick={onOpenResume}
              title="View & Download Resume"
            >
              <FileText size={16} className="text-neon-cyan" />
              <span>Resume</span>
            </button>

            <button 
              className="talk-nav-btn primary-btn-compact"
              onClick={() => handleNavClick('contact')}
            >
              <Sparkles size={15} />
              <span>Let's Talk</span>
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer glass">
            <div className="mobile-nav-links">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="mobile-drawer-actions">
                <button 
                  className="resume-nav-btn glass w-full mb-3"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                >
                  <FileText size={18} className="text-neon-cyan" />
                  <span>View Resume / CV</span>
                </button>
                <button 
                  className="primary-btn w-full"
                  onClick={() => handleNavClick('contact')}
                >
                  <Send size={16} />
                  <span>Get In Touch</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
