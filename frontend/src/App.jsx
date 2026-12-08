import { useEffect, useState } from "react";
import IntroScreen from "./components/IntroScreen";
import ChatScreen from "./components/ChatScreen";
import { HowItWorksModal, SettingsModal } from "./components/InfoModals";
import "./App.css";

function appendFactUnique(prevFacts, newFact) {
  if (!newFact || prevFacts.includes(newFact)) {
    return prevFacts;
  }
  return [...prevFacts, newFact];
}

function formatChoiceAsBubbleText(label) {
  const cleaned = label
    .replace(/^ask\s+(about\s+|how\s+|what\s+|why\s+)?/i, "")
    .replace(/^explore\s+/i, "")
    .trim();

  if (!cleaned) return label;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export default function App() {
  const [profile, setProfile] = useState(null);
  const [currentNode, setCurrentNode] = useState(null);
  const [messages, setMessages] = useState([]);
  const [unlockedFacts, setUnlockedFacts] = useState([]);
  const [latestFact, setLatestFact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [serverOnline, setServerOnline] = useState(true);
  const [error, setError] = useState(null);

  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    typingPacing: true,
    animations: true
  });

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

  function pause(ms) {
    if (!settings.typingPacing) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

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

  async function handleSelectChoice(choice, choiceIndex) {
    if (!currentNode || isTyping) return;

    const spokenText = formatChoiceAsBubbleText(choice.label);
    setMessages((prev) => [...prev, { sender: "user", text: spokenText }]);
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

  async function handleSendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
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
    } catch (err) {
      setError(err.message || "Could not send message.");
    } finally {
      setIsTyping(false);
    }
  }

  function handleRestart() {
    setCurrentNode(null);
    setMessages([]);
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
          <IntroScreen profile={profile} onStart={handleStart} />
        )}

        {profile && currentNode && (
          <ChatScreen
            figureName={profile.name}
            messages={messages}
            currentNode={currentNode}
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
