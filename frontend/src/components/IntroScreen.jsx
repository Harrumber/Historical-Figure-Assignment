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
 * @param {Array<Object>} [props.topics] - Available guided conversation topics (`id`, `title`, `description`).
 * @param {Object} [props.profile] - Combined profile payload from `bobmarleydialogue.json`.
 * @param {boolean} [props.serverOnline=true] - Live backend health status.
 * @param {function(string): void} props.onStart - Starts a conversation with the chosen topic ID or `"open_chat"`.
 * @returns {JSX.Element}
 */
export default function IntroScreen({
  figure,
  topics,
  profile,
  serverOnline = true,
  onStart
}) {
  const figureData = figure || {
    name: profile?.name || "Bob Marley",
    years: profile?.years || "1945–1981",
    title:
      profile?.tagline ||
      profile?.figure?.title ||
      "Reggae Pioneer · Cultural Icon · Voice for Peace & Unity",
    bio:
      profile?.intro ||
      profile?.figure?.bio ||
      "Step into Kingston, Jamaica in the late 1970s. Speak with Bob Marley about his music, his Rastafari beliefs, political turmoil in Jamaica, and his mission to unite people through reggae."
  };

  const topicList = topics || profile?.topics || [];
  const [selectedTopic, setSelectedTopic] = useState(
    topicList[0]?.id || "trench_town"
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
            <span
              className={`status-pill ${serverOnline ? "online" : "offline"}`}
              aria-live="polite"
            >
              <span className="status-dot" />
              {serverOnline ? "Online" : "Offline"}
            </span>
          </div>

          <header className="intro-header">
            <div>
              <h1>{figureData.name}</h1>
              <p className="tagline">
                {figureData.years} · {figureData.title}
              </p>
            </div>
          </header>

          <p className="intro-bio">{figureData.bio}</p>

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