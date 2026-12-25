import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import ProjectSlider from './ProjectSlider';
import './ProjectList.css';

const FILTERS = [
  { id: 'all', label: 'All', hash: '' },
  { id: 'web', label: 'Web', hash: '#web' },
  { id: 'systems', label: 'Systems', hash: '#systems' },
  { id: 'iot', label: 'IoT', hash: '#iot' },
  { id: 'in-progress', label: 'In progress', hash: '#in-progress' },
];

const HASH_TO_FILTER = {
  '#web': 'web',
  '#systems': 'systems',
  '#iot': 'iot',
  '#in-progress': 'in-progress',
};

const DOMAIN_META = {
  web: { label: 'WEB', color: 'var(--ctp-blue)' },
  systems: { label: 'SYSTEMS', color: 'var(--ctp-mauve)' },
  iot: { label: 'IOT', color: 'var(--ctp-teal)' },
};

const STATUS_META = {
  live: { label: 'LIVE', className: 'is-live' },
  shipped: { label: 'SHIPPED', className: 'is-shipped' },
  'in-progress': { label: 'IN PROGRESS', className: 'is-in-progress' },
};

const MAX_FEATURED = 4;
const MAX_IN_PROGRESS = 2;
const INITIAL_COLLAPSED_COUNT = 6;

// Deterministic 7-character hex short ID derived from slug (never stored)
function deriveShortId(slug) {
  let hash = 0x811c9dc5;
  const str = String(slug || '');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

function parseDateValue(dateStr, yearFallback = 0) {
  const m = String(dateStr || '').match(/^(\d{4})-(\d{2})$/);
  if (m) return Number(m[1]) * 100 + Number(m[2]);
  return Number(yearFallback || 0) * 100;
}

function getInitialFilter() {
  if (typeof window === 'undefined') return 'all';
  return HASH_TO_FILTER[window.location.hash.toLowerCase()] || 'all';
}

function RailNode({ domain, status }) {
  const color = DOMAIN_META[domain]?.color || 'var(--ctp-blue)';
  const isInProgress = status === 'in-progress';

  return (
    <span className="pl-rail-col" aria-hidden="true">
      <svg className="pl-node-svg" viewBox="0 0 16 16" width="16" height="16">
        {isInProgress ? (
          <circle
            cx="8"
            cy="8"
            r="5"
            fill="var(--ctp-crust)"
            stroke={color}
            strokeWidth="1.75"
            strokeDasharray="2.5 2"
          />
        ) : (
          <circle cx="8" cy="8" r="4.5" fill={color} />
        )}
      </svg>
    </span>
  );
}

function ProjectRow({ project, isExpanded, onToggle, isFeatured }) {
  const [hasEverExpanded, setHasEverExpanded] = useState(isExpanded);

  useEffect(() => {
    if (isExpanded && !hasEverExpanded) {
      setHasEverExpanded(true);
    }
  }, [isExpanded, hasEverExpanded]);

  const shortId = deriveShortId(project.slug);
  const domainInfo = DOMAIN_META[project.domain] || {
    label: String(project.domain || 'OTHER').toUpperCase(),
    color: 'var(--ctp-blue)',
  };
  const statusInfo = STATUS_META[project.status] || {
    label: String(project.status || 'SHIPPED').toUpperCase(),
    className: 'is-shipped',
  };
  const isInProgress = project.status === 'in-progress';
  const panelId = `project-panel-${project.slug}`;
  const caseStudyUrl = project.links?.caseStudy;
  const liveUrl = project.links?.live;
  const codeUrl = project.links?.code || project.repo;
  const isInternalCaseStudy = caseStudyUrl && caseStudyUrl.startsWith('/');
  const hasMetric = Boolean(String(project.metric || '').trim());
  const hasImages = Array.isArray(project.images) && project.images.length > 0;

  return (
    <li
      className={`pl-row ${isFeatured ? 'is-featured' : ''} ${
        isInProgress ? 'is-in-progress' : ''
      } ${isExpanded ? 'is-expanded' : ''}`}
      style={{ '--domain-color': domainInfo.color }}
    >
      <RailNode domain={project.domain} status={project.status} />

      <div className="pl-row-body">
        <button
          type="button"
          className={`pl-row-trigger ${hasMetric ? 'has-metric' : ''}`}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => onToggle(project.slug)}
        >
          <span className="pl-col-id">{shortId}</span>
          <span className="pl-col-date">{project.date || project.year}</span>

          <span className="pl-col-main">
            <span className="pl-title">{project.title}</span>
            <span className="pl-summary">{project.summary}</span>
          </span>

          {hasMetric && (
            <span className="pl-metric-line">↳ {project.metric}</span>
          )}

          <span className="pl-col-meta">
            <span className="pl-domain-tag">{domainInfo.label}</span>
            <span className={`pl-status-chip ${statusInfo.className}`}>
              {statusInfo.label}
            </span>
          </span>

          <span className="pl-col-chevron" aria-hidden="true">
            <ChevronDown size={16} />
          </span>
        </button>

        <div
          id={panelId}
          className="pl-expand-wrap"
          aria-hidden={!isExpanded}
        >
          <div className="pl-expand-inner">
            <div className={`pl-expanded-content ${hasImages ? 'has-slider' : ''}`}>
              <div className="pl-expanded-text">
                {project.outcome && <p className="pl-outcome">{project.outcome}</p>}

                {project.stack?.length > 0 && (
                  <ul className="pl-stack-list" aria-label="Tech stack">
                    {project.stack.map((tech) => (
                      <li key={tech} className="pl-stack-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {(caseStudyUrl || liveUrl || codeUrl) && (
                  <div className="pl-links">
                    {caseStudyUrl &&
                      (isInternalCaseStudy ? (
                        <Link
                          to={caseStudyUrl}
                          className="pl-case-link"
                          tabIndex={isExpanded ? 0 : -1}
                        >
                          <span>Case study</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={caseStudyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pl-case-link"
                          tabIndex={isExpanded ? 0 : -1}
                        >
                          <span>Case study</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      ))}

                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-icon-link"
                        aria-label={`Live demo for ${project.title} (opens in a new tab)`}
                        title="Live"
                        tabIndex={isExpanded ? 0 : -1}
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    )}

                    {codeUrl && (
                      <a
                        href={codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pl-icon-link"
                        aria-label={`Source code for ${project.title} (opens in a new tab)`}
                        title="Code"
                        tabIndex={isExpanded ? 0 : -1}
                      >
                        <Github size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {hasImages && (
                <div className="pl-expanded-media">
                  {hasEverExpanded && (
                    <ProjectSlider
                      projectTitle={project.title}
                      images={project.images}
                      isExpanded={isExpanded}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProjectList({
  id = 'projects',
  indexLabel = '01',
  title = 'Projects',
  projects = [],
}) {
  const [activeFilter, setActiveFilter] = useState(getInitialFilter);
  const [showAllFinished, setShowAllFinished] = useState(false);

  // Filter out invalid in-progress entries missing a repo link
  const validProjects = useMemo(() => {
    const out = [];
    for (const p of projects) {
      if (p.status === 'in-progress' && !String(p.repo || '').trim()) {
        continue;
      }
      out.push(p);
    }
    return out;
  }, [projects]);

  useEffect(() => {
    projects.forEach((p) => {
      if (p.status === 'in-progress' && !String(p.repo || '').trim()) {
        console.warn(
          `[Projects] Skipping in-progress project "${p.title}" (${p.slug}) because "repo" is missing.`
        );
      }
    });
  }, [projects]);

  // Featured projects start expanded
  const [expandedSlugs, setExpandedSlugs] = useState(() => {
    const initial = new Set();
    projects
      .filter((p) => p.featured && p.status !== 'in-progress')
      .slice(0, MAX_FEATURED)
      .forEach((p) => initial.add(p.slug));
    return initial;
  });

  // Sync filter when browser hash changes externally
  useEffect(() => {
    const onHashChange = () => {
      setActiveFilter(getInitialFilter());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleFilterClick = (filter) => {
    const prevScrollY = window.scrollY;
    setActiveFilter(filter.id);

    const nextUrl = filter.hash
      ? `${window.location.pathname}${window.location.search}${filter.hash}`
      : `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, '', nextUrl);

    if (window.scrollY !== prevScrollY) {
      window.scrollTo({ top: prevScrollY, behavior: 'auto' });
    }
  };

  const toggleRow = (slug) => {
    setExpandedSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  // Summary line computed from all valid projects
  const summary = useMemo(() => {
    const total = validProjects.length;
    const live = validProjects.filter((p) => p.status === 'live').length;
    const shipped = validProjects.filter((p) => p.status === 'shipped').length;
    const inProgress = validProjects.filter((p) => p.status === 'in-progress').length;
    const parts = [`${total} ${total === 1 ? 'project' : 'projects'}`];
    if (live > 0) parts.push(`${live} live`);
    if (shipped > 0) parts.push(`${shipped} shipped`);
    if (inProgress > 0) parts.push(`${inProgress} in progress`);
    return parts.join(' · ');
  }, [validProjects]);

  // Apply filter chip
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return validProjects;
    if (activeFilter === 'in-progress') {
      return validProjects.filter((p) => p.status === 'in-progress');
    }
    return validProjects.filter((p) => p.domain === activeFilter);
  }, [validProjects, activeFilter]);

  // Partition: featured ("main"), remaining finished (newest first), in-progress ("working tree")
  const { featured, visibleFinished, hiddenFinishedCount, inProgress } = useMemo(() => {
    const finishedAll = filteredProjects.filter((p) => p.status !== 'in-progress');
    const featuredItems = finishedAll.filter((p) => p.featured).slice(0, MAX_FEATURED);
    const featuredSet = new Set(featuredItems.map((p) => p.slug));

    const otherFinished = finishedAll
      .filter((p) => !featuredSet.has(p.slug))
      .sort((a, b) => parseDateValue(b.date, b.year) - parseDateValue(a.date, a.year));

    const inProgItems = filteredProjects
      .filter((p) => p.status === 'in-progress')
      .sort((a, b) => parseDateValue(b.date, b.year) - parseDateValue(a.date, a.year))
      .slice(0, MAX_IN_PROGRESS);

    const visible = showAllFinished
      ? otherFinished
      : otherFinished.slice(0, INITIAL_COLLAPSED_COUNT);

    return {
      featured: featuredItems,
      visibleFinished: visible,
      hiddenFinishedCount: Math.max(0, otherFinished.length - INITIAL_COLLAPSED_COUNT),
      inProgress: inProgItems,
    };
  }, [filteredProjects, showAllFinished]);

  const hasAny = featured.length > 0 || visibleFinished.length > 0 || inProgress.length > 0;

  return (
    <section id={id} className="section pl-section" aria-labelledby="projects-heading">
      <div className="section-header">
        <div className="section-title-row">
          <h2 id="projects-heading" className="section-title">
            <span className="section-index">{indexLabel}</span>
            {title}
          </h2>
        </div>
        <p className="pl-summary-line">{summary}</p>
        <div className="sep-fade-right" />
      </div>

      {/* Filter chips (scrollable horizontally inside container on narrow screens) */}
      <div className="pl-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              className={`pl-filter-chip ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => handleFilterClick(f)}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {!hasAny ? (
        <p className="pl-empty">No projects match this filter.</p>
      ) : (
        <div className="pl-ledger">
          {featured.length > 0 && (
            <div className="pl-group">
              <div className="pl-branch-divider" aria-hidden="true">
                <span className="pl-branch-label">main</span>
                <span className="pl-branch-rule" />
              </div>
              <ul className="pl-list" aria-label="Featured projects">
                {featured.map((project) => (
                  <ProjectRow
                    key={project.slug}
                    project={project}
                    isFeatured
                    isExpanded={expandedSlugs.has(project.slug)}
                    onToggle={toggleRow}
                  />
                ))}
              </ul>
            </div>
          )}

          {visibleFinished.length > 0 && (
            <div className="pl-group">
              {featured.length > 0 && <div className="pl-group-gap" aria-hidden="true" />}
              <ul
                id="projects-index-list"
                className="pl-list"
                aria-label="More shipped projects"
              >
                {visibleFinished.map((project) => (
                  <ProjectRow
                    key={project.slug}
                    project={project}
                    isFeatured={false}
                    isExpanded={expandedSlugs.has(project.slug)}
                    onToggle={toggleRow}
                  />
                ))}
              </ul>

              {hiddenFinishedCount > 0 && (
                <div className="pl-more-row">
                  <button
                    type="button"
                    className="pl-more-btn"
                    aria-expanded={showAllFinished}
                    aria-controls="projects-index-list"
                    onClick={() => setShowAllFinished((v) => !v)}
                  >
                    {showAllFinished
                      ? 'Show less'
                      : `Show ${hiddenFinishedCount} more`}
                  </button>
                </div>
              )}
            </div>
          )}

          {inProgress.length > 0 && (
            <div className="pl-group pl-group-working">
              <div className="pl-branch-divider is-working" aria-hidden="true">
                <span className="pl-branch-label">working tree</span>
                <span className="pl-branch-rule" />
              </div>
              <ul className="pl-list" aria-label="In-progress projects">
                {inProgress.map((project) => (
                  <ProjectRow
                    key={project.slug}
                    project={project}
                    isFeatured={false}
                    isExpanded={expandedSlugs.has(project.slug)}
                    onToggle={toggleRow}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
