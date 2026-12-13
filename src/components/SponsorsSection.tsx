import { Handshake, Mail } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { SPONSORS, SPONSOR_TIERS, type SponsorItem } from '../data/sponsors';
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
      viewBox="0 0 180 64"
      className="ck-sponsor-placeholder-svg"
      role="img"
      aria-label={`${item.name} configurable emblem`}
    >
      <polygon
        points="16,8 42,8 52,32 42,56 16,56 6,32"
        fill="none"
        stroke={item.accentHex}
        strokeWidth="2"
      />
      <polygon
        points="22,18 36,18 42,32 36,46 22,46 16,32"
        fill={item.accentHex}
        fillOpacity="0.16"
      />
      <text
        x="64"
        y="30"
        fill="#F7F8FC"
        fontSize="12.5"
        fontWeight="800"
        fontFamily="Barlow Condensed, sans-serif"
      >
        {item.slotCode}
      </text>
      <text
        x="64"
        y="46"
        fill={item.accentHex}
        fontSize="8.5"
        fontFamily="IBM Plex Mono, monospace"
      >
        SYNDICATE_NODE
      </text>
    </svg>
  );
}

export function SponsorsSection() {
  return (
    <section
      id="sponsors-sector"
      className="ck-sponsors-section"
      aria-label="Sponsors and Partners"
    >
      <div className="ck-container">
        <div className="ck-sponsors-header">
          <div>
            <p className="ck-section-kicker ck-mono">
              <Handshake size={14} aria-hidden="true" />
              <span>AFTERLIFE ALLIANCE // SYNDICATE BACKERS</span>
            </p>
            <h2 className="ck-section-title ck-display">
              SPONSORS &amp; <span className="ck-accent-yellow">PARTNERS</span>
            </h2>
            <p className="ck-section-lead">
              The fixers, tech allies, and communities powering CyberKavach 2026 across Sector-07.
            </p>
          </div>

          <a
            href={`mailto:${EVENT_CONFIG.contactEmail}?subject=CyberKavach%202026%20Sponsorship%20Inquiry`}
            className="ck-btn ck-btn-cyan"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Become a Sponsor</span>
          </a>
        </div>

        <div className="ck-tiers-stack">
          {SPONSOR_TIERS.map((tierCfg) => {
            const items = SPONSORS.filter((s) => s.tier === tierCfg.tier);
            if (items.length === 0) return null;

            return (
              <div
                key={tierCfg.tier}
                className={`ck-tier-block ck-tier-${tierCfg.tier}`}
                style={{ '--tier-accent': tierCfg.accentHex } as React.CSSProperties}
              >
                <div className="ck-tier-head">
                  <h3 className="ck-tier-title ck-display">{tierCfg.label}</h3>
                  <span className="ck-tier-sub ck-mono">{tierCfg.subtitle}</span>
                </div>

                <div className={`ck-tier-grid ck-tier-grid-${tierCfg.tier}`}>
                  {items.map((item) => {
                    const cardContent = (
                      <>
                        <div className="ck-sponsor-logo-box">
                          <SponsorLogoMark item={item} />
                        </div>
                        <div className="ck-sponsor-meta">
                          <h4 className="ck-heading ck-sponsor-name">{item.name}</h4>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
