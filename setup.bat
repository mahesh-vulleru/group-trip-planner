@echo off
where node >nul 2>nul || (echo Install Node.js 18+ from https://nodejs.org first. & exit /b 1)
call npm install
if not exist .env.local copy .env.example .env.local
if not exist .git (
  git init -b main
  git add .
  git commit -m "chore: initialize group trip planner starter"
  git checkout -b develop
)
echo Done. Run: npm run dev
