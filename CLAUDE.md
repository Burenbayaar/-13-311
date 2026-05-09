# CLAUDE.md — URL Shortener Project

## Project Overview
A URL shortener REST API with a minimal frontend. Built with Node.js + Express + SQLite.

## Build Commands
```bash
cd partB
npm install          # Install dependencies
npm start            # Start server (port 3000)
npm test             # Run all unit tests
npm run dev          # Start with nodemon (hot reload)
```

## Project Conventions
- Use `camelCase` for variables and functions
- Use `UPPER_SNAKE_CASE` for constants
- All routes go in `src/routes/`
- All DB models go in `src/models/`
- All middleware goes in `src/middleware/`
- Tests go in `tests/` with `.test.js` suffix
- Use `async/await` — no raw Promise chains
- Always validate input before DB operations
- Return consistent JSON: `{ success, data, error }`

## Code Style
- 2 spaces indentation
- Single quotes for strings
- Semicolons required
- Max line length: 100 characters
- Always handle errors with try/catch in async functions

## No-Go Zones
- DO NOT store full URLs in plain text without validation
- DO NOT expose internal error stack traces to client
- DO NOT skip input sanitization
- DO NOT use `eval()` or dynamic code execution
- DO NOT commit `.env` files or secrets
- DO NOT use `SELECT *` — always specify columns
- DO NOT skip rate limiting on public endpoints

## Environment Variables
```
PORT=3000
DB_PATH=./data/urls.db
BASE_URL=http://localhost:3000
RATE_LIMIT_MAX=100
```

## Architecture
- `src/routes/` — Express route handlers
- `src/models/` — SQLite data access layer
- `src/middleware/` — Auth, rate limit, validation
- `src/public/` — Frontend HTML/CSS/JS
- `tests/` — Jest unit tests

## Testing
- Framework: Jest
- Run: `npm test`
- Coverage: `npm run coverage`
- Minimum coverage target: 70%

## Git Conventions
- Conventional Commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`
- AI-assisted commits must include: `Co-Authored-By: Claude <noreply@anthropic.com>`
- Branch: `main` for stable, feature branches for new work

## Security Checklist (run before commit)
- [ ] Input validated and sanitized
- [ ] No secrets in code
- [ ] Rate limiting active
- [ ] Error messages don't leak internals
- [ ] Short codes are random and unpredictable
