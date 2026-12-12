import { useEffect, useState } from 'react';
import './SectionRail.css';

const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [checkpoints, setCheckpoints] = useState(() =>
    SECTIONS.map((s, idx) => ({ ...s, pct: (idx / (SECTIONS.length - 1)) * 90 + 4 }))
  );

  useEffect(() => {
    const computePositions = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const next = SECTIONS.map((s, idx) => {
        const el = document.getElementById(s.id);
        if (!el) return { ...s, pct: (idx / (SECTIONS.length - 1)) * 90 + 4 };
        const rawPct = (Math.max(0, el.offsetTop - 80) / maxScroll) * 100;
        // Clamp slightly away from 0% and 100% edges so labels never clip
        const clamped = Math.max(4, Math.min(95, rawPct));
        return { ...s, pct: idx === 0 ? 4 : clamped };
      });
      setCheckpoints(next);
    };

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      setProgress(pct);

      // Active section based on scroll position
      let current = 'hero';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY + window.innerHeight * 0.35 >= el.offsetTop) {
          current = s.id;
        }
      }
      setActiveId(current);
    };

    computePositions();
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computePositions);
    const t = setTimeout(computePositions, 400);

    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computePositions);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="bottom-progress-bar" aria-label="Section progress checkpoints">
      <div className="bottom-track-line">
        <div className="bottom-track-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="bottom-checkpoints">
        {checkpoints.map((cp) => {
          const isActive = activeId === cp.id;
          const isPassed = progress >= cp.pct - 1;
          return (
            <button
              key={cp.id}
              type="button"
              onClick={() => scrollTo(cp.id)}
              className={`cp-btn ${isActive ? 'is-active' : ''} ${
                isPassed ? 'is-passed' : ''
              }`}
              style={{ left: `${cp.pct}%` }}
            >
              <span className="cp-dot" />
              <span className="cp-label">{cp.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
