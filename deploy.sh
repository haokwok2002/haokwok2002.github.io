#!/usr/bin/env bash
# Publish the current committed main branch without rewriting Git history.
set -euo pipefail
cd -- "$(dirname -- "$0")"

if [[ "$(git branch --show-current)" != main ]]; then
  echo "Publish from the main branch." >&2
  exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Review and commit the intended changes before publishing." >&2
  exit 1
fi
git push origin main
