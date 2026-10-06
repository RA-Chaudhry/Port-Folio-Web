import { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, 
  CheckCircle2, AlertCircle, Copy, Check, ExternalLink, Sparkles 
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';

const GithubIcon = ({ size = 22, className = "" }) => (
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

const WhatsAppIcon = ({ size = 22, className = "" }) => (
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
    className={`lucide lucide-whatsapp ${className}`}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState(null); // 'sending', 'success', 'error'
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
      onShowToast("Email address copied to clipboard!");
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
      onShowToast("Phone number copied to clipboard!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitStatus('sending');

    const serviceId = 'service_360i738';
    const templateId = 'template_tc22zio';
    const publicKey = '3KDXyfeBlywGlNpsU';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || 'Portfolio Inquiry',
      message: formData.message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        onShowToast("Message sent successfully!");
        setTimeout(() => setSubmitStatus(null), 6000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus(null), 6000);
      });
  };

  return (
    <section id="contact" className="section container">
      <div className="section-header text-center">
        <span className="section-badge glass">GET IN TOUCH</span>
        <h2 className="section-title">
          LET'S BUILD <span className="text-gradient">SOMETHING EXCEPTIONAL</span>
        </h2>
        <p className="section-subtitle text-muted">
          Looking for an AI Engineer or Python Backend Specialist for your team or project? Send a message or connect directly via WhatsApp, Email, or Phone.
        </p>
      </div>

      <div className="contact-main-wrapper glass mt-8">
        {/* Left Column: Direct Contact Cards */}
        <div className="contact-info-col">
          <h3 className="contact-col-title">Direct Channels</h3>
          <p className="contact-col-desc text-muted">
            I respond quickly to professional inquiries, interview invitations, and project discussions.
          </p>

          <div className="contact-channels-list mt-6">
            {/* Email Card */}
            <div className="contact-channel-card glass">
              <div className="channel-icon-box bg-cyan-subtle">
                <Mail size={22} className="text-neon-cyan" />
              </div>
              <div className="channel-content">
                <span className="channel-label">Email Address</span>
                <a href={`mailto:${personalInfo.email}`} className="channel-val">
                  {personalInfo.email}
                </a>
              </div>
              <button 
                className="channel-action-btn"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                title="Copy Email"
              >
                {copiedEmail ? <Check size={16} className="text-green" /> : <Copy size={16} />}
              </button>
            </div>

            {/* WhatsApp / Phone Card */}
            <div className="contact-channel-card glass">
              <div className="channel-icon-box bg-pink-subtle">
                <WhatsAppIcon size={22} className="text-neon-pink" />
              </div>
              <div className="channel-content">
                <span className="channel-label">WhatsApp & Call</span>
                <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="channel-val">
                  {personalInfo.phone}
                </a>
              </div>
              <a 
                href={personalInfo.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="channel-action-btn"
                title="Open WhatsApp Chat"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            {/* GitHub Card */}
            <div className="contact-channel-card glass">
              <div className="channel-icon-box bg-purple-subtle">
                <GithubIcon size={22} className="text-neon-purple" />
              </div>
              <div className="channel-content">
                <span className="channel-label">GitHub Profile</span>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="channel-val">
                  github.com/RA-Chaudhry
                </a>
              </div>
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="channel-action-btn"
                title="Visit GitHub"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            {/* Location Card */}
            <div className="contact-channel-card glass">
              <div className="channel-icon-box bg-cyan-subtle">
                <MapPin size={22} className="text-neon-cyan" />
              </div>
              <div className="channel-content">
                <span className="channel-label">Current Location</span>
                <span className="channel-val text-muted">
                  {personalInfo.location} (Open to Onsite & Remote)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="contact-form-col">
          <form className="vip-contact-form" onSubmit={handleSubmit}>
            <div className="form-header-badge">
              <Sparkles size={16} className="text-neon-cyan" />
              <span>Send Direct Message</span>
            </div>

            {/* Status Notifications */}
            {submitStatus === 'success' && (
              <div className="form-alert alert-success">
                <CheckCircle2 size={20} />
                <span>Thank you! Your message has been dispatched successfully. I will get back to you shortly.</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="form-alert alert-error">
                <AlertCircle size={20} />
                <span>Message sending failed. Please email directly to {personalInfo.email} or WhatsApp at {personalInfo.phone}.</span>
              </div>
            )}

            <div className="form-row">
              <div className="input-field-group">
                <label className="field-label">Your Name *</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  className="vip-input glass"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={submitStatus === 'sending'}
                />
              </div>

              <div className="input-field-group">
                <label className="field-label">Your Email *</label>
                <input
                  type="email"
                  placeholder="e.g. john@company.com"
                  className="vip-input glass"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={submitStatus === 'sending'}
                />
              </div>
            </div>

            <div className="input-field-group mt-4">
              <label className="field-label">Subject / Purpose</label>
              <input
                type="text"
                placeholder="e.g. AI Engineer Role / Project Consultation"
                className="vip-input glass"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                disabled={submitStatus === 'sending'}
              />
            </div>

            <div className="input-field-group mt-4">
              <label className="field-label">Your Message *</label>
              <textarea
                rows={5}
                placeholder="Tell me about your AI system, backend challenges, or role details..."
                className="vip-input glass"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                disabled={submitStatus === 'sending'}
              ></textarea>
            </div>

            <button
              type="submit"
              className="primary-btn w-full mt-5"
              style={{ justifyContent: 'center' }}
              disabled={submitStatus === 'sending'}
            >
              <Send size={18} />
              <span>{submitStatus === 'sending' ? 'Transmitting Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
