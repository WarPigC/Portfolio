import { useMemo, useState } from 'react';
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

const CATEGORY_ORDER = [
  'Cloud',
  'AI',
  'CS fundamentals',
  'Networking & security',
  'Other',
];

const MAX_VISIBLE = 3;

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

const MONTHS = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parseCertDate(dateStr) {
  const s = String(dateStr || '').trim();
  const fullMatch = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (fullMatch) {
    const m = MONTHS[fullMatch[1].slice(0, 3).toLowerCase()] ?? 0;
    return Date.UTC(Number(fullMatch[3]), m, Number(fullMatch[2]));
  }
  const monthYearMatch = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const m = MONTHS[monthYearMatch[1].slice(0, 3).toLowerCase()] ?? 0;
    return Date.UTC(Number(monthYearMatch[2]), m, 1);
  }
  const yearMatch = s.match(/^(\d{4})$/);
  if (yearMatch) {
    return Date.UTC(Number(yearMatch[1]), 0, 1);
  }
  const parsed = Date.parse(s);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function CertBadgeIcon({ cert }) {
  if (cert.si && TECH_ICONS[cert.si]) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d={TECH_ICONS[cert.si].path} />
      </svg>
    );
  }
  const Icon = ICON_MAP[cert.icon] || ShieldCheck;
  return <Icon size={16} aria-hidden="true" />;
}

export default function Certifications() {
  const [expanded, setExpanded] = useState({});

  const groups = useMemo(() => {
    const map = new Map();

    CERTIFICATIONS.forEach((cert) => {
      const cat = CATEGORY_ORDER.includes(cert.category) ? cert.category : 'Other';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(cert);
    });

    return CATEGORY_ORDER.filter((cat) => map.has(cat)).map((cat) => ({
      category: cat,
      items: map.get(cat).sort((a, b) => parseCertDate(b.date) - parseCertDate(a.date)),
    }));
  }, []);

  const toggleCategory = (category) => {
    setExpanded((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <section
      id="certifications"
      className="section certs-section"
      aria-labelledby="certifications-heading"
    >
      <div className="section-header">
        <div className="section-title-row">
          <h2 id="certifications-heading" className="section-title">
            <span className="section-index">03</span>
            Certifications
          </h2>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div className="certs-rows">
        {groups.map(({ category, items }) => {
          const isExpanded = Boolean(expanded[category]);
          const hasOverflow = items.length > MAX_VISIBLE;
          const visibleItems = isExpanded ? items : items.slice(0, MAX_VISIBLE);
          const hiddenCount = items.length - MAX_VISIBLE;
          const listId = `cert-group-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

          return (
            <div key={category} className="certs-row">
              <div className="certs-row-label">
                <h3 className="certs-theme-name">{category}</h3>
                <span className="certs-theme-count" aria-label={`${items.length} certificates`}>
                  {items.length}
                </span>
              </div>

              <div className="certs-row-content">
                <ul id={listId} className="certs-list">
                  {visibleItems.map((cert) => (
                    <li key={cert.id} className="certs-item">
                      <span
                        className="certs-logo"
                        style={{ '--cert-accent': cert.accent }}
                        aria-hidden="true"
                      >
                        <CertBadgeIcon cert={cert} />
                      </span>
                      <span className="certs-title">{cert.title}</span>
                      <span className="certs-meta">
                        {cert.issuer} · {cert.date}
                      </span>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certs-ext-link"
                        aria-label={`Verify ${cert.title} from ${cert.issuer} (opens in a new tab)`}
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                {hasOverflow && (
                  <button
                    type="button"
                    className="certs-more-btn"
                    aria-expanded={isExpanded}
                    aria-controls={listId}
                    onClick={() => toggleCategory(category)}
                  >
                    {isExpanded ? 'Show less' : `+${hiddenCount} more`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
