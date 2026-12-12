/**
 * @module backend/routes/conversation
 * @description Express router handling historical figure profile retrieval, branching dialogue node traversal, and deterministic keyword intent matching.
 */

import { Router } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "../data/bobMarleyDialogue.json");

/**
 * Reads and parses the structured Bob Marley dialogue JSON file from disk.
 * @returns {Object} Parsed dialogue dataset containing `profile`, `nodes`, and `intents`.
 */
function loadDialogueData() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

/**
 * Normalizes user text to lowercase alphanumeric words for deterministic keyword matching.
 * @param {string} input - Raw text entered by the user.
 * @returns {string} Cleaned, trimmed lowercase string.
 */
function normalizeText(input) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Checks whether a normalized keyword or phrase appears as whole word(s) inside normalized user input.
 * @param {string} normalizedText - Normalized user message.
 * @param {string} keyword - Keyword or phrase to test.
 * @returns {boolean} True if the keyword matches on word boundaries.
 */
function matchesKeyword(normalizedText, keyword) {
  const normalizedKeyword = normalizeText(keyword);
  if (!normalizedKeyword) return false;
  const escaped = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(^|\\s)${escaped}(\\s|$)`);
  return pattern.test(normalizedText);
}

/**
 * Resolves a typed message to a deterministic intent reply, optional media attachment, and optional follow-up choices.
 * @param {string} messageText - User's typed message.
 * @param {Object} intents - Intent definitions loaded from `bobMarleyDialogue.json`.
 * @returns {{intent: string, reply: string, media: Object|null, factUnlocked: string|null, followUpChoices: Array<Object>|null}}
 */
function resolveIntent(messageText, intents) {
  if (!intents) {
    return {
      intent: "fallback",
      reply: "I'm not sure how to answer that. Try choosing one of the options above!",
      media: null,
      factUnlocked: null,
      followUpChoices: null
    };
  }

  const normalized = normalizeText(messageText);

  const priorityKeys = [
    "user_feeling_good",
    "user_feeling_bad",
    "how_are_you",
    "trench_town_info",
    "rastafari_info",
    "family_info",
    "football_info",
    "legacy_info",
    "bob_picture",
    "popular_song",
    "favourite_song",
    "first_album",
    "final_album",
    "popular_album",
    "album_overview",
    "popular_video",
    "well_known_song",
    "where_listen",
    "where_watch"
  ];

  // Include any additional keys from bobMarleyDialogue.json before greeting/goodbye
  const trailingKeys = ["greeting", "goodbye"];
  const extraKeys = Object.keys(intents).filter(
    (k) => k !== "fallback" && !priorityKeys.includes(k) && !trailingKeys.includes(k)
  );

  const orderedKeys = [...priorityKeys, ...extraKeys, ...trailingKeys];

  for (const key of orderedKeys) {
    const entry = intents[key];
    if (entry?.keywords?.some((kw) => matchesKeyword(normalized, kw))) {
      return {
        intent: key,
        reply: entry.reply,
        media: entry.media || null,
        factUnlocked: entry.factUnlocked || null,
        followUpChoices: entry.followUpChoices || null
      };
    }
  }

  return {
    intent: "fallback",
    reply: intents.fallback?.reply || "Try one of the conversation choices above.",
    media: intents.fallback?.media || null,
    factUnlocked: null,
    followUpChoices: null
  };
}

// GET /api/conversation/profile
router.get("/profile", (_req, res) => {
  try {
    const data = loadDialogueData();
    res.json(data.profile);
  } catch (err) {
    console.error("Failed to load profile:", err);
    res.status(500).json({ error: "Unable to load historical figure profile." });
  }
});

// GET /api/conversation/node/:nodeId
router.get("/node/:nodeId", (req, res) => {
  const { nodeId } = req.params;

  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(nodeId)) {
    return res.status(400).json({ error: "Invalid conversation node ID format." });
  }

  try {
    const data = loadDialogueData();
    const node = data.nodes[nodeId];

    if (!node) {
      return res.status(404).json({ error: `Conversation node '${nodeId}' not found.` });
    }

    res.json(node);
  } catch (err) {
    console.error("Failed to load node:", err);
    res.status(500).json({ error: "Unable to retrieve conversation node." });
  }
});

// POST /api/conversation/step
router.post("/step", (req, res) => {
  const { currentNodeId, choiceIndex } = req.body ?? {};

  if (
    typeof currentNodeId !== "string" ||
    !/^[a-zA-Z0-9_-]{1,64}$/.test(currentNodeId) ||
    !Number.isInteger(choiceIndex) ||
    choiceIndex < 0
  ) {
    return res.status(400).json({
      error: "Invalid request payload. Expected currentNodeId and non-negative choiceIndex."
    });
  }

  try {
    const data = loadDialogueData();
    const currentNode = data.nodes[currentNodeId];

    if (!currentNode) {
      return res.status(404).json({ error: "Current conversation node not found." });
    }

    const chosenOption = currentNode.choices?.[choiceIndex];
    if (!chosenOption) {
      return res.status(400).json({ error: "Selected choice is not valid for this node." });
    }

    const nextNode = data.nodes[chosenOption.nextId];
    if (!nextNode) {
      return res.status(404).json({ error: "Target next conversation node not found." });
    }

    res.json({
      chosenLabel: chosenOption.label,
      nextNode
    });
  } catch (err) {
    console.error("Failed to process conversation step:", err);
    res.status(500).json({ error: "Error advancing conversation." });
  }
});

// POST /api/conversation/message
router.post("/message", (req, res) => {
  const { message } = req.body ?? {};

  if (typeof message !== "string" || !message.trim() || message.length > 300) {
    return res.status(400).json({
      error: "Please provide a non-empty message up to 300 characters."
    });
  }

  try {
    const data = loadDialogueData();
    const matched = resolveIntent(message, data.intents);
    res.json(matched);
  } catch (err) {
    console.error("Failed to process typed message:", err);
    res.status(500).json({ error: "Error processing message." });
  }
});

export default router;
