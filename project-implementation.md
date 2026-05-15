# SaltyChart — Project Implementation Plan

## Project Status

**Current Milestone:** Milestone 3 (Complete - with fixes)

All verification passes:
- `npm run lint` — Pass
- `npm run test` — 14/14 tests pass
- `npm run test:e2e` — 2/2 e2e tests pass

**Recent Fixes Applied:**
- Fixed `vite.config.ts` - Added missing `@vitejs/plugin-react` plugin for Tailwind CSS processing
- Changed default year from hardcoded 2024 to current year (`new Date().getFullYear()`)
- Added cache management endpoints (`DELETE /api/season/cache` and `DELETE /api/season/cache/:season/:year`)
- Cleared stale cache entries for spring/winter 2024 and 2025 that contained test data

---

## Milestones

### Milestone 0: Verification Harness [COMPLETE]

**Goal:** Establish stable, testable foundation with pinned versions.

| Component | Status | Notes |
|-----------|--------|-------|
| Node.js 20 LTS | Done | Pinned in package.json engines |
| TypeScript 5.5 | Done | Strict mode enabled |
| React 18 + Vite 5 | Done | Dev server running on :5173 |
| Express server | Done | Basic health endpoint on :3000 |
| ESLint config | Done | TypeScript + React rules |
| Vitest setup | Done | 2 passing tests |
| Playwright setup | Done | 2 passing e2e tests |
| Docker Compose | Done | Unraid-ready configuration |
| .gitignore | Done | Windows + Node coverage |
| README.md | Done | Run instructions included |

**What's tested:**
- Basic app loads in browser
- Unit test infrastructure works
- E2E test infrastructure works

**What's NOT yet tested:**
- Backend API endpoints (no endpoints yet)
- Database connectivity
- Authentication
- Any user-facing features

---

### Milestone 1: Core Backend + Database [COMPLETE]

**Goal:** Working backend with SQLite + Drizzle, user auth with JWT.

| Task | Status | Tests Needed |
|------|--------|--------------|
| SQLite database setup (better-sqlite3) | Done | DB connection test |
| Drizzle ORM schema + migrations | Done | Schema validation |
| User model (id, username, password hash, role) | Done | User CRUD test |
| Settings model (1:1 with User) | Done | Settings CRUD test |
| JWT authentication | Done | Token validation test |
| Signup endpoint | Done | Integration test |
| Login endpoint | Done | Integration test |
| Rate limiting (express-rate-limit) | Done | Rate limit test |

**Verification criteria:**
- `npm run verify` passes
- Can signup/login via API
- JWT token works for authenticated requests
- Database persists across restarts

**What's tested:**
- Database schema creates users and settings
- User CRUD operations work
- Password hashing and verification
- JWT token generation and validation
- Signup and login endpoints
- Settings auto-created on user signup

---

### Milestone 2: AniList Integration [COMPLETE]

**Goal:** Proxy and cache AniList GraphQL API responses.

| Task | Status | Tests Needed |
|------|--------|--------------|
| SeasonCache model | Done | Cache CRUD test |
| AniList GraphQL client | Done | API call test |
| Seasonal anime fetcher | Done | Data validation test |
| In-memory + DB cache layer | Done | Cache hit/miss test |
| 429 backoff handling | Done | Retry behavior test |
| `/api/season/:season/:year` endpoint | Done | Endpoint test |
| Cache invalidation endpoints | Done | Manual test |

**Verification criteria:**
- [x] Fetch current season anime
- [x] Cache persists across restarts
- [x] 429 responses trigger backoff (mocked test)
- [x] Cache can be manually invalidated via API

**What's tested:**
- Seasonal anime fetching from AniList API
- In-memory caching for fast repeated requests
- Database persistence for cache across restarts
- Rate limit handling with exponential backoff
- Season endpoint with validation
- Cache invalidation endpoints

---

### Milestone 3: Frontend Foundation [COMPLETE]

**Goal:** React app with auth context, Home page seasonal grid.

| Task | Status | Tests Needed |
|------|--------|--------------|
| React Router setup | Done | Route test |
| Auth context + token storage | Done | Auth flow test |
| Options modal (theme, language, autoplay) | Done | Component test |
| Home page seasonal grid | Done | Component test |
| Anime card component | Done | Component test |
| Season toolbar (season/year/search) | Done | Component test |
| Filter toggles (18+, sequels, in-list) | Done | Component test |

**Verification criteria:**
- [x] Can browse seasonal anime
- [x] Auth state persists across reloads
- [x] Options modal saves preferences
- [x] All component tests pass
- [x] Tailwind CSS styling works correctly
- [x] Default year set to current year

**What's tested:**
- Frontend displays seasonal anime grid with proper styling
- Season/year changes fetch and display new data
- Responsive grid layout (1-4 columns based on screen size)

---

### Milestone 4: Watchlist & Rankings

**Goal:** Full CRUD for watchlist entries with pre/post rankings.

| Task | Status | Tests Needed |
|------|--------|--------------|
| WatchListEntry model | Pending | Schema test |
| Add/remove from watchlist | Pending | API test |
| Set nickname | Pending | API test |
| Toggle watched + timestamp | Pending | API test |
| Post-watch ranking | Pending | API test |
| Hidden flag | Pending | API test |
| Replace whole list endpoint | Pending | API test |

**Verification criteria:**
- Can add/remove shows from watchlist
- Can set nickname, rank, watched status
- Changes persist across restarts

---

### Milestone 5: Compare & Randomize

**Goal:** Side-by-side comparison and wheel randomizer.

| Task | Status | Tests Needed |
|------|--------|--------------|
| Compare page UI | Pending | Component test |
| User combobox for comparison | Pending | Component test |
| Diff badge calculation | Pending | Unit test |
| Wheel randomizer component | Pending | Component test |
| Confetti + sound effects | Pending | Manual test |
| "Hide from wheel" toggle | Pending | API test |
| Nickname popup with other users' data | Pending | Component test |

**Verification criteria:**
- Can compare two users' rankings
- Wheel spins with sound and confetti
- Hidden entries skipped by wheel

---

## Running the Project

```bash
# Install (already done)
npm install

# Development
npm run dev

# Verification
npm run check    # lint + test (fast feedback)
npm run verify   # lint + test + e2e (full verification)

# Docker (production)
docker compose up --build
```

## Current Known Issues

| Issue | Severity | Notes |
|-------|----------|-------|
| None | - | All Milestone 2 & 3 issues resolved |

---

## File Structure

```
saltychart/
├── e2e/                    # Playwright e2e tests
│   └── app.spec.ts
├── src/
│   ├── client/             # React frontend
│   │   ├── main.tsx
│   │   ├── index.css
│   │   └── App.test.tsx
│   └── server/             # Express backend
│       └── index.ts
├── data/                   # SQLite database (gitignored)
├── dist/                   # Production build
├── docker-compose.yml
├── Dockerfile
├── package.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
├── tailwind.config.js
└── .eslintrc.cjs
```

---

## Next Steps

1. **Milestone 1** — Set up database schema and authentication
2. Add backend unit tests for each API endpoint
3. Add frontend component tests as features are built
4. Run `npm run verify` before each milestone completion
