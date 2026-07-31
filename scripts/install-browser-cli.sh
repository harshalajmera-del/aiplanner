#!/usr/bin/env bash
set -euo pipefail

# Installs a browser automation CLI for local visual/smoke checks.
# Preferred path: Playwright-managed Chromium via npm.
# Fallback path: system Chromium/Google Chrome via apt on Debian/Ubuntu.

if command -v playwright >/dev/null 2>&1; then
  echo "Playwright CLI already available: $(command -v playwright)"
  exit 0
fi

if command -v npm >/dev/null 2>&1; then
  npm install
  npx playwright install chromium
  echo "Playwright CLI installed. Run: npx playwright test"
  exit 0
fi

if command -v apt-get >/dev/null 2>&1; then
  apt-get update
  apt-get install -y chromium
  echo "Chromium installed. Run: chromium --headless --screenshot=sol.png enhanced-travel-assistant.html"
  exit 0
fi

echo "No supported installer found. Install Node.js/npm or apt-get, then rerun this script." >&2
exit 1
