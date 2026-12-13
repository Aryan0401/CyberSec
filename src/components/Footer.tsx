import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { CYBER_EVENTS, type EventId } from '../data/events';
import './Footer.css';

interface FooterProps {
  onSelectEvent: (id: EventId) => void;
  onReplaySplash: () => void;
}

export function Footer({ onSelectEvent, onReplaySplash }: FooterProps) {
  return (
    <footer className="ck-footer">
      <div className="ck-container ck-footer-grid">
        <div className="ck-footer-brand">
          <div className="ck-footer-logo">
            <ShieldCheck size={20} aria-hidden="true" />
            <span className="ck-display">{EVENT_CONFIG.eventName}</span>
          </div>
          <p className="ck-footer-desc">
            Flagship cybersecurity festival and technical battleground organized by{' '}
            <strong>{EVENT_CONFIG.organizer}</strong> at {EVENT_CONFIG.institution}.
          </p>
          <div className="ck-footer-contact ck-mono">
            <span>
              <MapPin size={14} aria-hidden="true" />
              {EVENT_CONFIG.venue}
            </span>
            <a href={`mailto:${EVENT_CONFIG.contactEmail}`}>
              <Mail size={14} aria-hidden="true" />
              {EVENT_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="ck-footer-links">
          <h3 className="ck-mono ck-footer-head">SECTOR-07 LOCATIONS</h3>
          <div className="ck-footer-events">
            {CYBER_EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                className="ck-footer-link ck-mono"
                onClick={() => onSelectEvent(ev.id)}
              >
                {ev.order} // {ev.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ck-container ck-footer-bottom ck-mono">
        <span>© 2026 {EVENT_CONFIG.organizerFull}. ALL RIGHTS RESERVED.</span>
        <button type="button" className="ck-footer-replay ck-mono" onClick={onReplaySplash}>
          REPLAY INTRO SEQUENCE
        </button>
      </div>
    </footer>
  );
}
