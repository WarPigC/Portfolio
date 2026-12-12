import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Code2,
  Coffee,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import { TECH_ICONS } from '../data/techIcons';
import './Certifications.css';

const ICON_MAP = {
  Sparkles,
  Briefcase,
  GitBranch,
  Code2,
  Database,
  Terminal,
  Coffee,
  FileCode2,
};

function CertBadgeIcon({ cert }) {
  if (cert.si && TECH_ICONS[cert.si]) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d={TECH_ICONS[cert.si].path} />
      </svg>
    );
  }
  const Icon = ICON_MAP[cert.icon] || ShieldCheck;
  return <Icon size={16} />;
}

export default function Certifications() {
  const [revealed, setRevealed] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [hoveringField, setHoveringField] = useState(false);
  const fieldRef = useRef(null);

  // Slow blink once every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 650);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const el = fieldRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="certifications" className="section reveal">
      <div className="section-header">
        <div className="section-title-row">
          <h2 className="section-title">
            <span className="section-index">03</span>
            Certifications
          </h2>

          <button
            type="button"
            className={`eye-toggle-btn ${revealed ? 'is-revealed' : ''} ${
              isBlinking ? 'is-blinking' : ''
            }`}
            onClick={() => setRevealed((v) => !v)}
            aria-label="Reveal or hide certifications"
          >
            <svg
              className="eye-svg"
              viewBox="0 0 28 20"
              width="24"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 10C5.2 4.8 9.4 2.5 14 2.5C18.6 2.5 22.8 4.8 26 10C22.8 15.2 18.6 17.5 14 17.5C9.4 17.5 5.2 15.2 2 10Z" />
              <circle cx="14" cy="10" r="3.2" />
            </svg>
            <span className="eye-tooltip">Reveal/Hide</span>
          </button>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div
        ref={fieldRef}
        className={`cert-field ${revealed ? 'is-revealed' : ''} ${
          hoveringField ? 'is-hovering' : ''
        }`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHoveringField(true)}
        onMouseLeave={() => setHoveringField(false)}
      >
        <div className="cert-scatter-layer">
          {CERTIFICATIONS.map((cert) => (
            <a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`cert-node ${cert.featured ? 'is-featured' : 'is-archive'}`}
              style={{
                '--x': `${cert.pos.x}%`,
                '--y': `${cert.pos.y}%`,
                '--rot': `${cert.pos.r}deg`,
                '--cert-accent': cert.accent,
              }}
            >
              <span className="cert-icon-box">
                <CertBadgeIcon cert={cert} />
              </span>
              <div className="cert-info">
                <span className="cert-title">{cert.title}</span>
                <span className="cert-meta">
                  {cert.issuer} · {cert.date}
                </span>
              </div>
              <ExternalLink size={13} className="cert-ext" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
