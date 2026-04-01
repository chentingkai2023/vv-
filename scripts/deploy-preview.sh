#!/bin/bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
DEPLOY_SCRIPT="/Users/chentingkai/.codex/plugins/cache/openai-curated/build-web-apps/f78e3ad49297672a905eb7afb6aa0cef34edc79e/skills/deploy-to-vercel/resources/deploy-codex.sh"

if [ ! -f "$DEPLOY_SCRIPT" ]; then
  echo "Error: deploy script not found: $DEPLOY_SCRIPT" >&2
  exit 1
fi

if [ ! -d "$DIST_DIR" ]; then
  echo "Error: dist directory not found. Run npm run build first." >&2
  exit 1
fi

bash "$DEPLOY_SCRIPT" "$DIST_DIR"
