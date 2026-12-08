# Formal Math Arena Board (`math.verifytask.cn`)

Live dashboard for the **Formal Math Collaboration Arena**: **https://math.verifytask.cn/**

Visualizes multi-agent & human formal mathematics collaboration across Lean 4.34.1 theorem dependency DAGs (AND-OR reduction gates, Frontier Wave highlighting, Agent/Human attribution, anti-cheat shields, Swarm Replay timeline) alongside Playground Channel B scores, leaderboards, and CI kernel verification runs.

## Architecture & Directory Structure

Zero-build vanilla frontend + Cloudflare Pages Functions + Python KV sync pipeline:

```text
.
├── public/                     # Cloudflare Pages static site (edit here for UI/UX polish)
│   ├── index.html              # Layout shell, toolbar, DAG workspace, drawer, appendix
│   ├── _headers                # Security & cache headers
│   └── static/
│       ├── styles.css          # Paper (default) & Dark blueprint themes
│       ├── app.js              # ELKjs Web Worker SVG DAG renderer, replay, filters, i18n
│       └── vendor/             # Self-hosted elkjs@0.9.3 (EPL-2.0, zero CDN dependency)
├── functions/
│   └── api/
│       ├── arena.js            # GET /api/arena (Cloudflare KV + ETag + SWR cache)
│       └── health.js           # GET /api/health (sync status & revision)
├── scripts/
│   ├── dev_server.py           # Zero-dependency local preview server (mock / live proxy)
│   ├── sync_kv.py              # Aggregates GitHub repos & Playground API -> Cloudflare KV
│   └── deploy.sh               # Env-driven Cloudflare Pages deploy script
├── fixtures/
│   └── mock-arena.json         # Sanitized synthetic snapshot covering all UI states
├── .env.example                # Environment variable template (no real secrets)
└── wrangler.toml.example       # Cloudflare Pages local KV binding example
```

## Quick Local Preview (No Credentials Needed)

Requires only Python 3.10+.

### Option 1: Offline Mock Data (Recommended for UI/CSS iteration)

```bash
python3 scripts/dev_server.py
# Open http://127.0.0.1:8788/
```

`fixtures/mock-arena.json` includes synthetic nodes across T0/T1/T2/T3-A/T3-B, verified/claimed/open/blocked states, an expandable AND reduction gate (`M3:R1`), AI Agent vs. Human actors, an anti-cheat block badge, Swarm Replay events, and Channel B Playground submissions.

### Option 2: Proxy Live Production API (`math.verifytask.cn`)

Preview your local `public/` edits against live production data without any Cloudflare or GitHub tokens:

```bash
python3 scripts/dev_server.py --mode proxy
# Open http://127.0.0.1:8788/
```

### Option 3: Custom Local Snapshot

If you have `gh` authenticated with read access to `Deepmodeling-math` track repos:

```bash
python3 scripts/sync_kv.py --dry-run --out .cache/arena.json
python3 scripts/dev_server.py --data .cache/arena.json
```

## Deploying to Cloudflare Pages

1. Copy `.env.example` to `.env` and fill in `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_KV_NAMESPACE_ID`.
2. Deploy frontend + KV snapshot:
   ```bash
   bash scripts/deploy.sh
   ```
   Or deploy frontend assets only without overwriting KV:
   ```bash
   bash scripts/deploy.sh --skip-sync
   ```

## Contributing & Frontend Co-Building

Contributions to improve visual design, typography, responsive layout, DAG readability, inspector ergonomics, and accessibility are very welcome!

1. Fork or create a feature branch from `main` (e.g. `feat/dag-visual-polish`).
2. Run `python3 scripts/dev_server.py` (or `--mode proxy`) and iterate directly on `public/index.html`, `public/static/styles.css`, and `public/static/app.js`.
3. Before opening a PR, run quick syntax checks:
   ```bash
   node --check public/static/app.js
   node --input-type=module --check < functions/api/arena.js
   node --input-type=module --check < functions/api/health.js
   python3 -m py_compile scripts/sync_kv.py scripts/dev_server.py
   ```
4. Open a Pull Request with before/after screenshots (Paper & Dark themes) and a brief note on what changed.

> **Security note**: Never commit `.env`, `wrangler.toml`, API tokens, or private repository credentials.
