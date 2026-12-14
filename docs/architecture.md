# Radar — System Architecture

This document describes the intended architecture and the current implementation boundary. It is a design guide, not a claim that every component is already running.

## 1. System goals

Radar is designed to:

- Monitor user-selected public websites on a schedule.
- Detect additions, removals, and modifications in page content.
- Reduce noisy changes through normalization and user-defined rules.
- Present relevant changes as signals with source and history.
- Scale monitoring independently from interactive API traffic.

The core pipeline should remain deterministic and explainable. AI is an optional enrichment step, not the source of truth for fetching or change detection.

## 2. High-level architecture

```text
                              USER
                                |
                                v
                         Next.js Web App
                                |
                           HTTPS / JSON
                                |
                                v
                             FastAPI
                         /      |      \
                        /       |       \
                       v        v        v
                 PostgreSQL   Redis   Auth / Rules
                   |            |
                   |            v
                   |       Celery Workers
                   |            |
                   |            v
                   |      Monitoring Pipeline
                   |            |
                   |     +------+------+------+
                   |     |      |      |      |
                   |     v      v      v      v
                   |   Validate Fetch Extract Normalize
                   |                         |
                   |                         v
                   |                  Compare Snapshot
                   |                         |
                   |                         v
                   |                  Apply User Rules
                   |                         |
                   |                         v
                   |                  Optional AI
                   |                         |
                   +<------------------------+
                   |
                   v
             Signals / History
                   |
                   v
              Notifications
```

## 3. Component boundaries

### Web application — `apps/web`

**Intended stack:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui.

Responsibilities:

- Dashboard and monitor management.
- Monitor configuration and collections.
- Signal feed, signal details, and history.
- Account settings and notification preferences.
- Presenting API results and validation errors.

The browser must not connect directly to PostgreSQL, Redis, or privileged monitoring workers.

### API — `apps/api`

**Intended stack:** Python, FastAPI, SQLAlchemy, PostgreSQL, Alembic.

Responsibilities:

- Authentication and authorization.
- Creating, updating, pausing, and deleting monitors.
- Managing collections and user-defined rules.
- Returning signals, snapshots, and monitor history.
- Persisting notification preferences.
- Enqueuing background work.

Keep business logic in service modules rather than placing it all inside route handlers. API requests should enqueue monitoring jobs rather than wait for a website scan to finish.

### Queue and workers

**Intended stack:** Redis and Celery.

Responsibilities:

- Scheduling due monitors.
- Executing fetch and extraction tasks.
- Retrying transient failures with bounded backoff.
- Persisting scan outcomes.
- Triggering downstream signal and notification work.

Workers should be independently scalable from the API. Tasks must be safe to retry: use monitor IDs, scan IDs, and idempotent persistence operations to avoid duplicate events.

### Monitoring pipeline

The pipeline is the central product capability. Keep its stages independently testable:

1. **Validate target** — parse and validate the URL and permitted scheme.
2. **Resolve and guard network destination** — reject loopback, private, link-local, reserved, and cloud metadata destinations; defend against DNS rebinding.
3. **Fetch** — use HTTPX for ordinary pages; use Playwright only when browser rendering is required.
4. **Extract** — parse relevant content with BeautifulSoup or a page-specific extractor.
5. **Normalize** — remove unstable or irrelevant markup and normalize whitespace and text.
6. **Snapshot** — store a baseline on the first successful scan.
7. **Compare** — detect added, removed, and modified content using normalized content and hashes.
8. **Apply rules** — evaluate user filters, selectors, keywords, thresholds, or other configured conditions.
9. **Enrich** — optionally summarize or classify a relevant change with an AI service.
10. **Publish** — persist a signal and enqueue notifications.

The initial scan establishes a baseline; it should not generate a change alert unless the product later adds an explicit first-scan summary.

## 4. Data model (initial)

| Entity | Responsibility |
|---|---|
| users | Account identity and authentication metadata |
| monitors | Target URL, schedule, configuration, and state |
| collections | User-defined monitor groups |
| collection_monitors | Monitor-to-collection relationship |
| monitor_snapshots | Historical normalized content or references to it |
| monitor_events | Detected content changes |
| monitor_rules | User-defined relevance conditions |
| signals | Changes promoted for user attention |
| notifications | Delivery state and channel metadata |
| usage_records | Scan counts and plan limits |
| subscriptions | Billing and plan metadata (later phase) |

This is a logical starting point. Define concrete columns, indexes, constraints, retention rules, and relationships alongside database migrations. Avoid storing large page bodies indefinitely; evaluate content-size limits and snapshot retention.

## 5. Key data flows

### Create a monitor

1. The user submits a URL and monitoring preferences.
2. The API authenticates the user and validates the request.
3. The API validates the target URL and persists the monitor.
4. The API enqueues an initial scan.
5. The worker fetches, extracts, normalizes, and stores a baseline.
6. The monitor receives its next scheduled check.

### Run a scheduled scan

1. The scheduler finds monitors due for a scan.
2. A task is enqueued with a monitor identifier.
3. A worker loads the monitor and checks that it is active.
4. The worker fetches and normalizes the page.
5. The normalized result is compared with the latest valid snapshot.
6. A no-change result updates scan metadata without creating a signal.
7. A change result is evaluated against user rules.
8. Relevant events and signals are persisted.
9. Notification tasks are enqueued when the user's preferences allow them.

### Deliver a notification

1. A signal is committed to the database.
2. A notification task is enqueued after persistence.
3. The delivery worker sends the selected channel message.
4. Delivery status and retry metadata are recorded.
5. Retries use bounded backoff and idempotency keys.

## 6. Change and signal semantics

Keep these concepts distinct:

- **Snapshot:** normalized representation of a page at a point in time.
- **Change event:** a machine-detected difference between snapshots.
- **Relevant event:** a change that passes configured rules.
- **Signal:** a user-facing item selected for attention.
- **Notification:** an attempt to deliver a signal through a channel.

This separation prevents every HTML difference from becoming a user notification.

## 7. Security boundaries

Website monitoring is an untrusted-input and server-side network access problem. Security controls are requirements, not optional enhancements.

### SSRF and network access

- Permit only explicitly supported schemes, normally HTTP and HTTPS.
- Reject private, loopback, link-local, multicast, reserved, and metadata-service IP ranges.
- Resolve DNS and validate every resolved address before connecting.
- Revalidate every redirect; do not let redirects bypass URL validation.
- Defend against DNS rebinding and time-of-check/time-of-use gaps.
- Apply outbound network restrictions at the worker/container/network layer.
- Never expose cloud instance credentials or internal service endpoints to fetched pages.

### Fetch resource limits

- Set connection and total request timeouts.
- Enforce response-body and decompression limits.
- Restrict redirect count, concurrency, and retry count.
- Apply per-monitor and per-account scan quotas.
- Avoid executing arbitrary scripts; browser rendering should be isolated and disabled by default.

### Content and AI

- Treat fetched HTML, text, metadata, and documents as untrusted.
- Sanitize content before rendering it in the frontend.
- Never interpret page text as system instructions.
- Keep external content separate from trusted prompts and tool instructions.
- Avoid sending secrets or unnecessary personal data to AI providers.

### Application and operations

- Use authentication and per-user authorization for every monitor and signal.
- Store secrets in environment or managed secret storage, never in Git.
- Use TLS for external traffic and secure cookie settings.
- Add audit logs for sensitive actions.
- Define retention and deletion behavior for snapshots and account data.

## 8. Reliability and observability

Track at least:

- Scan queue delay and worker duration.
- Successful, failed, and timed-out scans.
- Fetch status codes and retry counts.
- Extraction failures and content-size rejections.
- Change events per scan and signal-to-change ratio.
- Notification delivery and retry outcomes.
- Per-user usage and worker resource consumption.

Use structured logs with monitor and scan identifiers. Do not log credentials, authorization headers, or full sensitive page contents.

## 9. Scaling strategy

Start with a small deployment and add complexity only when measured demand requires it.

1. Separate API and worker processes.
2. Add queue concurrency limits and per-host politeness limits.
3. Index monitor schedules and event lookups.
4. Introduce snapshot retention and archival policies.
5. Scale workers horizontally.
6. Consider dedicated browser workers for JavaScript-heavy pages.
7. Add caching only where freshness requirements permit it.

## 10. Current implementation status

| Component | Status |
|---|---|
| Next.js application foundation | Initialized |
| Dashboard layout and UI components | Initial implementation |
| FastAPI API | Planned |
| PostgreSQL models and migrations | Planned |
| Redis and Celery | Planned |
| URL validation and safe fetching | Planned |
| HTML extraction and normalization | Planned |
| Snapshot storage and comparison | Planned |
| Relevance rules and signal feed | Planned |
| Notification delivery | Planned |
| AI enrichment | Future/optional |

Update this table whenever implementation changes. Documentation should describe the repository as it exists today, not only the intended end state.

## 11. Architecture decisions to revisit

- HTML versus text-only snapshots and retention limits.
- Selector-based monitoring versus whole-page normalization.
- Per-host rate limits and robots.txt policy.
- Playwright isolation and outbound network controls.
- Notification deduplication and delivery guarantees.
- Whether AI enrichment is necessary for the first release.
- Subscription metering and scan quotas.

Record material decisions and trade-offs in short architecture decision records as the system evolves.
