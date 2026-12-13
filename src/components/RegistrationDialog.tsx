import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { CYBER_EVENTS, type EventId } from '../data/events';
import './RegistrationDialog.css';

interface RegistrationDialogProps {
  open: boolean;
  initialEventId: EventId | null;
  onClose: () => void;
}

export function RegistrationDialog({
  open,
  initialEventId,
  onClose,
}: RegistrationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>(
    initialEventId ?? 'all-access'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [squad, setSquad] = useState('');
  const [submittedPassId, setSubmittedPassId] = useState<string | null>(null);

  useEffect(() => {
    if (initialEventId) {
      setSelectedTrack(initialEventId);
    }
  }, [initialEventId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmittedPassId(null);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without `closedby` attribute support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `CK26-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.floor(
      100 + Math.random() * 900
    )}`;
    setSubmittedPassId(code);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="reg-dialog-title"
      closedby="any"
      onClose={handleCloseEvent}
      className="ck-reg-dialog"
    >
      <div className="ck-reg-wrap">
        <div className="ck-reg-header">
          <div>
            <span className="ck-reg-kicker ck-mono">OWASP PCCOE // ACCESS PORTAL</span>
            <h1 id="reg-dialog-title" className="ck-display ck-reg-title">
              CYBERKAVACH 2026 REGISTRATION
            </h1>
          </div>
          <button
            type="button"
            className="ck-reg-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close registration dialog"
          >
            <X size={18} />
          </button>
        </div>

        {submittedPassId ? (
          <div className="ck-reg-success">
            <CheckCircle2 size={42} className="ck-reg-ok-icon" aria-hidden="true" />
            <h2 className="ck-display">OPERATOR PRE-PASS GENERATED</h2>
            <p>
              Welcome to Sector-07, <strong>{fullName || 'Operative'}</strong>. Your local preview pass token is:
            </p>
            <div className="ck-pass-box ck-mono">
              <ShieldCheck size={18} aria-hidden="true" />
              <strong>{submittedPassId}</strong>
            </div>
            <p className="ck-reg-disclaimer ck-mono">
              Track: {selectedTrack.toUpperCase()} • Email: {email}
            </p>
            <p className="ck-reg-note-sm">
              Connect this form to your OWASP PCCOE registration endpoint or Google/Unstop webhook before launch.
            </p>
            <button
              type="button"
              className="ck-btn ck-btn-cyan"
              onClick={() => dialogRef.current?.close()}
            >
              Return to City
            </button>
          </div>
        ) : (
          <form className="ck-reg-form" onSubmit={handleSubmit}>
            <div className="ck-field">
              <label htmlFor="reg-track" className="ck-mono">
                SELECT EVENT TRACK / PASS
              </label>
              <select
                id="reg-track"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                autoFocus
              >
                <option value="all-access">All-Access CyberKavach 2026 Pass</option>
                {CYBER_EVENTS.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.order} — {ev.title} ({ev.date})
                  </option>
                ))}
              </select>
            </div>

            <div className="ck-field-row">
              <div className="ck-field">
                <label htmlFor="reg-name" className="ck-mono">
                  FULL NAME *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ada Lovelace"
                />
              </div>

              <div className="ck-field">
                <label htmlFor="reg-email" className="ck-mono">
                  EMAIL ADDRESS *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operative@domain.com"
                />
              </div>
            </div>

            <div className="ck-field-row">
              <div className="ck-field">
                <label htmlFor="reg-org" className="ck-mono">
                  COLLEGE / SCHOOL / ORG *
                </label>
                <input
                  id="reg-org"
                  type="text"
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="PCCOE Pune"
                />
              </div>

              <div className="ck-field">
                <label htmlFor="reg-squad" className="ck-mono">
                  SQUAD / TEAM NAME (OPTIONAL)
                </label>
                <input
                  id="reg-squad"
                  type="text"
                  value={squad}
                  onChange={(e) => setSquad(e.target.value)}
                  placeholder="NullPointers"
                />
              </div>
            </div>

            <div className="ck-reg-footer">
              <button
                type="button"
                className="ck-btn ck-btn-ghost"
                onClick={() => dialogRef.current?.close()}
              >
                Cancel
              </button>
              <button type="submit" className="ck-btn ck-btn-red">
                Confirm Registration
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
