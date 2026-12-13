import { useState } from 'react';
import { Menu, Pause, Play, RotateCcw, ShieldCheck, X } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onReplaySplash: () => void;
  onOpenRegister: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  activeEventTitle?: string | null;
}

export function Navbar({
  onNavigateSection,
  onReplaySplash,
  onOpenRegister,
  motionPaused,
  onToggleMotion,
  activeEventTitle,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero-sector', label: 'Night City' },
    { id: 'crew-story', label: 'The Crew' },
    { id: 'cyber-city', label: '3D Grid' },
    { id: 'events-matrix', label: '9 Gigs' },
    { id: 'sponsors-sector', label: 'Backers' },
  ];

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="ck-navbar">
      <div className="ck-container ck-navbar-inner">
        <a
          href="#hero-sector"
          className="ck-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNav('hero-sector');
          }}
        >
          <span className="ck-brand-badge">
            <ShieldCheck size={18} aria-hidden="true" />
          </span>
          <span className="ck-brand-text">
            <strong className="ck-display">CYBERKAVACH</strong>
            <small className="ck-mono">OWASP PCCOE // 2026</small>
          </span>
        </a>

        {activeEventTitle && (
          <div className="ck-nav-breadcrumb ck-mono" aria-label="Current location">
            <span>SECTOR:</span>
            <strong>{activeEventTitle}</strong>
          </div>
        )}

        <nav className="ck-nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ck-nav-link ck-mono"
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="ck-nav-actions">
          <button
            type="button"
            className="ck-icon-btn ck-mono"
            onClick={onToggleMotion}
            title={motionPaused ? 'Resume ambient visual motion' : 'Pause ambient visual motion'}
          >
            {motionPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{motionPaused ? 'Play FX' : 'Pause FX'}</span>
          </button>

          <button
            type="button"
            className="ck-icon-btn ck-mono"
            onClick={onReplaySplash}
            title="Replay cinematic splash screen"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span className="ck-hide-sm">Intro</span>
          </button>

          <button
            type="button"
            className="ck-btn ck-btn-red ck-nav-reg"
            onClick={onOpenRegister}
          >
            Register
          </button>

          <button
            type="button"
            className="ck-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="ck-mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ck-mobile-link ck-display"
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="ck-mobile-link ck-mono"
            onClick={() => {
              setMobileOpen(false);
              onReplaySplash();
            }}
          >
            Replay Cinematic Intro
          </button>
        </div>
      )}
    </header>
  );
}
