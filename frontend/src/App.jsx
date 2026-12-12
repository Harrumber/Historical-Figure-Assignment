/**
 * @module frontend/App
 * @description Root React component managing conversation state, backend API communication, response pacing, unlocked historical facts, and modals.
 */

import { useEffect, useState } from "react";
import IntroScreen from "./components/IntroScreen";
import ChatScreen from "./components/ChatScreen";
import { HowItWorksModal, SettingsModal } from "./components/InfoModals";
import "./App.css";

const SETTINGS_STORAGE_KEY = "voicesOfHistory.settings";

const DEFAULT_SETTINGS = {
  typingPacing: true,
  animations: true,
  textSize: "normal", // "normal" | "large"
  theme: "default" // "default" | "inverted"
};

/**
 * Loads saved user settings from localStorage, falling back to defaults.
 * @returns {{typingPacing: boolean, animations: boolean, textSize: "normal"|"large", theme: "default"|"inverted"}} Initial settings.
 */
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY));
    if (saved && typeof saved === "object") {
      const merged = { ...DEFAULT_SETTINGS, ...saved };
      if (merged.textSize !== "large") merged.textSize = "normal";
      if (merged.theme !== "inverted") merged.theme = "default";
      return merged;
    }
  } catch {
    // Ignore unreadable or unavailable storage.
  }
  return { ...DEFAULT_SETTINGS };
}

/**
 * Appends a historical fact to the list only if it has not already been unlocked.
 * @param {string[]} prevFacts - Existing unlocked facts.
 * @param {string|null|undefined} newFact - Newly encountered historical fact.
 * @returns {string[]} Updated deduplicated array of facts.
 */
function appendFactUnique(prevFacts, newFact) {
  if (!newFact || prevFacts.includes(newFact)) {
    return prevFacts;
  }
  return [...prevFacts, newFact];
}

/**
 * Formats a button prompt label into natural first-person chat bubble text.
 * @param {string} label - Choice button label (e.g., "Ask how The Wailers' sound evolved...").
 * @returns {string} Cleaned conversational message for the user's speech bubble.
 */
function formatChoiceAsBubbleText(label) {
  const cleaned = label
    .replace(/^ask\s+(about\s+|how\s+|what\s+|why\s+)?/i, "")
    .replace(/^explore\s+/i, "")
    .trim();

  if (!cleaned) return label;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Main application shell coordinating the intro screen, active chat screen, and navigation modals.
 * @returns {JSX.Element} Rendered interactive historical figure application.
 */
export default function App() {
  const [profile, setProfile] = useState(null);
  const [currentNode, setCurrentNode] = useState(null);
  const [messages, setMessages] = useState([]);
  const [followUpChoices, setFollowUpChoices] = useState([]);
  const [unlockedFacts, setUnlockedFacts] = useState([]);
  const [latestFact, setLatestFact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [serverOnline, setServerOnline] = useState(true);
  const [error, setError] = useState(null);

  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    document.documentElement.dataset.textSize = settings.textSize;
    document.documentElement.dataset.theme = settings.theme;
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage may be unavailable (private mode); the setting still works for this session.
    }
  }, [settings]);

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/conversation/profile");
        if (!res.ok) {
          throw new Error(`Failed to load profile (${res.status})`);
        }
        const data = await res.json();
        setProfile(data);
        setServerOnline(true);
      } catch (err) {
        setServerOnline(false);
        setError(err.message || "Could not connect to backend server.");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch("/api/health");
        setServerOnline(res.ok);
      } catch {
        setServerOnline(false);
      }
    }

    const interval = setInterval(checkHealth, 8000);
    return () => clearInterval(interval);
  }, []);

  /**
   * Delays execution for realistic typing pacing when enabled in user settings.
   * @param {number} ms - Duration in milliseconds.
   * @returns {Promise<void>} Resolves after the delay (or immediately if pacing is disabled).
   */
  function pause(ms) {
    if (!settings.typingPacing) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Starts a conversation path from the selected topic ID.
   * @param {string} topicId - Starting dialogue node identifier.
   * @returns {Promise<void>}
   */
  async function handleStart(topicId) {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/conversation/node/${topicId}`);
      if (!res.ok) {
        throw new Error(`Failed to start topic (${res.status})`);
      }
      const startNode = await res.json();

      setCurrentNode(startNode);
      setMessages([]);
      setFollowUpChoices([]);
      setUnlockedFacts([]);
      setLatestFact(null);

      if (settings.typingPacing) {
        setIsTyping(true);
        await pause(750);
      }

      setMessages([
        {
          sender: "figure",
          text: startNode.text,
          media: startNode.media || null
        }
      ]);

      if (startNode.factUnlocked) {
        setUnlockedFacts([startNode.factUnlocked]);
        setLatestFact(startNode.factUnlocked);
      }
    } catch (err) {
      setError(err.message || "Could not load conversation node.");
    } finally {
      setIsTyping(false);
      setLoading(false);
    }
  }

  /**
   * Advances the branching conversation when the user clicks a predefined response option.
   * @param {{label: string, nextId?: string, message?: string}} choice - Selected choice object.
   * @param {number} choiceIndex - Zero-based index of the choice in the current node.
   * @returns {Promise<void>}
   */
  async function handleSelectChoice(choice, choiceIndex) {
    if (!currentNode || isTyping) return;

    // If this is a dynamic intent follow-up choice (e.g., picking first/final/popular album),
    // route it through the message intent handler.
    if (choice.message) {
      setFollowUpChoices([]);
      await handleSendMessage(choice.message);
      return;
    }

    const spokenText = formatChoiceAsBubbleText(choice.label);
    setMessages((prev) => [...prev, { sender: "user", text: spokenText }]);
    setFollowUpChoices([]);
    setIsTyping(true);
    setError(null);

    try {
      const [res] = await Promise.all([
        fetch("/api/conversation/step", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentNodeId: currentNode.id,
            choiceIndex
          })
        }),
        pause(900)
      ]);

      if (!res.ok) {
        throw new Error(`Failed to advance conversation (${res.status})`);
      }

      const { nextNode } = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "figure",
          text: nextNode.text,
          media: nextNode.media || null
        }
      ]);

      if (nextNode.factUnlocked) {
        setUnlockedFacts((prev) => appendFactUnique(prev, nextNode.factUnlocked));
        setLatestFact(nextNode.factUnlocked);
      }

      setCurrentNode(nextNode);
    } catch (err) {
      setError(err.message || "Error advancing conversation.");
    } finally {
      setIsTyping(false);
    }
  }

  /**
   * Sends a free-typed message to the deterministic intent endpoint and appends the response.
   * @param {string} text - User message typed into the composer input.
   * @returns {Promise<void>}
   */
  async function handleSendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setFollowUpChoices([]);
    setIsTyping(true);
    setError(null);

    try {
      const [res] = await Promise.all([
        fetch("/api/conversation/message", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed })
        }),
        pause(700)
      ]);

      if (!res.ok) {
        throw new Error(`Failed to send message (${res.status})`);
      }

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "figure",
          text: data.reply,
          media: data.media || null
        }
      ]);

      if (Array.isArray(data.followUpChoices) && data.followUpChoices.length > 0) {
        setFollowUpChoices(data.followUpChoices);
      }

      if (data.factUnlocked) {
        setUnlockedFacts((prev) => appendFactUnique(prev, data.factUnlocked));
        setLatestFact(data.factUnlocked);
      }
    } catch (err) {
      setError(err.message || "Could not send message.");
    } finally {
      setIsTyping(false);
    }
  }

  /**
   * Resets conversation state and returns the user to the topic selection intro screen.
   * @returns {void}
   */
  function handleRestart() {
    setCurrentNode(null);
    setMessages([]);
    setFollowUpChoices([]);
    setUnlockedFacts([]);
    setLatestFact(null);
    setIsTyping(false);
    setError(null);
  }

  return (
    <div className={`app-shell ${settings.animations ? "" : "no-animations"}`}>
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <h1>Voices of History · Interactive Experience</h1>
            <p>Explore the life, music, and message of Bob Marley</p>
          </div>
          <nav className="header-nav" aria-label="Primary navigation">
            <button
              type="button"
              className="header-nav-btn"
              onClick={() => setShowHowItWorks(true)}
            >
              How it Works
            </button>
            <button
              type="button"
              className="header-nav-btn"
              onClick={() => setShowSettings(true)}
            >
              Settings
            </button>
          </nav>
        </div>
      </header>

      <main className="app-content">
        {error && (
          <div className="error-banner" role="alert">
            <p>
              <strong>Notice:</strong> {error}
            </p>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => window.location.reload()}
            >
              Reload
            </button>
          </div>
        )}

        {loading && !profile && <p>Loading historical experience...</p>}

        {profile && !currentNode && (
          <IntroScreen
            profile={profile}
            serverOnline={serverOnline}
            onStart={handleStart}
          />
        )}

        {profile && currentNode && (
          <ChatScreen
            figureName={profile.name}
            messages={messages}
            currentNode={currentNode}
            followUpChoices={followUpChoices}
            unlockedFacts={unlockedFacts}
            latestFact={latestFact}
            isTyping={isTyping}
            serverOnline={serverOnline}
            animationsEnabled={settings.animations}
            onSelectChoice={handleSelectChoice}
            onSendMessage={handleSendMessage}
            onRestart={handleRestart}
          />
        )}
      </main>

      <HowItWorksModal
        isOpen={showHowItWorks}
        onClose={() => setShowHowItWorks(false)}
      />
      <SettingsModal
        isOpen={showSettings}
        settings={settings}
        onUpdateSettings={setSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}
