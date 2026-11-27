
# Radar

**Monitor anything. Understand what changed. Only surface what matters.**

Radar is a web intelligence platform that monitors websites, detects meaningful changes, and turns those changes into actionable signals.

Instead of repeatedly checking websites manually, users can configure monitors and let Radar watch them.

## The Problem

Important information is scattered across websites.

People regularly check:
- Job boards for new opportunities.
- Competitor websites for pricing and product changes.
- Online stores for price drops and availability.
- Developer websites for releases and updates.
- Business websites for announcements and tenders.

Manually checking all these sources is time-consuming and inefficient.

## Our Solution

Radar automates website monitoring.

Users add websites, configure what they care about, and receive notifications when relevant changes occur.

**The goal is not to report every change. The goal is to surface changes that matter.**

## Core Use Cases

| Radar | Purpose |
|---|---|
| Career Radar | Track job listings, roles, locations and skills. |
| Price Radar | Monitor product prices, discounts and availability. |
| Launch Radar | Track product announcements and release notes. |
| Business Radar | Monitor competitors, suppliers, services and tenders. |
| Custom Monitor | Track changes on user-provided websites. |

These are different experiences built on a shared monitoring engine.

## Planned Features

- Website monitoring through configurable URLs.
- Automatic change detection.
- Addition, removal and modification tracking.
- AI-generated change summaries.
- Relevance filters and custom rules.
- Collections for organizing monitors.
- Signal feed for important changes.
- Historical snapshots and change history.
- Email notifications.
- Monitor scheduling and configuration.

> Note: This repository is under active development. Features listed here describe the product direction and are not necessarily implemented yet.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic

### Monitoring and Background Processing
- HTTPX
- BeautifulSoup
- Playwright (for JavaScript-rendered pages when needed)
- Celery
- Redis

### AI
AI services may be used for:
- Change summarization.
- Content classification.
- Information extraction.
- Relevance evaluation.

AI is not responsible for the core website-fetching process.

### Infrastructure
- Docker
- Git and GitHub

## Architecture Overview

Radar is designed around a shared monitoring engine.

```text
                    USER
                     |
                     v
              Next.js Frontend
                     |
                     v
                FastAPI
                     |
          +----------+----------+
          |                     |
          v                     v
     PostgreSQL              Redis
          |                     |
          |                     v
          |              Background Workers
          |                     |
          |              Fetch Website
          |                     |
          |              Extract Content
          |                     |
          |              Normalize Content
          |                     |
          |              Detect Changes
          |                     |
          |              Apply User Rules
          |                     |
          |              AI Analysis (when useful)
          |                     |
          +<--------------------+
          |
          v
       Signal Feed
          |
          v
    Notifications
```

See [docs/architecture.md](docs/architecture.md) for more details.

## Repository Structure

The project is organized as a monorepo.

```text
radar/
|
|-- apps/
|   |-- web/              # Next.js frontend
|   |-- api/              # FastAPI backend
|
|-- workers/
|   |-- monitor/          # Website monitoring workers
|
|-- packages/
|   |-- shared/           # Shared contracts and utilities
|
|-- infrastructure/
|   |-- docker/           # Infrastructure configuration
|
|-- docs/
|   |-- architecture.md   # System architecture
|
|-- docker-compose.yml
|-- .env.example
|-- .gitignore
|-- AGENTS.md
|-- SECURITY.md
|-- README.md
```

Some directories and files are planned and will be introduced as development progresses.

## Getting Started

### Prerequisites

Install the following:

- Node.js (LTS recommended)
- npm
- Python 3.12 or newer, subject to dependency compatibility
- Git
- Docker Desktop (when working with backend infrastructure)

### Frontend Setup

```powershell
cd apps/web
npm install
npm run dev
```

Open:

http://localhost:3000

### Backend Setup

The backend is planned with FastAPI. Setup instructions will be added when its initial implementation is committed.

### Environment Variables

Never commit real credentials or API keys.

Use `.env.example` as a template and maintain local secrets in ignored `.env` files.

## Development Principles

1. Build features incrementally.
2. Keep frontend, backend and monitoring responsibilities separate.
3. Prefer reusable components and shared services.
4. Validate and sanitize external website content.
5. Never expose secrets in source code.
6. Use AI only where it adds measurable value.
7. Test important functionality before merging.
8. Document important architectural decisions.

## Security

Website monitoring introduces risks such as Server-Side Request Forgery (SSRF), malicious page content and credential exposure.

Security must be considered throughout development.

Read [SECURITY.md](SECURITY.md) before contributing.

## Contributing

We welcome contributions from the project team.

Before starting work:

1. Read `README.md`.
2. Read `AGENTS.md`.
3. Understand the relevant part of the architecture.
4. Create a separate Git branch for your task.
5. Test your changes.
6. Submit a pull request for review.

Do not push directly to the main branch unless authorized by the team.

## Project Status

Radar is currently in its early development stage.

The initial frontend foundation and dashboard UI are being developed. Backend services, database integration, website monitoring and notification workflows are planned next.

## Product Vision

**Don't keep checking. Let Radar watch.**
