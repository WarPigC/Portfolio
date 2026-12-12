import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Hammer } from 'lucide-react';
import './ProjectList.css';

const VIBRANT_COLORS = [
  '#f38ba8', // red
  '#89b4fa', // blue
  '#a6e3a1', // green
  '#fab387', // peach
  '#cba6f7', // mauve
  '#94e2d5', // teal
  '#f9e2af', // yellow
  '#89dceb', // sky
];

function ProjectCard({ project, index, onSelect }) {
  const [chaseColor, setChaseColor] = useState(VIBRANT_COLORS[0]);

  const handleEnter = () => {
    const next = VIBRANT_COLORS[Math.floor(Math.random() * VIBRANT_COLORS.length)];
    setChaseColor(next);
  };

  const num = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`project-row ${index % 2 === 1 ? 'is-right' : 'is-left'}`}
      style={{ '--chase-color': chaseColor }}
      onMouseEnter={handleEnter}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      <div className="project-row-meta">
        <span className="project-num">{num}</span>
        {project.currentlyBuilding && (
          <span className="building-flag">
            <Hammer size={12} />
            Currently Building
          </span>
        )}
        <span className="project-inspect-hint">
          Details <ArrowUpRight size={13} />
        </span>
      </div>

      <div className="project-row-top">
        <div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </div>

        {project.caseStudyPath && (
          <Link
            to={project.caseStudyPath}
            className="case-study-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Open Page</span>
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <p className="project-summary">{project.summary}</p>

      <div className="project-stack-line">
        {project.stack.map((tech) => (
          <span key={tech} className="stack-token">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ProjectList({
  id,
  indexLabel,
  title,
  projects,
  onSelectProject,
}) {
  return (
    <section id={id} className="section reveal">
      <div className="section-header">
        <div className="section-title-row">
          <h2 className="section-title">
            <span className="section-index">{indexLabel}</span>
            {title}
          </h2>
        </div>
        <div className="sep-fade-right" />
      </div>

      <div className="project-stagger-list">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
