import { Handshake, Mail } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { SPONSORS, type SponsorItem } from '../data/sponsors';
import './SponsorsSection.css';

function SponsorLogoMark({ item }: { item: SponsorItem }) {
  if (item.logoUrl) {
    return (
      <img
        src={item.logoUrl}
        alt={`${item.name} logo`}
        className="ck-sponsor-img"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 180 54"
      className="ck-sponsor-placeholder-svg"
      role="img"
      aria-label={item.name}
    >
      <polygon
        points="16,6 38,6 47,27 38,48 16,48 7,27"
        fill="none"
        stroke={item.accentHex}
        strokeWidth="2"
      />
      <polygon
        points="21,15 33,15 38,27 33,39 21,39 16,27"
        fill={item.accentHex}
        fillOpacity="0.18"
      />
      <text
        x="58"
        y="32"
        fill="#F7F8FC"
        fontSize="13"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
      >
        {item.slotCode}
      </text>
    </svg>
  );
}

export function SponsorsSection() {
  return (
    <section
      id="sponsors-sector"
      className="ck-sponsors-section"
      aria-label="Backers and Partners"
    >
      <div className="ck-container">
        <div className="ck-sponsors-header">
          <div>
            <p className="ck-section-kicker ck-mono">
              <Handshake size={14} aria-hidden="true" />
              <span>AFTERLIFE ALLIANCE</span>
            </p>
            <h2 className="ck-section-title ck-display">
              BACKERS &amp; <span className="ck-accent-yellow">PARTNERS</span>
            </h2>
          </div>

          <a
            href={`mailto:${EVENT_CONFIG.contactEmail}?subject=CyberKavach%202026%20Sponsorship%20Inquiry`}
            className="ck-btn ck-btn-cyan"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Become a Backer</span>
          </a>
        </div>

        <div className="ck-sponsors-compact-grid">
          {SPONSORS.map((item) => {
            const cardContent = (
              <>
                <div className="ck-sponsor-logo-box">
                  <SponsorLogoMark item={item} />
                </div>
                <div className="ck-sponsor-meta">
                  <h3 className="ck-heading ck-sponsor-name">{item.name}</h3>
                  <p className="ck-sponsor-tagline">{item.tagline}</p>
                </div>
              </>
            );

            return item.websiteUrl ? (
              <a
                key={item.id}
                href={item.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ck-sponsor-card ck-chamfer-sm"
                style={{ '--sp-accent': item.accentHex } as React.CSSProperties}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={item.id}
                className="ck-sponsor-card ck-chamfer-sm"
                style={{ '--sp-accent': item.accentHex } as React.CSSProperties}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
