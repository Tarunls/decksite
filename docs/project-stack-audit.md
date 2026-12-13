# Featured project stack audit

Reviewed 2026-09-10 against fresh GitHub checkouts. This inventory covers the four projects currently featured on the portfolio. It does not add previously excluded projects. About retains the existing resume skills and adds tools demonstrated in these implementations.

## Cinder Control

Source: `Tarunls/fire-sim`, commit `f02c9d7597a35f584cbe0fb454adc839c07c8695`.

- `package.json`, `app/providers.tsx`, `app/hooks/useSimulation.ts`: Next.js, React, TypeScript, Tailwind, TanStack Query provider and mutation-driven simulation requests.
- `backend/main.py`: Python, FastAPI, Uvicorn, Pydantic request models, NumPy grids and randomized cellular-automata spread with wind, fuel and terrain factors.
- `backend/ai_engine.py`: OpenAI-backed intent parsing and command routing.
- `app/page.tsx`: Mapbox/react-map-gl, GeoJSON layers, NOAA/NWS weather calls, OpenStreetMap infrastructure queried through Overpass.
- `app/utils/elevenLabs.ts`, `app/components/ImpactChat.tsx`: ElevenLabs speech synthesis/transcription and browser voice controls.

Correction: the existing summary said “parallel” simulation. The reviewed implementation uses NumPy operations and nested Python loops; no multiprocessing, distributed execution or GPU implementation was found. The portfolio now says NumPy cellular automata. SciPy is mentioned in setup prose but not used in the inspected implementation, so it is not a skill card. Gemini-assisted UI design is not presented as a runtime integration.

## Orune

Source: `Tarunls/manim-mcp-server`, commit `2ad5492789f95d652c3d373239e803d3f018e626`.

- `package.json`, client source, `server/index.ts`: React, Vite, TypeScript, Node and Express. This is not a Next.js application.
- `server/auth-service.ts`, `server/security.ts`: Identity Platform, Firebase Admin sessions, origin/CSRF checks and rate limiting.
- `server/database.ts`, project/user repositories and hosted billing/generation services: PostgreSQL, transactional job creation, credit reservations/ledger entries, idempotency keys and database locking.
- `server/cloud-tasks.ts`, `server/e2b-dispatcher.ts`, `server/hosted-generation-service.ts`: transactional outbox, durable dispatch, Cloud Tasks and isolated E2B execution.
- `server/scoped-codex-proxy.ts`, `server/scoped-narration.ts`, `scripts/lesson_pipeline.mjs`, `scripts/render_scene.py`: OpenAI generation, Python/Manim rendering, Speechify/ElevenLabs narration, FFmpeg output processing and visual review.
- `server/artifact-service.ts`, `scripts/studio_asset.mjs`: private GCS artifacts, signed URLs and Wikimedia Commons asset provenance.
- `infra/terraform/*.tf`, `Dockerfile`, `cloudbuild*.yaml`: Cloud Run API/dispatcher, Cloud SQL, Cloud Storage, Cloud Tasks, IAM/Secret Manager, Cloud Armor, Cloud Build, Docker and Terraform configuration.
- `tests/*.test.*`, `tests/e2e/*`, `package.json`: Node tests, Playwright and axe accessibility checks.

The repository contains inconsistent historical staging and certification notes. During the September 12 resume review, Tarun confirmed that public signup, narrated generation/download, and use by someone besides him are working. This confirms public availability, not user counts, revenue, or measured capacity. The current revision pipeline renders complete replacement scenes and uses model-assisted review of sampled frames; selective rendering and deterministic collision checks described an older version and are no longer claimed. The old Next.js badge was replaced. The standalone Manim storyboard project remains excluded.

## SongBattle

Source: `Tarunls/songbattle`, commit `8300b118d6a223b881003fc4a953f715061d046f`.

- `package.json`, `vercel.json`, `app/*`: production Next.js, React, TypeScript, Tailwind and Vercel.
- `db/index.ts`: Neon serverless PostgreSQL queries, prepared parameters, transaction batches; alternate D1/SQLite adapter.
- `db/schema.ts`, `drizzle/*`: Drizzle schema/migrations for the SQLite path. It is labeled “Drizzle Migrations,” not claimed as the production PostgreSQL ORM.
- `lib/catalog.ts`, `lib/library.ts`, `scripts/ingest.mjs`, enrichment scripts: Apple/iTunes previews and search, Last.fm ranking, optional YouTube metadata, resumable catalog ingestion and bounded cached enrichment.
- `app/page.tsx`: browser AudioContext decoding/waveform data and HTTP-polling multiplayer synchronization. This is not a WebSocket game.
- `lib/audio-preview.ts`, `app/api/audio/route.ts`: MP4Box.js repackaging of authorized AAC samples, HMAC-scoped audio access and Web Crypto.
- `app/api/auth/route.ts`: custom salted PBKDF2 authentication and session handling.
- `vite.config.ts`, `db/index.ts`, build scripts: Vinext/Vite, Cloudflare Workers and D1 are explicitly grouped as the alternate runtime.

## COMMerce

Source: `Tarunls/commerce`, commit `d0fe3bd567b7c4ff5e1b58f6d974525cd577ee08`.

- `public/index.html`, `package.json`, `server.js`: JavaScript React interface with HTML/CSS, Node/Express REST endpoints and Vercel Express deployment. Not TypeScript or Next.js.
- `server.js`, `social.js`: Google OAuth, cookie sessions and scoped YouTube engagement reads.
- `youtube.js`, `reddit.js`: YouTube/Reddit APIs, shared source pools, OAuth and quota-aware batched refresh.
- `store.js`: Upstash Redis via REST, local JSON storage, gzip encoding and bounded snapshot compaction.
- `signals.js`, settlement handlers in `server.js`: deterministic momentum scoring, contract marks, expiry settlement and server-owned balances.
- `test.js`, `storage.test.js`: Node-based behavior and storage checks.

No paid AI model is required for the momentum engine. Redis is not described as a transactional SQL database, and the portfolio makes no distributed-consistency claim for the snapshot store.

## Presentation

The displayed inventory in `src/lib/projectSkills.ts` contains technologies only, presented as miniature portrait playing cards. Architecture/security concepts and granular cloud-service badges are omitted at the owner's request; the implementation evidence above remains in this audit. About is a curated overview, not the union of every project-specific detail.

## Resume synchronization September 12 2026

- The NorthMark alert/error counts cover five weeks, not unique incidents or measured time savings. The Infrahub harness compares snapshots rather than establishing configuration correctness.
- GNSS measurements are sampled at up to 20 Hz; threaded C processing on the Raspberry Pi runs every five minutes. The 2.4 GB raw / 4.5 MB processed comparison is one observed day, not a sustained daily average.
- MyIntent ownership was clarified during the September 12 engineer-feedback review: Tarun implemented the document-upload UI, storage writes, and retrieval. The approved resume and website name these components, not ownership of the entire RFP tool. GPT-5 was added after the internship, and the earlier exact model is uncertain, so model versions are omitted.
- Cinder's second-place award is in the NorthMark HPC sponsor track, not overall. It was strictly a hackathon prototype. Its route feature exports selected stops to Google Maps; the resume and project summary do not claim fire-aware evacuation routing or parallel execution.
- Website-only work and projects remain visible. The reviewed resume intentionally contains three experience entries and two projects.

### Approved impact and ownership clarification

- NorthMark previously relied on manual log checks or noticed/reported outages. Tarun confirmed that the alerting service exposed developing issues so engineers could act earlier. The approved wording claims early visibility, not measured latency, time savings, or prevented downtime. Alert/error totals still cover five weeks and are not unique incident counts.
- Applied only the approved NorthMark first bullet and two MyIntent bullets. No additional AI skills, project capabilities, metrics, or technologies were added.

### Confirmed AI and MCP skills

- In a subsequent clarification, Tarun confirmed using Claude, Codex, and GitHub Copilot for AI-assisted development, extending MCP tools as part of Orune, and using Blender MCP. The label remains Claude rather than assuming the specific Claude Code product.
- Resume skills now include OpenAI API, RAG, LLM tool calling, and Model Context Protocol (MCP) tool development, plus a separate AI-assisted development row. Existing experience and project bullets remain unchanged.
- About includes these skills and Blender MCP as a used tool. Orune includes MCP under project tooling; this does not claim its current web generation pipeline runs through MCP or that Blender MCP is part of Orune.
- MCP implementation evidence: `Tarunls/manim-mcp-server` at `2ad5492789f95d652c3d373239e803d3f018e626`, `src/manim_server.py`, contains Python FastMCP tools and stdio transport. The README credits the original MCP server to upstream authors; the resume claims tool development based on Tarun's confirmed extensions, not original authorship of the entire server.
- No Anthropic API, pgvector, embedding/chunking architecture, measured token optimization, or formal LLM evaluation claims were added.

## ScintPi publication update December 13 2026

Source: [Sankar et al., Earth, Planets and Space 78, Article 262 (2026)](https://doi.org/10.1186/s40623-026-02585-7), published November 29, 2026.

- Tarun L. Sankar is first author of “Onboard processing and real-time monitoring of equatorial ionospheric scintillation and TEC using ScintPi.” The UT Dallas work detail now links to the published article.
- Section 2.2 specifies one-minute S4 computation from 20 Hz measurements using C/pthreads, concurrent with logging. Section 2.3 specifies five-minute dashboard refreshes. This supersedes the older five-minute processing description above.
- Section 3.5 reports approximately 1.3 GB of compressed raw data versus 3.2 MB of processed CSV data per station per day. The website now uses these published figures in place of the prior single-day 2.4 GB / 4.5 MB observation.
- Relative TEC is computed on the web server from carrier phases downsampled onboard; the website does not claim onboard TEC computation or absolute TEC calibration.
- Section 3.4 compares onboard products with post-processed observations. Its Pearson correlation coefficient is r = 1.000 for S4, not a reported R-squared comparison with an independent reference instrument.
