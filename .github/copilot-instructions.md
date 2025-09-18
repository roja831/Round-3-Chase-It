# Copilot Instructions for AI Coding Agents

## Project Overview
This is a Node.js/Express web application for a team-based quiz or puzzle game. The codebase includes server logic, database setup, static assets, and client-side scripts for game interaction.

## Architecture & Major Components
- **server.js**: Main Express server, handles API routes, serves static files, manages game state and team logic.
- **setup-db.js**: Initializes the SQLite database (`database.sqlite`) with required tables and seed data.
- **data/**: Contains static JSON files (`questions.json`, `teams.json`) used for game content and team info.
- **public/**: Frontend assets (HTML, CSS, JS, images). Key JS files:
  - `js/game.js`: Main game logic for client-side interactions.
  - `js/admin.js`: Admin panel logic.
  - `js/client.js`, `js/waiting.js`: Other client-side scripts.
- **uploads/**: Stores image assets for puzzles/questions.

## Data Flow
- Game state and team progress are managed server-side in-memory and persisted in SQLite.
- Client-side JS communicates with the server via RESTful endpoints (see `server.js` for route details).
- Static data (questions, teams) is loaded from JSON files at startup.

## Developer Workflows
- **Start Server**: `node server.js` (no build step required)
- **Initialize Database**: `node setup-db.js` (run once to create/populate `database.sqlite`)
- **Debugging**: Use `console.log` in both server and client JS. No integrated test suite present.
- **Static Assets**: Place new images in `public/images/` or `uploads/` as needed.

## Project-Specific Conventions
- All game logic is centralized in `server.js` and `public/js/game.js`.
- Data files (`data/`) are not dynamically updated during runtime; changes require a server restart.
- Team and question IDs are referenced by index in JSON arrays.
- No frontend framework; vanilla JS and HTML only.
- CSS is split for high-contrast and standard styles.

## Integration Points & Dependencies
- **Express**: Main web server (see `package.json` for dependencies)
- **SQLite**: Local database for persistent game state
- **Static JSON**: Used for initial data, not for runtime updates

## Examples & Patterns
- To add a new question: Update `data/questions.json`, re-run `setup-db.js`, restart server.
- To add a new team: Update `data/teams.json`, re-run `setup-db.js`, restart server.
- To add a new image: Place in `public/images/` or `uploads/`, reference in question data.

## Key Files & Directories
- `server.js`, `setup-db.js`, `database.sqlite`
- `data/questions.json`, `data/teams.json`
- `public/js/game.js`, `public/js/admin.js`
- `public/index.html`, `public/game.html`, etc.

---

**For AI agents:**
- Always check `server.js` for API endpoints and game logic.
- Use static data from `data/` for questions/teams; do not expect runtime updates.
- Follow existing patterns in `public/js/game.js` for client-side logic.
- No test framework; manual testing via browser and console logs.

---

_Ask for feedback if any section is unclear or missing important project-specific details._
