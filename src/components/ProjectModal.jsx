import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Hammer, X } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  const [closing, setClosing] = useState(false);

  const triggerClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 240);
  };

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') triggerClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className={`modal-backdrop ${closing ? 'is-closing' : 'is-open'}`}
      onClick={triggerClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className={`modal-panel ${closing ? 'is-closing' : 'is-open'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close-btn"
          onClick={triggerClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <div className="modal-title-row">
            <h2 className="modal-title">{project.title}</h2>
            {project.currentlyBuilding && (
              <span className="building-flag">
                <Hammer size={12} />
                Currently Building
              </span>
            )}
          </div>
          <p className="modal-tagline">{project.tagline}</p>
        </div>

        <div className="sep-fade-right" />

        <div className="modal-body">
          <p className="modal-summary">{project.summary}</p>

          {project.highlights?.length > 0 && (
            <ul className="modal-highlights">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}

          <div className="modal-stack">
            {project.stack.map((tech) => (
              <span key={tech} className="stack-token">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          {project.caseStudyPath && (
            <Link to={project.caseStudyPath} className="modal-primary-btn">
              <span>Open Dedicated Page</span>
              <ArrowRight size={15} />
            </Link>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-secondary-btn"
            >
              <Github size={15} />
              <span>Repository</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-secondary-btn"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
