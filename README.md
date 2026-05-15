# SaltyChart — built with NVIDIA NIM + clawgate

A web application for browsing seasonal anime, building personal watchlists, ranking shows, and comparing rankings with other users.

> **Note on folder name:** This project is named `SaltyChart-Free-Claude-Code` which predates a cleaner naming convention. It was built using NVIDIA NIM free-tier inference (not a local model), with clawgate as the Anthropic→OpenAI translation proxy.

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Run development servers (frontend + backend)
npm run dev

# Or run separately
npm run dev:server   # Backend on port 3000
npm run dev:web      # Frontend on port 5173 (Vite dev server)
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run linting
npm run lint

# Run all verification (lint + test + e2e)
npm run verify
```

### Docker

```bash
# Build and run with Docker Compose
docker compose up --build

# Run on Unraid (or any Docker host)
docker compose up -d
```

The application will be available at `http://localhost:3000`.

## Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 20 LTS |
| Backend | Express + TypeScript |
| Frontend | React 18 + Vite |
| Database | SQLite (better-sqlite3) |
| ORM | Drizzle |
| Auth | JWT |
| CSS | Tailwind v3 |
| Testing | Vitest + Playwright |

## Project Structure

```
saltychart/
├── src/
│   ├── client/      # React frontend
│   └── server/      # Express backend
├── e2e/             # Playwright e2e tests
├── dist/            # Production build output
├── data/            # SQLite database (gitignored)
├── docker-compose.yml
├── Dockerfile
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── playwright.config.ts
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `JWT_SECRET` | JWT signing key | (required in production) |
| `DATABASE_PATH` | SQLite file path | `./data/saltychart.db` |
| `PORT` | Server port | `3000` |

## Verification

The `npm run verify` script runs:
1. ESLint for code quality
2. Vitest for unit tests
3. Playwright for e2e tests

All checks must pass for a milestone to be considered complete.

---

## AI Development Setup

This project was built using Claude Code running against **NVIDIA NIM free-tier inference** — no local GPU required, no Anthropic account needed.

**Model:** Qwen3.5-122B-A10B (MoE, 10B active params per token) on NVIDIA NIM free tier  
**Proxy:** [clawgate](https://github.com/goclawgate/clawgate) — translates Anthropic API format to OpenAI format, forwards to NVIDIA NIM  
**Proxy stack:** Claude Code → rate_proxy (:8083) → clawgate (:8082) → NVIDIA NIM (cloud)

**Why NVIDIA NIM:**
- Free tier provides access to large frontier-scale models (~72 tok/s on Qwen3.5-122B)
- No GPU needed — inference runs on NVIDIA's servers
- No Anthropic account or API credits required (clawgate handles the format translation)
- Rate limit: 40 RPM on free tier; rate_proxy enforces this automatically

**Performance on NVIDIA NIM:**
- Generation: ~72 tok/s (Qwen3.5-122B-A10B)
- TTFT: ~0.7s
- Rate limit: 40 requests/minute free tier

**Claude Code settings:**
- `ANTHROPIC_BASE_URL` pointed at rate_proxy (:8083) instead of Anthropic's servers
- rate_proxy enforces 40 RPM token bucket and retries on 429s automatically

**Comparison to local model version:** See `SaltyChart-local-turboquant` for the same project rebuilt using a local Qwen3.6-35B-A3B running on an RTX 3080 via llama.cpp — faster iteration but requires a capable GPU.
