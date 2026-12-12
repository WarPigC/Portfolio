import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './CaseStudySkeleton.css';

export default function CaseStudySkeleton({ route, title, subtitle }) {
  return (
    <main className="page-shell case-skeleton">
      <Link to="/home" className="back-home-link">
        <ArrowLeft size={16} />
        <span>Back to /home</span>
      </Link>

      <div className="case-skeleton-header">
        <span className="case-route-tag">{route}</span>
        <h1 className="case-title">{title}</h1>
        <p className="case-subtitle">{subtitle}</p>
        <div className="sep-fade-right" />
      </div>

      <div className="case-placeholder-note">
        <p>
          Case study skeleton ready. Detailed architecture, screenshots, and
          technical write-up will be added here.
        </p>
      </div>
    </main>
  );
}
