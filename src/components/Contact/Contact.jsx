import { useState } from 'react';
import { Check, Copy, FileDown, Mail, MapPin, Phone } from 'lucide-react';
import { GitHubIcon } from '../Icons';
import { PROFILE } from '../../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      className="contact section"
      id="contact"
      data-ambient="rgba(34, 211, 238, 0.18)"
      data-ambient-secondary="rgba(124, 107, 255, 0.18)"
    >
      <div className="contact-shell" data-animate="reveal">
        <div className="contact-header">
          <div>
            <div className="section-kicker">
              <span className="section-kicker-dot" />
              <span>Let&apos;s Connect</span>
            </div>
            <h2 className="section-title">
              Ready to <span className="section-title-serif">Build</span> Together
            </h2>
            <p className="contact-lead">
              Available for senior full-stack web, React Native mobile, and Web3 engineering roles
              or end-to-end product builds.
            </p>
          </div>

          <button type="button" className="contact-print-btn" onClick={() => window.print()}>
            <FileDown size={16} />
            <span>Print / Save CV as PDF</span>
          </button>
        </div>

        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-item-main">
              <Mail size={18} className="contact-icon" />
              <div>
                <span className="contact-label">Email</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-value">
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              className="contact-copy-btn"
              onClick={() => handleCopy('email', PROFILE.email)}
              aria-label="Copy email address"
            >
              {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact-item">
            <div className="contact-item-main">
              <Phone size={18} className="contact-icon" />
              <div>
                <span className="contact-label">Phone</span>
                <a href={`tel:${PROFILE.phone}`} className="contact-value">
                  {PROFILE.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              className="contact-copy-btn"
              onClick={() => handleCopy('phone', PROFILE.phone)}
              aria-label="Copy phone number"
            >
              {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact-item">
            <div className="contact-item-main">
              <MapPin size={18} className="contact-icon" />
              <div>
                <span className="contact-label">Location</span>
                <span className="contact-value">{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item contact-item-link"
          >
            <div className="contact-item-main">
              <GitHubIcon size={18} className="contact-icon" />
              <div>
                <span className="contact-label">GitHub</span>
                <span className="contact-value">{PROFILE.githubHandle}</span>
              </div>
            </div>
          </a>
        </div>

        <footer className="portfolio-footer">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Full-Stack Web · React Native · Web3</span>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
