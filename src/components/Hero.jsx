import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-name-block">
            <h1 className="hero-name">{PROFILE.name}</h1>
            {/* Double-ended fading separator spanning full name + extra space */}
            <div className="sep-fade-both hero-name-sep" />
          </div>

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-quick-links">
            <a href={`mailto:${PROFILE.email}`} aria-label="Email" title={PROFILE.email}>
              <Mail size={26} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={26} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={26} />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-avatar-wrap">
            <img
              src="/aniruddh.jpg"
              alt={PROFILE.name}
              className="hero-avatar"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
