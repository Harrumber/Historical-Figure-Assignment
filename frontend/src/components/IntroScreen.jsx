/**
 * @module frontend/components/IntroScreen
 * @description Landing screen introducing the historical figure and allowing the user to start either a guided topic path or an open-ended chat.
 */

import { useEffect, useState } from "react";
import "./IntroScreen.css";
import PixelBeachBackground from "./PixelBeachBackground";
import BobMarleySprite from "./BobMarleySprite";

/**
 * Renders the welcome screen with the pixel beach backdrop, Bob Marley sprite,
 * topic selection form, and open-chat start option.
 *
 * @param {Object} props - Component props.
 * @param {Object} [props.figure] - Historical figure metadata (`name`, `years`, `title`, `era`, `bio`).
 * @param {Array<Object>} [props.topics] - Available guided conversation topics (`id`, `label`, `description`).
 * @param {Object} [props.profile] - Optional combined profile payload (`{ figure, topics }`).
 * @param {boolean} [props.serverOnline=true] - Live backend health status.
 * @param {function(string): void} props.onStart - Starts a conversation with the chosen topic ID or `"open_chat"`.
 * @param {function(): void} [props.onOpenAbout] - Optional handler to open the About modal.
 * @param {function(): void} [props.onOpenSettings] - Optional handler to open the Settings modal.
 * @returns {JSX.Element}
 */
export default function IntroScreen({
  figure,
  topics,
  profile,
  serverOnline = true,
  onStart,
  onOpenAbout,
  onOpenSettings
}) {
  const figureData = figure || profile?.figure || {
    name: "Bob Marley",
    years: "1945 – 1981",
    title: "Reggae Pioneer & Cultural Icon",
    era: "1960s–1980s · Kingston, Jamaica",
    bio: "Robert Nesta Marley brought Jamaican reggae music and messages of unity, peace, and spiritual liberation to audiences around the globe."
  };

  const topicList = topics || profile?.topics || [];
  const [selectedTopic, setSelectedTopic] = useState(
    topicList[0]?.id || "music_roots"
  );

  useEffect(() => {
    if (topicList.length > 0 && !topicList.some((t) => t.id === selectedTopic)) {
      setSelectedTopic(topicList[0].id);
    }
  }, [topicList, selectedTopic]);

  const activeTopicObj = topicList.find((t) => t.id === selectedTopic);

  /**
   * Starts a guided conversation using the currently selected topic.
   * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
   * @returns {void}
   */
  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedTopic) return;
    onStart(selectedTopic);
  }

  return (
    <div className="intro-page-wrapper">
      <PixelBeachBackground />

      <div className="intro-stage">
        <BobMarleySprite isThinking={false} />

        <section className="intro-card" aria-label="Welcome">
          <div className="intro-topbar">
            <span className="intro-eyebrow">Voices of History</span>
            <div className="intro-topbar-actions">
              <span
                className={`status-pill ${serverOnline ? "online" : "offline"}`}
                aria-live="polite"
              >
                <span className="status-dot" />
                {serverOnline ? "Online" : "Offline"}
              </span>
              {onOpenAbout && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={onOpenAbout}
                >
                  About
                </button>
              )}
              {onOpenSettings && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={onOpenSettings}
                >
                  Settings
                </button>
              )}
            </div>
          </div>

          <header className="intro-header">
            <h1>{figureData.name}</h1>
            <p className="intro-subtitle">
              {figureData.years} · {figureData.title}
            </p>
            <p className="intro-bio">{figureData.bio}</p>
          </header>

          <form className="intro-form" onSubmit={handleSubmit}>
            <label htmlFor="topic-select" className="topic-label">
              Choose a Historical Topic
            </label>
<select
              id="topic-select"
              className="topic-select"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
            >
              {topicList.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title || topic.label}
                </option>
              ))}
            </select>

            {activeTopicObj?.description && (
              <p className="topic-description">{activeTopicObj.description}</p>
            )}

            <div className="intro-actions">
              <button type="submit" className="primary-btn">
                Start Topic Conversation
              </button>
              <button
                type="button"
                className="secondary-start-btn"
                onClick={() => onStart("open_chat")}
              >
                Just Say Hello (No Topic)
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}