# Radar

**Monitor websites. Detect meaningful changes. Act on the signals.**

Radar is a website intelligence platform in active development. It is designed to monitor selected websites, identify changes, and help users focus on information that matters instead of repeatedly checking pages manually.

The product direction is intentionally focused: turn noisy website changes into useful, explainable signals.

## Why Radar

Information that matters is spread across company career pages, competitor websites, supplier catalogs, product pages, release notes, and tender portals. Checking each source manually does not scale.

Radar aims to provide one workflow:

1. Add a website and define what matters.
2. Let scheduled monitors check the source.
3. Detect additions, removals, and modifications.
4. Apply user-defined relevance rules.
5. Present useful changes in a signal feed and notify the user.

## Product use cases

| Workflow | Example |
|---|---|
| Career monitoring | Track selected company career pages for roles, skills, or locations. |
| Competitor intelligence | Notice pricing, feature, or service-page changes. |
| Supplier monitoring | Track catalog, stock, or specification updates. |
| Product and release tracking | Follow announcements and release notes. |
| Custom monitoring | Watch a user-selected page for specific changes. |

## Current status

<badge>Early development</badge>

The initial Next.js dashboard foundation is in place. Backend APIs, persistence, scheduling, fetching, change detection, and notifications are planned implementation work—not completed product capabilities.

| Area | Status |
|---|---|
| Next.js app foundation | Initialized |
| Dashboard layout and UI components | Initial implementation |
| FastAPI backend | Planned |
| PostgreSQL persistence | Planned |
| Redis and Celery workers | Planned |
| Website fetching and extraction | Planned |
| Snapshot and change detection | Planned |
| Relevance rules and signal feed | Planned |
| Notifications | Planned |

## Architecture at a glance

```text
                         USER
                           |
                           v
                    Next.js Web App
                           |
                           v
                       FastAPI
                           |
             +-------------+-------------+
             |                           |
             v                           v
        PostgreSQL                    Redis
     monitors, snapshots,               |
       events, rules                    v
                                  Celery Workers
                                         |
                                         v
                                  Monitoring Pipeline
                                         |
                     +-------------------+-------------------+
                     |                   |                   |
                     v                   v                   v
                  Fetch               Extract             Normalize
                     |                   |                   |
                     +-------------------+-------------------+
                                         |
                                         v
                                  Change Detection
                                         |
                                         v
                                  Relevance Rules
                                         |
                                         v
                               Optional AI Enrichment
                                         |
                                         v
                                  Signal & Notification
```

See [docs/architecture.md](docs/architecture.md) for component responsibilities, data flow, security boundaries, and implementation status.

## Planned technology

| Layer | Technology | Responsibility |
|---|---|---|
| Web | Next.js, React, TypeScript | Dashboard and user workflows |
| UI | Tailwind CSS, shadcn/ui | Interface and reusable components |
| API | Python, FastAPI | Authentication, monitor configuration, and application APIs |
| Data | PostgreSQL, SQLAlchemy, Alembic | Persistent application data and migrations |
| Queue | Redis, Celery | Scheduled and asynchronous monitoring |
| Fetching | HTTPX, BeautifulSoup | HTTP retrieval and HTML extraction |
| Browser automation | Playwright | Pages that require JavaScript rendering |
| AI enrichment | Model API (to be selected) | Optional summaries and classification |

The stack describes the intended architecture. Not every component is implemented yet.

## Repository structure

```text
Radar/
├── apps/
│   ├── web/              # Next.js frontend
│   └── api/              # FastAPI backend (planned)
├── docs/
│   └── architecture.md   # Architecture and technical decisions
├── infrastructure/       # Deployment and infrastructure (planned)
├── README.md
├── AGENTS.md
└── SECURITY.md
```

Some directories will be added as their corresponding implementation work begins.

## Local development

### Frontend

Requirements: Node.js and npm.

```bash
cd apps/web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The backend setup will be documented when its first runnable implementation is committed.

## Engineering principles

- Keep product capabilities and roadmap items clearly separated.
- Keep website fetching out of synchronous user-facing API requests.
- Validate URLs and every redirect; defend against SSRF and unsafe network destinations.
- Treat fetched website content as untrusted input.
- Prefer deterministic change detection; use AI only where it adds measurable value.
- Make monitoring observable, retryable, and resource-bounded.
- Keep secrets out of source control.
- Document architectural decisions as the implementation evolves.

## Contributing

This project is being built iteratively. Before making changes:

1. Read [AGENTS.md](AGENTS.md) and [SECURITY.md](SECURITY.md).
2. Review the relevant architecture section.
3. Work on a focused branch.
4. Test the affected functionality.
5. Open a pull request with a clear explanation.

## Product direction

Radar is not intended to be another generic page-diff tool. The goal is to help people follow specific information across the web and understand what changed, why it matters, and what deserves attention.

**Less checking. Better signals.**
