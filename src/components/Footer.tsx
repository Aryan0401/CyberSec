import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import type { EventId } from '../data/events';
import './Footer.css';

interface FooterProps {
  onSelectEvent?: (id: EventId) => void;
  onReplaySplash: () => void;
}

export function Footer({ onReplaySplash }: FooterProps) {
  return (
    <footer className="ck-footer">
      <div className="ck-container ck-footer-compact">
        <div className="ck-footer-logo">
          <ShieldCheck size={18} aria-hidden="true" />
          <span className="ck-display">{EVENT_CONFIG.eventName}</span>
          <span className="ck-mono ck-footer-org">// {EVENT_CONFIG.organizer}</span>
        </div>

        <div className="ck-footer-contact-row ck-mono">
          <span>
            <MapPin size={13} aria-hidden="true" />
            {EVENT_CONFIG.venue}
          </span>
          <a href={`mailto:${EVENT_CONFIG.contactEmail}`}>
            <Mail size={13} aria-hidden="true" />
            {EVENT_CONFIG.contactEmail}
          </a>
        </div>

        <button type="button" className="ck-footer-replay ck-mono" onClick={onReplaySplash}>
          REPLAY INTRO
        </button>
      </div>
    </footer>
  );
}
