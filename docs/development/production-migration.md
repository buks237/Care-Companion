# Production migration — initial baseline

Baseline: `9d14f4d88de3489f42819608a90fb90e58c025cb` (31 July 2026).
Specification: Care Companion v1.0, Chapters 24, 27, 29, 44–45.

The baseline is a React/Vite frontend mock with browser-local state, simulated identity, document lifecycle and Bossy responses. It is not safe for live care records. The repository is public; use synthetic fixtures only, review existing examples for personal data, and resolve any exposure before onboarding real clients. Do not add secrets or live care records to source control.

## First slice
- Extract legacy document identity/version helpers without changing their behaviour, so regression tests can run independently of React.
- Add dependency-free Node tests for legacy key generation. These are characterisation tests, not proof of production authorisation or acknowledgement integrity.
- Keep the existing UI and workflow unchanged. The legacy module is temporary; new production code must use immutable server-issued IDs. Name-derived keys can collide and legacy acknowledgement state is not valid evidence.

## Verification
Run `npm test` with Node 22 or newer, then `npm ci` and `npm run build` in a dependency-enabled environment. Complete desktop/mobile journey smoke checks for each role before merging. No live-data use or production deployment is authorised by this change.

## Next dependency gates
1. Establish route/layout seams and explicit mock adapters; baseline build and role journey tests.
2. Add the server and PostgreSQL migration foundation; implement real identity, membership, permission and assignment checks before accepting protected data.
3. Replace browser authority domain by domain: staff/clients, library, uploads/approvals, acknowledgements, notifications, audit/settings.
4. Implement and evaluate Active-only Bossy retrieval and exact-version citations before enabling real guidance.
5. Complete security/privacy review, recovery tests and pilot gates before live deployment.
