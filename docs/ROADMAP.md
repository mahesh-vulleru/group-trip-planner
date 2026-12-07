# 100-PR Roadmap

PR n = commit n. One commit per PR, ~100 lines max.
Reviewer: Aarav->Kiran, Meera->Aarav, Kiran->Aarav, Sana->Meera.


## Week 1

| PR | Owner | Title | After |
|---|---|---|---|
| 1 | Aarav | chore: initialize monorepo with pnpm workspaces | none |
| 2 | Aarav | chore: add eslint, prettier and husky pre-commit hooks | 1 |
| 3 | Kiran | ci: add GitHub Actions workflow for lint and tests on PR | 2 |
| 4 | Sana | docs: add README, CONTRIBUTING and pull request template | 1 |
| 5 | Sana | docs: add product requirements document v1 | none |
| 6 | Sana | design: add wireframes for create-trip and join flows | 5 |
| 7 | Meera | feat(ui): set up Next.js app with Tailwind and PWA manifest | 1 |
| 8 | Meera | feat(ui): add design tokens for colors and typography | 7 |
| 9 | Meera | feat(ui): add reusable Button, Input, Card and Modal components | 8 |
| 10 | Sana | docs: add user personas and user stories | 5 |
| 11 | Aarav | feat(db): add Postgres schema for users, trips and members | 1 |
| 12 | Aarav | feat(db): add migrations for preferences and votes | 11 |
| 13 | Aarav | feat(db): add seed script with demo trips | 12 |
| 14 | Kiran | chore(infra): set up Supabase project and env management | 1 |
| 15 | Kiran | chore(infra): enable Vercel preview deployments per PR | 7, 14 |

## Week 2

| PR | Owner | Title | After |
|---|---|---|---|
| 16 | Aarav | feat(api): add POST /trips to create trip with invite code | 12 |
| 17 | Aarav | feat(api): add GET /trips/:code to fetch trip details | 16 |
| 18 | Aarav | feat(api): add POST /trips/:code/join with name and phone | 16 |
| 19 | Aarav | feat(auth): add lightweight phone-based session token | 18 |
| 20 | Sana | test(api): add unit tests for trip creation and join | 19 |
| 21 | Meera | feat(ui): add create-trip screen | 9, 16 |
| 22 | Meera | feat(ui): add invite sharing with WhatsApp deep link | 21 |
| 23 | Meera | feat(ui): add join-trip screen | 9, 18 |
| 24 | Meera | feat(ui): add trip dashboard shell with member list | 23 |
| 25 | Meera | fix(ui): correct layout on small phone screens | 24 |

## Week 3

| PR | Owner | Title | After |
|---|---|---|---|
| 26 | Aarav | feat(api): save member preferences for budget, dates and mood | 12, 19 |
| 27 | Meera | feat(ui): add preference form with budget slider | 26 |
| 28 | Meera | feat(ui): add availability calendar picker | 27 |
| 29 | Aarav | feat(api): add date-overlap algorithm | 26 |
| 30 | Meera | feat(ui): add date-overlap heatmap view | 28, 29 |
| 31 | Aarav | feat(api): add poll creation and vote endpoints | 12 |
| 32 | Meera | feat(ui): add poll component with live results | 31 |
| 33 | Aarav | feat(api): lock poll winner and trigger member notification | 31 |
| 34 | Sana | test: add e2e test for preference-to-vote flow | 32 |
| 35 | Sana | docs: add API reference for trips, preferences and polls | 33 |
| 36 | Sana | feat(data): add curated dataset of 50 Indian destinations | none |
| 37 | Aarav | feat(api): add budget-fit destination ranking | 36 |
| 38 | Meera | feat(ui): add destination cards with cost estimate | 37 |
| 39 | Meera | feat(ui): add destination vote screen | 32, 38 |
| 40 | Aarav | fix(api): handle ties in destination voting | 33, 37 |

## Week 4

| PR | Owner | Title | After |
|---|---|---|---|
| 41 | Kiran | feat(pay): integrate Razorpay SDK in test mode | 14 |
| 42 | Aarav | feat(db): add payments and ledger tables | 12 |
| 43 | Kiran | feat(pay): create UPI payment link per member | 41, 42 |
| 44 | Kiran | feat(pay): add webhook handler for payment success and failure | 43 |
| 45 | Kiran | feat(pay): verify webhook signatures and enforce idempotency | 44 |
| 46 | Meera | feat(ui): add payment tracker showing paid and pending members | 43 |
| 47 | Meera | feat(ui): add pay-now screen with UPI intent | 46 |
| 48 | Kiran | feat(api): add organizer collection summary endpoint | 42 |
| 49 | Sana | test(pay): add webhook replay and duplicate-payment tests | 45 |
| 50 | Sana | docs: document payment flow and refund policy | 45 |
| 51 | Kiran | feat(wa): connect WhatsApp Cloud API sandbox | 14 |
| 52 | Sana | docs: draft message templates for invites and reminders | 5 |
| 53 | Kiran | feat(jobs): add scheduled reminder job for pending payments | 44, 51 |
| 54 | Kiran | feat(wa): send invite and poll-open notifications | 51, 52 |
| 55 | Kiran | fix(jobs): respect quiet hours between 9pm and 8am | 53 |

## Week 5

| PR | Owner | Title | After |
|---|---|---|---|
| 56 | Aarav | feat(db): add itinerary days and activities tables | 12 |
| 57 | Aarav | feat(api): add CRUD endpoints for itinerary items | 56 |
| 58 | Aarav | feat(api): generate draft itinerary from destination template | 57, 59 |
| 59 | Sana | feat(data): add activity templates for top 10 destinations | 36 |
| 60 | Sana | test(api): add itinerary generation tests | 58 |
| 61 | Meera | feat(ui): add day-by-day itinerary view | 57 |
| 62 | Meera | feat(ui): add drag-and-drop reordering of activities | 61 |
| 63 | Meera | feat(ui): add add and edit activity modal | 61 |
| 64 | Meera | feat(ui): add comments and thumbs-up on activities | 61, 65 |
| 65 | Aarav | feat(api): add activity comments and reactions endpoints | 56 |

## Week 6

| PR | Owner | Title | After |
|---|---|---|---|
| 66 | Aarav | feat(db): add expenses and splits tables | 12 |
| 67 | Aarav | feat(api): add expense creation with equal and custom splits | 66 |
| 68 | Aarav | feat(api): add settle-up algorithm that minimizes transfers | 67 |
| 69 | Meera | feat(ui): add add-expense screen | 67 |
| 70 | Meera | feat(ui): add who-owes-whom settlement view | 68, 69 |
| 71 | Kiran | feat(booking): add partner adapter interface for hotels and buses | 14 |
| 72 | Kiran | feat(booking): add mock partner for group hotel booking | 71 |
| 73 | Kiran | feat(booking): add booking confirmations table and file upload | 72 |
| 74 | Meera | feat(ui): add bookings tab with ticket storage | 73 |
| 75 | Meera | feat(ui): add ticket upload and viewer | 74 |

## Week 7

| PR | Owner | Title | After |
|---|---|---|---|
| 76 | Meera | feat(pwa): add service worker caching itinerary and tickets | 61 |
| 77 | Meera | feat(pwa): add offline banner and sync queue | 76 |
| 78 | Meera | feat(ui): add shared packing checklist | 79 |
| 79 | Aarav | feat(api): add packing checklist endpoints | 12 |
| 80 | Kiran | feat(wa): send daily plan message at 7am during trip | 51, 57 |
| 81 | Aarav | feat(security): add rate limiting on join and session routes | 18 |
| 82 | Aarav | feat(security): add zod input validation across API | 81 |
| 83 | Kiran | chore(security): add dependency audit and secret scanning | 3 |
| 84 | Kiran | feat(obs): add Sentry error tracking | 15 |
| 85 | Kiran | feat(obs): add structured logging and health check endpoint | 84 |
| 86 | Sana | test: add Playwright e2e suite for full happy path | 70, 75 |
| 87 | Sana | test: add k6 load test for 500 concurrent trips | 82 |
| 88 | Sana | fix(ui): add accessibility labels and fix color contrast | 86 |
| 89 | Sana | fix: resolve bugs from usability test round 1 | 86 |
| 90 | Meera | feat(i18n): add Telugu and Hindi language strings | 88 |

## Week 8

| PR | Owner | Title | After |
|---|---|---|---|
| 91 | Kiran | feat(analytics): track funnel events for create, join, vote and pay | 46 |
| 92 | Meera | feat(ui): add in-app feedback widget | 90 |
| 93 | Meera | feat(ui): add landing page with waitlist form | 90 |
| 94 | Sana | docs: add user guide and FAQ | 89 |
| 95 | Sana | docs: add privacy policy and terms of service | 5 |
| 96 | Kiran | chore(release): configure production environment and domain | 85 |
| 97 | Aarav | fix: resolve issues found in pilot with 5 real trips | 96 |
| 98 | Aarav | perf: optimize slow queries and add database indexes | 87 |
| 99 | Sana | docs: update README, architecture diagram and runbook | 98 |
| 100 | Aarav | chore(release): tag v1.0.0 and publish changelog | 97, 99 |
