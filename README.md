# Voices of History: Bob Marley Interactive Experience

Bournemouth University Software Engineering Group Assignment — an interactive historical conversation experience exploring the life, music, and Rastafari message of **Bob Marley (1945–1981)**.

## Architecture Overview

[React + Vite Frontend (Port 5173)]  --->  /api proxy  --->  [Express Backend (Port 3001)]
                                                                       |
                                                                       v
                                                       [bobMarleyDialogue.json]

- **Deterministic Engine (No Generative AI):** All dialogue nodes, branching choices, historical facts, media embeds, and keyword intent replies are driven by structured JSON (`backend/data/bobMarleyDialogue.json`) and deterministic JavaScript rules.
- **Rich Media & UX:** Includes Spotify track/album/artist embeds, YouTube performance embeds, unlocked historical facts, typing indicators, server health status, `How it Works` and `Settings` modals, and a collapsible mobile context drawer.

## Code Modules

- {@link module:backend/server}: Express application entry point, middleware, static assets, and health check
- {@link module:backend/routes/conversation}: `/api/conversation` endpoints and deterministic intent matching

## Running Locally

1. **Backend:**
   'cd backend' then 'npm install' then 'npm start'

2. **Frontend (in a second terminal):**
   'cd frontend' then 'npm install' then 'npm run dev'

3. **Generate JSDoc HTML Documentation (from project root):**
   npm run docs' then 
   open `docs/index.html` in your browser to view the generated documentation.
   Or
   'npx http-server docs -p 8080'
