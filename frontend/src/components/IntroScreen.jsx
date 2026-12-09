/**
 * @module frontend/components/IntroScreen
 * @description Introduction screen displaying Bob Marley's biography and starting conversation topics.
 */

import { useState } from "react";
import "./IntroScreen.css";

/**
 * Renders the historical figure profile card and topic selection form.
 * @param {Object} props - Component props.
 * @param {Object} props.profile - Historical figure metadata and starting topics.
 * @param {function(string): void} props.onStart - Callback invoked with the selected topic ID.
 * @returns {JSX.Element}
 */
export default function IntroScreen({ profile, onStart }) {
  const [selectedTopic, setSelectedTopic] = useState(profile.topics[0]?.id || "");

  /**
   * Handles topic form submission and launches the selected conversation node.
   * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
   * @returns {void}
   */
  function handleSubmit(e) {
    e.preventDefault();
    if (!selectedTopic) return;
    onStart(selectedTopic);
  }

  return (
    <section className="intro-card">
      <div className="intro-header">
        <div className="portrait-placeholder" aria-hidden="true">
          BM
        </div>
        <div>
          <span className="era-badge">{profile.years}</span>
          <h2>{profile.name}</h2>
          <p className="tagline">{profile.tagline}</p>
        </div>
      </div>

      <p className="intro-bio">{profile.intro}</p>

      <form onSubmit={handleSubmit} className="topic-form">
        <h3>Choose a Starting Topic</h3>
        <div className="topic-list">
          {profile.topics.map((topic) => (
            <label
              key={topic.id}
              className={`topic-option ${
                selectedTopic === topic.id ? "selected" : ""
              }`}
            >
              <input
                type="radio"
                name="topic"
                value={topic.id}
                checked={selectedTopic === topic.id}
                onChange={() => setSelectedTopic(topic.id)}
              />
              <div>
                <strong>{topic.title}</strong>
                <p>{topic.description}</p>
              </div>
            </label>
          ))}
        </div>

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

        <button type="submit" className="primary-btn">
          Start Conversation
        </button>
      </form>
    </section>
  );
}
