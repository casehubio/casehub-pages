#!/usr/bin/env bash
set -euo pipefail

# Start the casehub-pages examples gallery (client-side only, no backend needed).
# Opens http://localhost:8080 with all examples and hot reload.
#
# Prerequisites: Node.js 18+

cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  yarn install
fi

# Build core packages (needed by examples webpack).
# Detects stale dists by comparing newest src mtime vs dist mtime.
needs_build=false

if [ ! -d packages/pages-runtime/dist ]; then
  needs_build=true
else
  newest_src=$(find packages/*/src -name '*.ts' -newer packages/pages-runtime/dist -print -quit 2>/dev/null || true)
  if [ -n "$newest_src" ]; then
    needs_build=true
  fi
fi

if [ "$needs_build" = true ]; then
  echo "Building packages (takes ~60s)..."
  yarn clean
  yarn build:packages
fi

# Generate samples.json and copy sample YAML files
cd examples
yarn generate-samples
yarn copy-samples
yarn copy-playbooks

echo ""
echo "  casehub-pages examples gallery"
echo "  http://localhost:8080"
echo ""
echo "  Server examples (live push, Prometheus) need ./gallery-server.sh instead."
echo ""

npx webpack serve --env dev --open
