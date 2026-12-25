import { Fragment, useEffect, useRef, useState } from 'react';
import { Database, TestTube2, Webhook } from 'lucide-react';
import { SKILL_LANES } from '../data/skills';
import { TECH_ICONS } from '../data/techIcons';
import './Skills.css';

const LUCIDE_MAP = {
  Database,
  Webhook,
  TestTube2,
};

function SkillIcon({ item }) {
  if (item.si && TECH_ICONS[item.si]) {
    return (
      <svg
        className="sm-icon"
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={TECH_ICONS[item.si].path} />
      </svg>
    );
  }
  const Fallback = LUCIDE_MAP[item.lucide] || Database;
  return <Fallback size={17} className="sm-icon" aria-hidden="true" />;
}

function FlowArrow() {
  return (
    <div className="sm-arrow" aria-hidden="true">
      <svg className="sm-arrow-h" viewBox="0 0 36 16" width="36" height="16" fill="none">
        <line x1="1" y1="8" x2="32" y2="8" stroke="currentColor" strokeWidth="1.25" />
        <polyline
          points="27,3.5 33,8 27,12.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="sm-arrow-v" viewBox="0 0 16 26" width="16" height="26" fill="none">
        <line x1="8" y1="1" x2="8" y2="22" stroke="currentColor" strokeWidth="1.25" />
        <polyline
          points="3.5,17 8,23 12.5,17"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function StageColumn({ stage, stageId, activeKey, selectedKey, onHover, onLeave, onToggle }) {
  const isStageActive =
    activeKey?.stageId === stageId || selectedKey?.stageId === stageId;

  return (
    <div className={`sm-stage ${isStageActive ? 'is-stage-active' : ''}`}>
      <h4 className="sm-stage-label">{stage.label}</h4>
      <ul className="sm-item-list">
        {stage.items.map((item) => {
          const itemKey = `${stageId}:${item.label}`;
          const isSelected = selectedKey?.itemKey === itemKey;
          const isHovered = activeKey?.itemKey === itemKey;
          const isActive = isSelected || isHovered;

          return (
            <li key={itemKey}>
              <button
                type="button"
                className={`sm-item ${isActive ? 'is-active' : ''}`}
                style={{ '--item-color': item.color }}
                aria-pressed={isSelected}
                onMouseEnter={() => onHover({ stageId, itemKey })}
                onMouseLeave={onLeave}
                onFocus={() => onHover({ stageId, itemKey })}
                onBlur={onLeave}
                onClick={() => onToggle({ stageId, itemKey })}
              >
                <span className="sm-icon-wrap">
                  <SkillIcon item={item} />
                </span>
                <span className="sm-item-name">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Skills() {
  const [hoverKey, setHoverKey] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedKey(null);
        setHoverKey(null);
      }
    };
    const handleClickOutside = (e) => {
      if (sectionRef.current && !sectionRef.current.contains(e.target)) {
        setSelectedKey(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, []);

  const handleToggle = (keyObj) => {
    setSelectedKey((prev) =>
      prev?.itemKey === keyObj.itemKey ? null : keyObj
    );
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-header skills-section-header">
        <div className="section-title-row">
          <h2 id="skills-heading" className="section-title">
            <span className="section-index">02</span>
            Skills
          </h2>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div className="sm-lanes">
        {SKILL_LANES.map((lane) => (
          <div key={lane.id} className={`sm-lane sm-lane-${lane.id}`}>
            <div className="sm-lane-head">
              <h3 className="sm-lane-title">{lane.label}</h3>
              <span className="sm-lane-sub">{lane.subtitle}</span>
            </div>

            <div className="sm-lane-body">
              <div className="sm-flow">
                {lane.stages.map((stage, idx) => (
                  <Fragment key={stage.id}>
                    <StageColumn
                      stage={stage}
                      stageId={stage.id}
                      activeKey={hoverKey}
                      selectedKey={selectedKey}
                      onHover={setHoverKey}
                      onLeave={() => setHoverKey(null)}
                      onToggle={handleToggle}
                    />
                    {idx < lane.stages.length - 1 && <FlowArrow />}
                  </Fragment>
                ))}
              </div>

              {lane.companion && (
                <div className="sm-companion-wrap">
                  <StageColumn
                    stage={lane.companion}
                    stageId={lane.companion.id}
                    activeKey={hoverKey}
                    selectedKey={selectedKey}
                    onHover={setHoverKey}
                    onLeave={() => setHoverKey(null)}
                    onToggle={handleToggle}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
