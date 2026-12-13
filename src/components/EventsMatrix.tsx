import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { CYBER_EVENTS, type EventId } from '../data/events';
import './Events.css';

interface EventsMatrixProps {
  activeEventId: EventId | null;
  onSelectEvent: (id: EventId) => void;
}

export function EventsMatrix({ activeEventId, onSelectEvent }: EventsMatrixProps) {
  return (
    <section id="events-matrix" className="ck-matrix-section" aria-label="All 9 CyberKavach Events">
      <div className="ck-container">
        <div className="ck-matrix-header">
          <p className="ck-section-kicker ck-mono">SECTOR-07 // COMPLETE DIRECTORY</p>
          <h2 className="ck-section-title ck-display">NINE CYBERKAVACH EXPERIENCES</h2>
          <p className="ck-section-lead">
            Select any building node below to inspect its dedicated experience, schedule, challenges, and registration details.
          </p>
        </div>

        <div className="ck-matrix-grid">
          {CYBER_EVENTS.map((ev) => {
            const isSelected = ev.id === activeEventId;
            return (
              <button
                key={ev.id}
                type="button"
                className={`ck-matrix-card ck-chamfer ${isSelected ? 'is-selected' : ''}`}
                style={{ '--card-accent': ev.accentHex } as React.CSSProperties}
                onClick={() => onSelectEvent(ev.id)}
              >
                <div className="ck-matrix-card-top ck-mono">
                  <span className="ck-matrix-order">NODE {ev.order}</span>
                  <span className="ck-matrix-building">{ev.buildingName}</span>
                </div>

                <h3 className="ck-matrix-title ck-display">{ev.title}</h3>
                <p className="ck-matrix-desc">{ev.shortDesc}</p>

                <div className="ck-matrix-meta ck-mono">
                  <span>
                    <Calendar size={13} aria-hidden="true" />
                    {ev.date}
                  </span>
                  <span>
                    <MapPin size={13} aria-hidden="true" />
                    {ev.venue.split('•')[0].trim()}
                  </span>
                </div>

                <span className="ck-matrix-enter ck-mono">
                  <span>ACCESS SECTOR</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
