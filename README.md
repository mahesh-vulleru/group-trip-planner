# Group Trip Planner

Plan trips with friends: vote on dates and places, pay shares by UPI, split expenses.

## One-step setup

Mac or Linux:

    ./setup.sh

Windows:

    setup.bat

Then:

    npm run dev

Open http://localhost:3000.

## What is inside

| Path | Purpose |
|---|---|
| `app/` | Next.js screens (home and create-trip starter) |
| `db/schema.sql` | Starter Postgres tables for Supabase |
| `docs/ROADMAP.md` and `docs/roadmap.csv` | The 100 PRs, owners, dependencies |
| `scripts/create_issues.py` | Creates 100 GitHub issues from the roadmap (needs `gh` CLI) |
| `.github/` | PR template and CI workflow |
| `.env.example` | Keys you will need (Supabase, Razorpay, WhatsApp) |

## Team

Aarav (tech lead, backend), Meera (frontend), Kiran (payments, WhatsApp, DevOps), Sana (product, QA, docs). Replace with your names.

## Workflow

- Branch from `develop`: `feature/pr-<n>-<slug>`
- One commit per PR, about 100 lines max, title `type(scope): summary`
- Reviewer: Aarav by Kiran, Meera by Aarav, Kiran by Aarav, Sana by Meera
- Squash merge into `develop`; tag `v1.0.0` on `main` at PR 100

## Starting the 100 PRs

1. Run `./setup.sh`
2. Push to GitHub, then `python3 scripts/create_issues.py` to create the 100 issues
3. Pick a PR with no open dependency, create its branch, commit, open the PR
