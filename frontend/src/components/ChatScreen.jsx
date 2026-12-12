/**
 * @module frontend/components/ChatScreen
 * @description Active conversation interface displaying speech bubbles, rich media embeds, guided choice buttons, typed message input, and historical context.
 */

import { useEffect, useRef, useState } from "react";
import "./ChatScreen.css";
import PixelBeachBackground from "./PixelBeachBackground";
import BobMarleySprite from "./BobMarleySprite";

/**
 * Renders an embedded Spotify player, YouTube video, external link, or image inside a chat bubble.
 * @param {Object} props - Component props.
 * @param {Object|null} props.media - Media descriptor object (`type`, `url`, `embedUrl`, `title`, `linkLabel`, `height`).
 * @returns {JSX.Element|null}
 */
function MediaAttachment({ media }) {
  const mediaUrl = media?.url || media?.embedUrl;
  if (!media || !mediaUrl) return null;

  if (media.type === "spotify") {
    return (
      <div className="media-card">
        <iframe
          src={mediaUrl}
          title={media.title || "Spotify player"}
          width="100%"
          height={media.height || 352}
          style={{ borderRadius: "12px" }}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    );
  }

  if (media.type === "youtube" || media.type === "video") {
    return (
      <div className="media-card">
        <iframe
          src={mediaUrl}
          title={media.title || "YouTube video player"}
          width="100%"
          height={media.height || 240}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  if (media.type === "link") {
    return (
      <div className="media-card media-link-card">
        <a
          href={mediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="media-external-link"
        >
          {media.linkLabel || media.title || "Open Link"} ↗
        </a>
      </div>
    );
  }

  if (media.type === "image") {
    return (
      <div className="media-card">
        <img
          src={mediaUrl}
          alt={media.title || "Historical image"}
          className="media-image"
        />
      </div>
    );
  }

  return null;
}

/**
 * Renders the two-column desktop and collapsible mobile chat experience.
 * @param {Object} props - Component props.
 * @param {string} props.figureName - Display name of the historical figure.
 * @param {Array<Object>} props.messages - Ordered list of user and figure chat messages.
 * @param {Object} props.currentNode - Active dialogue node metadata and choices.
 * @param {Array<Object>} [props.followUpChoices=[]] - Optional intent-triggered follow-up choice buttons.
 * @param {string[]} props.unlockedFacts - Historical facts unlocked during the session.
 * @param {string|null} props.latestFact - Most recently unlocked fact for highlight animation.
 * @param {boolean} props.isTyping - Whether the typing indicator is currently active.
 * @param {boolean} props.serverOnline - Live backend health status.
 * @param {boolean} [props.animationsEnabled=true] - Whether smooth scrolling and animations are enabled.
 * @param {function(Object, number): void} props.onSelectChoice - Handler for guided choice selection.
 * @param {function(string): void} props.onSendMessage - Handler for submitting typed messages.
 * @param {function(): void} props.onRestart - Handler to reset the conversation.
 * @returns {JSX.Element}
 */
export default function ChatScreen({
  figureName,
  messages,
  currentNode,
  followUpChoices = [],
  unlockedFacts,
  latestFact,
  isTyping,
  serverOnline,
  animationsEnabled = true,
  onSelectChoice,
  onSendMessage,
  onRestart
}) {
  const [draft, setDraft] = useState("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const feedEndRef = useRef(null);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({
      behavior: animationsEnabled ? "smooth" : "auto"
    });
  }, [messages, isTyping, animationsEnabled]);

  /**
   * Submits the typed message input and clears the draft field.
   * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
   * @returns {void}
   */
  function handleFormSubmit(e) {
    e.preventDefault();
    if (!draft.trim() || isTyping) return;
    onSendMessage(draft);
    setDraft("");
  }

  const activeChoices =
    followUpChoices.length > 0 ? followUpChoices : currentNode.choices || [];

  return (
    <div className="chat-page-wrapper">
      <PixelBeachBackground />

      <div className="chat-stage">
        <BobMarleySprite isThinking={isTyping} />

        <div className="chat-layout">
          <section className="chat-main" aria-label="Conversation">
            <div className="chat-topbar">
              <div>
                <div className="figure-heading-row">
                  <h2>Conversing with {figureName}</h2>
                  <span
                    className={`status-pill ${serverOnline ? "online" : "offline"}`}
                    aria-live="polite"
                  >
                    <span className="status-dot" />
                    {serverOnline ? "Online" : "Offline"}
                  </span>
                </div>
                <span className="node-meta">
                  {currentNode.era} · {currentNode.location}
                </span>
              </div>
              <button type="button" className="secondary-btn" onClick={onRestart}>
                Restart
              </button>
            </div>

            <div className="mobile-drawer-bar">
              <button
                type="button"
                className="mobile-drawer-toggle"
                aria-expanded={mobileDrawerOpen}
                aria-controls="historical-context-panel"
                onClick={() => setMobileDrawerOpen((prev) => !prev)}
              >
                <span>
                  View Historical Context &amp; Facts ({unlockedFacts.length})
                </span>
                <span aria-hidden="true">{mobileDrawerOpen ? "▲" : "▼"}</span>
              </button>
            </div>

            <div className="message-feed">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message-bubble bubble-enter ${
                    msg.sender === "user" ? "user-msg" : "figure-msg"
                  }`}
                >
                  <span className="sender-label">
                    {msg.sender === "user" ? "You" : figureName}
                  </span>
                  <p>{msg.text}</p>
                  {msg.sender === "figure" && <MediaAttachment media={msg.media} />}
                </div>
              ))}

              {isTyping && (
                <div
                  className="message-bubble figure-msg typing-bubble bubble-enter"
                  aria-label={`${figureName} is typing`}
                >
                  <span className="sender-label">{figureName} is typing</span>
                  <div className="typing-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              <div ref={feedEndRef} />
            </div>

            <div className="choices-panel">
              {activeChoices.length > 0 ? (
                <>
                  <h3>
                    {isTyping ? `${figureName} is responding...` : "Choose your response:"}
                  </h3>
                  <div className="choice-buttons">
                    {activeChoices.map((choice, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="choice-btn"
                        disabled={isTyping}
                        onClick={() => onSelectChoice(choice, idx)}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </>
              ) : !currentNode.isEnding ? (
                <p className="node-meta">
                  Open conversation mode — use the message box below to chat with {figureName}, or click <strong>Restart</strong> to pick a guided story path.
                </p>
              ) : (
                !isTyping && (
                  <div className="ending-box bubble-enter">
                    <h3>Conversation Path Complete</h3>
                    <p>
                      You uncovered {unlockedFacts.length} historical insight
                      {unlockedFacts.length === 1 ? "" : "s"} in this session.
                    </p>
                    <button type="button" className="primary-btn" onClick={onRestart}>
                      Explore Another Topic
                    </button>
                  </div>
                )
              )}

              <form className="composer-form" onSubmit={handleFormSubmit}>
                <div className="composer-row">
                  <input
                    type="text"
                    className="composer-input"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Say hi to ${figureName}, ask for a song, album, or picture...`}
                    aria-label="Type a message"
                    maxLength={300}
                    disabled={isTyping}
                  />
                  <button
                    type="submit"
                    className="send-btn"
                    disabled={isTyping || !draft.trim()}
                  >
                    Send
                  </button>
                </div>
                <span className="composer-hint">
                  Try asking about &ldquo;Trench Town&rdquo;, &ldquo;Rastafari&rdquo;, &ldquo;albums&rdquo;, &ldquo;a photo of Bob Marley&rdquo;, or &ldquo;most popular song&rdquo;.
                </span>
              </form>
            </div>
          </section>

          <aside
            id="historical-context-panel"
            className={`context-sidebar ${mobileDrawerOpen ? "drawer-open" : ""}`}
            aria-label="Historical Context"
          >
            <h3>Historical Context</h3>
            <div className="context-card">
              <p>
                <strong>Era:</strong> {currentNode.era}
              </p>
              <p>
                <strong>Setting:</strong> {currentNode.location}
              </p>
            </div>

            <h3>Unlocked Facts ({unlockedFacts.length})</h3>
            {unlockedFacts.length > 0 ? (
              <ul className="facts-list">
                {unlockedFacts.map((fact, idx) => (
                  <li
                    key={idx}
                    className={fact === latestFact ? "fact-card fact-new" : "fact-card"}
                  >
                    {fact}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="node-meta">
                No historical facts unlocked yet. Start a guided topic path via Restart to uncover milestones.
              </p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
