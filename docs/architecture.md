
# Radar — System Architecture

## 1. Overview

Radar is designed as a modular web intelligence platform.

Its primary responsibility is to monitor external websites, detect meaningful changes, evaluate their relevance and deliver useful signals to users.

The system consists of:

1. Frontend application.
2. Backend API.
3. Database.
4. Background processing system.
5. Website fetching and parsing engine.
6. Change detection engine.
7. AI analysis services.
8. Notification system.

The frontend and backend are separate applications.

## 2. High-Level Architecture

```text
                  USER
                    |
                    v
             Next.js Frontend
                    |
                    v
                FastAPI
                    |
          +---------+---------+
          |                   |
          v                   v
      PostgreSQL            Redis
          |                   |
          |                   v
          |             Celery Workers
          |                   |
          |                   v
          |             Monitoring Engine
          |                   |
          |          +--------+--------+
          |          |        |        |
          |          v        v        v
          |        Fetch   Extract   Normalize
          |          |        |        |
          |          +--------+--------+
          |                   |
          |                   v
          |             Change Detection
          |                   |
          |                   v
          |              User Rules
          |                   |
          |                   v
          |              AI Analysis
          |                   |
          +<------------------+
          |
          v
       Signal Feed
          |
          v
     Notifications
```

## 3. Frontend — `apps/web`

Technology:
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

Responsibilities:

- User interface.
- Dashboard.
- Monitor creation and management.
- Collection management.
- Signal feed.
- Signal details.
- Monitor history.
- User settings.
- Authentication interface.

The frontend communicates with the backend through APIs.

It must not directly access the database or perform privileged website-fetching operations.

## 4. Backend — `apps/api`

Technology:
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic

Responsibilities:

- API endpoints.
- Authentication and authorization.
- User and account management.
- Monitor configuration.
- Collection management.
- Signal retrieval.
- Notification preferences.
- Database operations.
- Scheduling background jobs.

Business logic should be separated from API route handlers.

## 5. Monitoring Workers — `workers/monitor`

The monitoring engine is the core of Radar.

It is responsible for checking websites and identifying changes.

### 5.1 URL Validation

Before fetching a website:

- Validate the URL.
- Allow supported schemes.
- Reject internal and private network destinations.
- Protect against SSRF.
- Validate redirects and DNS resolution.

### 5.2 Fetching

Preferred fetching strategy:

1. HTTPX for ordinary HTTP requests.
2. Playwright when JavaScript rendering is necessary.

Fetching must include:

- Request timeouts.
- Response-size limits.
- Error handling.
- Retry policies.
- Restricted network access.

### 5.3 Content Extraction

Use BeautifulSoup to extract relevant HTML content.

Remove irrelevant elements when appropriate, including:

- Scripts.
- Styles.
- Navigation.
- Repeated boilerplate.
- Unnecessary dynamic elements.

The extraction process should preserve meaningful information.

### 5.4 Normalization

Normalize extracted content before comparison.

Possible operations:

- Whitespace normalization.
- HTML cleanup.
- Text extraction.
- Stable ordering.
- Removal of irrelevant dynamic content.

The objective is to reduce false-positive changes.

### 5.5 Snapshot Storage

Store the first successful scan as the baseline snapshot.

The first scan should not produce a change notification.

Subsequent scans should be compared against the latest valid snapshot.

### 5.6 Change Detection

Identify:

- Added content.
- Removed content.
- Modified content.

Use deterministic comparison methods and content hashes where appropriate.

### 5.7 Relevance Evaluation

Apply user-defined rules before producing notifications.

Examples:

- Only notify about jobs mentioning Python.
- Ignore changes outside a product's price section.
- Notify when a price falls below a threshold.
- Track only specific product announcements.

### 5.8 AI Analysis

AI can be used selectively for:

- Summarizing changes.
- Classifying content.
- Extracting structured information.
- Evaluating relevance.

AI should not replace deterministic fetching, validation or comparison.

## 6. Background Processing

Technology:
- Celery.
- Redis.

Responsibilities:

- Schedule monitoring tasks.
- Execute website checks.
- Handle retries.
- Process changes.
- Trigger notifications.

Monitoring should happen asynchronously so that API requests remain responsive.

## 7. Database Design

Initial entities:

| Entity | Purpose |
|---|---|
| users | User accounts and authentication |
| monitors | Website monitoring configurations |
| collections | User-created groups |
| collection_monitors | Many-to-many collection relationships |
| monitor_snapshots | Historical website snapshots |
| monitor_events | Detected changes |
| monitor_rules | User-defined relevance rules |
| notifications | Notification records |
| saved_events | User-saved signals |
| subscriptions | Subscription plans |
| usage_records | Usage tracking |

This is an initial logical model. Exact columns, constraints and relationships will be defined during implementation.

## 8. Monitoring Lifecycle

A typical monitoring lifecycle:

1. User submits a website URL.
2. Backend validates the URL.
3. Monitor configuration is saved.
4. Initial scan is scheduled.
5. Worker fetches the website.
6. Content is extracted and normalized.
7. Baseline snapshot is stored.
8. Future scans are scheduled.
9. New content is compared with the previous snapshot.
10. Changes are detected.
11. User rules are applied.
12. AI analysis is performed when useful.
13. Relevant events are stored.
14. Notifications are generated.
15. The frontend displays new signals.

## 9. Signal Lifecycle

A detected change is not automatically a useful signal.

The system should distinguish between:

- Raw change: Any detected difference.
- Relevant change: A difference that passes user rules.
- Signal: A relevant change presented to the user.

Users should be able to:

- View signals.
- Save signals.
- Dismiss signals.
- Review the original source.
- Inspect historical changes.

## 10. Notification System

Initial notification channel:

- Email.

Possible future channels:

- Browser notifications.
- Mobile push notifications.
- Slack.
- Discord.
- Webhooks.

Notifications should avoid repeatedly sending unchanged information.

## 11. Security Architecture

Security must be enforced across the entire system.

Important areas:

- SSRF protection.
- DNS and redirect validation.
- Network isolation.
- Input validation.
- Authentication and authorization.
- Secure secret management.
- AI prompt-injection protection.
- Content sanitization.
- Rate limiting.
- Resource limits.
- Data retention.

See `SECURITY.md` for detailed requirements.

## 12. Scalability Considerations

The architecture should support future growth through:

- Independent background workers.
- Queue-based processing.
- Configurable monitoring frequency.
- Caching and content hashing.
- Database indexing.
- Snapshot retention policies.
- Per-user usage limits.
- Selective AI processing.

Avoid introducing unnecessary infrastructure before actual scale requires it.

## 13. Future Architecture Improvements

Potential future additions:

- Advanced relevance engine.
- More notification integrations.
- Distributed worker execution.
- Subscription and billing system.
- Advanced analytics.
- Browser automation improvements.
- Monitoring templates and integrations.

These should be introduced incrementally based on user demand and technical requirements.

## 14. Current Implementation Status

| Component | Status |
|---|---|
| Next.js application | Initialized |
| Tailwind CSS | Configured |
| shadcn/ui | Initialized |
| Dashboard layout | Initial UI implemented |
| Sidebar and topbar | Initial UI implemented |
| Dashboard overview | Initial UI implemented |
| FastAPI backend | Planned |
| PostgreSQL integration | Planned |
| Redis and Celery | Planned |
| Monitoring engine | Planned |
| Change detection | Planned |
| AI analysis | Planned |
| Email notifications | Planned |

This document should be updated as implementation progresses.
