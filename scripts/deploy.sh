#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="${MATH_ARENA_ENV_FILE:-${ROOT_DIR}/.env}"
CF_PAGES_PROJECT="${CF_PAGES_PROJECT:-math-arena}"
CF_PAGES_BRANCH="${CF_PAGES_BRANCH:-main}"
SKIP_SYNC=0

for arg in "$@"; do
  case "$arg" in
    --skip-sync) SKIP_SYNC=1 ;;
    *)
      echo "Unknown argument: $arg" >&2
      echo "Usage: $0 [--skip-sync]" >&2
      exit 1
      ;;
  esac
done

if [[ -f "${ENV_FILE}" ]]; then
  set -a
  # shellcheck disable=SC1090
  source "${ENV_FILE}"
  set +a
fi

echo "=== 0. BUILD SELF-CONTAINED ZERO-WATERFALL HTML BUNDLES ==="
python3 "${ROOT_DIR}/scripts/build.py"

if [[ "${SKIP_SYNC}" -eq 0 ]]; then
  echo "=== 1. SYNC MATH ARENA KV SNAPSHOT ==="
  python3 "${ROOT_DIR}/scripts/sync_kv.py"
fi

echo "=== 2. DEPLOY TO CLOUDFLARE PAGES (${CF_PAGES_PROJECT}) ==="
cd "${ROOT_DIR}"
if command -v bunx >/dev/null 2>&1; then
  bunx wrangler@4 pages deploy "${ROOT_DIR}/public" \
    --project-name="${CF_PAGES_PROJECT}" \
    --branch="${CF_PAGES_BRANCH}" \
    --commit-dirty=true
elif command -v npx >/dev/null 2>&1; then
  npx --yes wrangler@4 pages deploy "${ROOT_DIR}/public" \
    --project-name="${CF_PAGES_PROJECT}" \
    --branch="${CF_PAGES_BRANCH}" \
    --commit-dirty=true
else
  echo "Error: neither bunx nor npx found in PATH. Install Node.js or Bun to run wrangler." >&2
  exit 1
fi
