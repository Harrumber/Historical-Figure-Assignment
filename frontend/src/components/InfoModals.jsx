import { useEffect } from "react";
import "./InfoModals.css";

export function HowItWorksModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-it-works-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="how-it-works-title">How This Experience Works</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close How it Works"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p>
            <strong>Voices of History</strong> lets you explore the life, music, and
            philosophy of <strong>Bob Marley (1945–1981)</strong> through curated,
            historically grounded conversations[span_6](start_span)[span_6](end_span).
          </p>

          <ul className="how-list">
            <li>
              <strong>1. Guided Story Paths:</strong> Choose a starting topic and click
              response buttons to move through key moments in Kingston, London, and
              beyond[span_7](start_span)[span_7](end_span).
            </li>
            <li>
              <strong>2. Deterministic Responses (No Generative AI):</strong> Every
              reply and historical fact comes from structured JSON data and rule-based
              matching—ensuring historical accuracy and predictable flow[span_8](start_span)[span_8](end_span).
            </li>
            <li>
              <strong>3. Interactive Chat Box:</strong> Type greetings, share how
              you&apos;re feeling, or ask for Bob&apos;s most popular songs, albums, and
              live videos[span_9](start_span)[span_9](end_span).
            </li>
            <li>
              <strong>4. Unlocked Historical Facts:</strong> As you explore each stage,
              verified historical context and milestones unlock in the sidebar.
            </li>
          </ul>
        </div>

        <div className="modal-footer">
          <button type="button" className="primary-btn" onClick={onClose}>
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}

export function SettingsModal({ isOpen, settings, onUpdateSettings, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="settings-title">Experience Settings</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close Settings"
          >
            ✕
          </button>
        </div>

        <div className="modal-body settings-list">
          <label className="setting-row">
            <div>
              <strong>Realistic Typing Pacing</strong>
              <p>
                Show a brief typing indicator before Bob Marley replies. Turn off for
                instant responses.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.typingPacing}
              onChange={(e) =>
                onUpdateSettings({ ...settings, typingPacing: e.target.checked })
              }
            />
          </label>

          <label className="setting-row">
            <div>
              <strong>Bubble &amp; Fact Animations</strong>
              <p>
                Enable slide-in message transitions and highlight animations when new
                facts unlock.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.animations}
              onChange={(e) =>
                onUpdateSettings({ ...settings, animations: e.target.checked })
              }
            />
          </label>
        </div>

        <div className="modal-footer">
          <button type="button" className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
