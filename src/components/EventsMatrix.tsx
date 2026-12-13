import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CYBER_EVENTS, type EventId } from '../data/events';
import { getCharacterByEventId } from '../data/characters';
import './Events.css';

interface EventsMatrixProps {
  activeEventId: EventId | null;
  onSelectEvent: (id: EventId) => void;
}

type DayFilter = 'ALL' | 'DAY 01' | 'DAY 02';

export function EventsMatrix({ activeEventId, onSelectEvent }: EventsMatrixProps) {
  const [dayFilter, setDayFilter] = useState<DayFilter>('ALL');

  const visibleEvents =
    dayFilter === 'ALL'
      ? CYBER_EVENTS
      : CYBER_EVENTS.filter((ev) => ev.dayTag === dayFilter || ev.dayTag === 'BOTH DAYS');

  return (
    <section id="events-matrix" className="ck-matrix-section" aria-label="All 9 CyberKavach Gigs">
      <div className="ck-container">
        <div className="ck-matrix-header">
          <div>
            <p className="ck-section-kicker ck-mono">SECTOR-07 // CONTRACTS</p>
            <h2 className="ck-section-title ck-display">
              THE <span className="ck-accent-yellow">9 GIGS</span>
            </h2>
          </div>

          <div className="ck-gig-filters" role="tablist" aria-label="Filter gigs by day">
            {(['ALL', 'DAY 01', 'DAY 02'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={dayFilter === tab}
                className={`ck-gig-filter ck-mono ${dayFilter === tab ? 'is-active' : ''}`}
                onClick={() => setDayFilter(tab)}
              >
                {tab === 'ALL' ? 'ALL 9' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="ck-matrix-grid">
          {visibleEvents.map((ev) => {
            const isSelected = ev.id === activeEventId;
            const operative = getCharacterByEventId(ev.id);

            return (
              <button
                key={ev.id}
                type="button"
                className={`ck-matrix-card ck-chamfer ${isSelected ? 'is-selected' : ''}`}
                style={{ '--card-accent': ev.accentHex } as React.CSSProperties}
                onClick={() => onSelectEvent(ev.id)}
              >
                {/* Subtle Edgerunner portrait backdrop inside each contract card */}
                <img
                  src={operative.imageUrl}
                  alt=""
                  aria-hidden="true"
                  className="ck-matrix-char-bg"
                />

                <div className="ck-matrix-card-top ck-mono">
                  <span className="ck-matrix-order">{ev.order}</span>
                  <div className="ck-matrix-badges">
                    <span className="ck-matrix-day">{ev.dayTag ?? 'DEC 26–27'}</span>
                    <span className="ck-matrix-op">
                      {operative.name.split(' ')[0].toUpperCase()}
                    </span>
                  </div>
                </div>

                <h3 className="ck-matrix-title ck-display">{ev.title}</h3>
                <p className="ck-matrix-desc">{ev.shortDesc}</p>

                <div className="ck-matrix-foot ck-mono">
                  <span className="ck-matrix-venue">{ev.venue.split('•')[0].trim()}</span>
                  <span className="ck-matrix-enter">
                    <span>ENTER</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
