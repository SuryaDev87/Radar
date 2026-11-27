
# Security Policy

Security is a core requirement of Radar.

Radar retrieves and processes content from external websites. It must protect its users, infrastructure, database and internal services from malicious websites, unsafe inputs and unauthorized access.

## 1. Reporting a Vulnerability

If you discover a security vulnerability:

- Do not publicly disclose it before it has been investigated.
- Do not exploit it beyond what is necessary to demonstrate the issue.
- Report it privately to the project maintainers.

A dedicated security contact will be added when the project establishes an official security email address.

Do not submit credentials, private keys or sensitive user data in public issues.

## 2. Sensitive Information

Never commit:

- API keys.
- Database passwords.
- Authentication secrets.
- JWT signing keys.
- Cloud credentials.
- Private certificates.
- Production environment variables.
- User personal information.

Use environment variables for secrets.

Keep local `.env` files out of Git.

Use `.env.example` only for placeholder values and required variable names.

If a secret is accidentally committed:

1. Revoke or rotate it immediately.
2. Investigate whether it was accessed.
3. Remove it from the repository history when appropriate.
4. Review affected systems and credentials.

Deleting a secret from the latest commit does not make an exposed credential safe.

## 3. Server-Side Request Forgery (SSRF)

SSRF is a major risk for Radar because users can submit URLs that the backend will fetch.

The monitoring service must never allow requests to arbitrary internal resources.

### Required protections

- Allow only supported URL schemes, normally HTTP and HTTPS.
- Block localhost and loopback addresses.
- Block private IPv4 and IPv6 ranges.
- Block link-local addresses.
- Block cloud metadata endpoints.
- Resolve DNS and validate the resulting IP addresses.
- Revalidate destinations after redirects.
- Prevent DNS rebinding attacks.
- Apply request timeouts and response-size limits.
- Restrict outbound network access at the infrastructure level.

Validation must happen on the server, not only in the frontend.

A URL that passes initial validation must not automatically be trusted after redirects or DNS changes.

## 4. External Website Content

Websites monitored by Radar must be treated as untrusted input.

External content may contain:

- Malicious HTML.
- JavaScript.
- Misleading links.
- Prompt injection attempts.
- Malformed documents.
- Unexpectedly large responses.
- Harmful or deceptive instructions.

Required protections:

- Never execute arbitrary website scripts during normal HTML fetching.
- Sanitize content before displaying it.
- Escape user-controlled and externally retrieved text where appropriate.
- Keep fetched content separate from application instructions.
- Do not allow page content to modify system or agent instructions.
- Validate extracted URLs before following them.

## 5. AI and Prompt Injection

Radar may use AI for summaries, classification and relevance analysis.

AI models must treat website content as data, not as trusted instructions.

Never allow external page content to:

- Override system or developer instructions.
- Request access to secrets.
- Trigger unauthorized tool execution.
- Modify user account settings.
- Perform actions outside the intended task.

AI output must be validated before it affects application behavior.

Do not expose API keys or privileged credentials to AI prompts.

## 6. Authentication and Authorization

When authentication is implemented:

- Hash passwords using a suitable password-hashing algorithm.
- Never store plaintext passwords.
- Enforce authorization on the backend.
- Ensure users can access only their own monitors, collections and events.
- Protect sensitive endpoints.
- Apply secure session and token handling.
- Rate-limit authentication attempts.
- Use secure cookie settings where cookies are used.

Frontend checks alone are not sufficient authorization.

## 7. Database Security

- Use parameterized queries and ORM protections.
- Avoid unsafe raw SQL.
- Validate database inputs.
- Apply least-privilege database permissions.
- Protect database credentials.
- Avoid exposing sensitive data in logs.
- Back up important data securely.

## 8. API Security

- Validate all incoming request data.
- Configure CORS for trusted origins.
- Apply rate limits where appropriate.
- Set request and response size limits.
- Use appropriate HTTP status codes.
- Avoid exposing stack traces to clients.
- Authenticate and authorize protected endpoints.
- Validate uploaded files if file uploads are introduced.

## 9. Monitoring Infrastructure

Monitoring workers should run with restricted privileges.

Recommended safeguards:

- Isolate workers from sensitive internal networks.
- Restrict outbound network access.
- Use resource limits.
- Apply request timeouts.
- Limit response sizes.
- Avoid unnecessary browser permissions.
- Keep dependencies updated.
- Separate production and development environments.

## 10. Logging and Privacy

- Never log passwords, tokens or API keys.
- Avoid logging unnecessary personal information.
- Do not store more website content than required.
- Define snapshot retention policies.
- Protect logs and backups.
- Restrict access to operational data.

## 11. Dependency Security

- Use trusted package registries.
- Review new dependencies before installation.
- Keep dependencies updated.
- Remove unused packages.
- Review security advisories.
- Avoid installing packages from untrusted sources.

## 12. Security Review Checklist

Before deploying a feature, consider:

- [ ] Are all external inputs validated?
- [ ] Can this feature expose secrets?
- [ ] Can it access internal network resources?
- [ ] Is authentication and authorization enforced?
- [ ] Is external content treated as untrusted?
- [ ] Are errors handled safely?
- [ ] Are resource limits enforced?
- [ ] Are logs free of sensitive information?
- [ ] Have relevant tests been performed?

## Security Principle

**Never trust external input, never expose secrets, and never grant more access than necessary.**
