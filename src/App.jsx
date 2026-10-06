import { useState, useEffect } from 'react';
import ParticleNetwork from './ParticleNetwork';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechMatrix from './components/TechMatrix';
import ArchitectureViewer from './components/ArchitectureViewer';
import Projects from './components/Projects';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });

  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3500);
  };

  const closeToast = () => {
    setToast(prev => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'tech', 'architecture', 'projects', 'experience', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 200) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Background Particle Polygon Network */}
      <ParticleNetwork />

      {/* Top Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={scrollTo} 
        onOpenResume={() => setResumeModalOpen(true)} 
      />

      {/* Hero Section */}
      <Hero 
        onNavigate={scrollTo} 
        onOpenResume={() => setResumeModalOpen(true)} 
        onShowToast={showToast} 
      />

      {/* Main Content Sections */}
      <main>
        {/* About Section */}
        <About onNavigate={scrollTo} />

        {/* Tech Matrix Section */}
        <TechMatrix />

        {/* Interactive Architecture Flow Explorer */}
        <ArchitectureViewer onNavigate={scrollTo} />

        {/* Production Projects Showcase */}
        <Projects onNavigate={scrollTo} />

        {/* Experience & Education Dual Timeline */}
        <ExperienceEducation />

        {/* Contact Section with EmailJS & Direct WhatsApp */}
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollTo} />

      {/* High-Resolution Resume Modal with Print/Download */}
      <ResumeModal 
        isOpen={resumeModalOpen} 
        onClose={() => setResumeModalOpen(false)} 
        onShowToast={showToast} 
      />

      {/* Toast Notification */}
      <Toast 
        message={toast.message} 
        visible={toast.visible} 
        onClose={closeToast} 
      />
    </div>
  );
}

export default App;
