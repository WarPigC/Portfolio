import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section reveal contact-section">
      <div className="section-header">
        <div className="section-title-row">
          <h2 className="section-title">
            <span className="section-index">04</span>
            Get in Touch
          </h2>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div className="contact-body">
        <p className="contact-lead">
          Open to software engineering roles, systems programming, and impactful full-stack or IoT builds.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${PROFILE.email}`} className="contact-email-link">
            <Mail size={18} />
            <span>{PROFILE.email}</span>
          </a>

          <button type="button" onClick={copyEmail} className="copy-email-btn">
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        <div className="contact-meta-row">
          <span className="contact-meta-item">
            <MapPin size={14} /> {PROFILE.location}
          </span>
          <span className="contact-meta-item">
            <Phone size={14} /> {PROFILE.phone}
          </span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Github size={14} /> GitHub
          </a>
        </div>
      </div>

      <footer className="site-footer">
        <span>Built by {PROFILE.name}</span>
        <span>Catppuccin Mocha · React + Vite</span>
      </footer>
    </section>
  );
}
