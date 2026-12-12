import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Hero', href: '/home#hero' },
  { label: 'Projects', href: '/home#projects' },
  { label: 'Skills', href: '/home#skills' },
  { label: 'Certifications', href: '/home#certifications' },
  { label: 'Contact', href: '/home#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/home' || pathname === '/';

  const handleNavClick = (e, href) => {
    setOpen(false);
    if (isHome && href.startsWith('/home#')) {
      e.preventDefault();
      const id = href.split('#')[1];
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/home" className="brand-mark">
          aniruddh<span>.</span>
        </Link>

        <nav className={`header-nav ${open ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </Link>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            <FileText size={15} />
            <span>Resume</span>
          </a>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
