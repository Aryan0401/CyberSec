import { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: 'upcoming' | 'live' | 'ended';
}

function computeTimeLeft(targetIso: string, endIso: string): TimeLeft {
  const now = Date.now();
  const target = new Date(targetIso).getTime();
  const end = new Date(endIso).getTime();

  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'upcoming' };
  }

  if (now >= target && !Number.isNaN(end) && now <= end) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'live' };
  }

  if (now > (!Number.isNaN(end) ? end : target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'ended' };
  }

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, status: 'upcoming' };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(EVENT_CONFIG.eventDate, EVENT_CONFIG.eventEndDate)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(EVENT_CONFIG.eventDate, EVENT_CONFIG.eventEndDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.status === 'live') {
    return (
      <div className="ck-countdown ck-countdown-live" role="status" aria-live="polite">
        <span className="ck-live-dot" aria-hidden="true" />
        <span className="ck-display">SECTOR-07 GRID IS LIVE NOW</span>
      </div>
    );
  }

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINS', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="ck-countdown-wrap" aria-label="Event countdown">
      <div className="ck-countdown-header ck-mono">
        <span>T-MINUS // {EVENT_CONFIG.eventDatesLabel}</span>
      </div>
      <div className="ck-countdown-grid">
        {units.map((unit) => (
          <div key={unit.label} className="ck-countdown-cell ck-chamfer-sm">
            <span className="ck-countdown-val ck-display">{unit.value}</span>
            <span className="ck-countdown-lbl ck-mono">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
