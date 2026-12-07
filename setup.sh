#!/usr/bin/env bash
# One-step setup: ./setup.sh
set -e
echo "==> Checking Node.js"
command -v node >/dev/null || { echo "Install Node.js 18+ from https://nodejs.org first."; exit 1; }
echo "==> Installing dependencies"
npm install
[ -f .env.local ] || cp .env.example .env.local
echo "==> Setting up git"
if [ ! -d .git ]; then
  git init -b main
  git add .
  git commit -m "chore: initialize group trip planner starter"
  git checkout -b develop
fi
echo ""
echo "Done. Start the app:  npm run dev   (http://localhost:3000)"
echo "Next: fill .env.local, run db/schema.sql in Supabase, then start with PR 1 in docs/ROADMAP.md"
