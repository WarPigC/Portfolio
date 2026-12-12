import { Database, TestTube2, Webhook } from 'lucide-react';
import { SKILLS } from '../data/skills';
import { TECH_ICONS } from '../data/techIcons';
import './Skills.css';

const LUCIDE_MAP = {
  Database,
  Webhook,
  TestTube2,
};

// Straight alignment, really irregular spacing between boxes
const IRREGULAR_GAPS = [
  '4px 26px 8px 6px',
  '12px 6px 4px 18px',
  '2px 32px 14px 4px',
  '16px 10px 6px 28px',
  '4px 18px 10px 4px',
  '10px 36px 4px 14px',
  '6px 8px 16px 22px',
  '14px 24px 6px 8px',
  '2px 12px 12px 30px',
];

function SkillIcon({ skill }) {
  if (skill.si && TECH_ICONS[skill.si]) {
    const iconData = TECH_ICONS[skill.si];
    return (
      <svg
        className="skill-svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={iconData.path} />
      </svg>
    );
  }
  const Fallback = LUCIDE_MAP[skill.lucide] || Database;
  return <Fallback size={16} className="skill-svg" />;
}

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="section-header">
        <div className="section-title-row">
          <h2 className="section-title">
            <span className="section-index">02</span>
            Skills
          </h2>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div className="skills-cluster">
        {SKILLS.map((skill, idx) => (
          <div
            key={skill.name}
            className="skill-pill"
            style={{
              '--skill-color': skill.color,
              margin: IRREGULAR_GAPS[idx % IRREGULAR_GAPS.length],
            }}
          >
            <span className="skill-icon-wrap">
              <SkillIcon skill={skill} />
            </span>
            <span className="skill-label">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
