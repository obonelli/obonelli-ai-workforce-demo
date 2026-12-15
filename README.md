# AI Workforce — commercial demo
Frontend-only Next.js App Router / React / TypeScript prototype. No credentials, AI calls, backend or external data. All events, repositories and test results are fictional. English cyberpunk-inspired UI with six tabs, original SVG pixel avatars and CSS animation. State resets on reload.

## Run
Use Node.js 22. `npm install`, then `npm run dev`. For production check `npm run build` and `npm start`. Import the repository into Vercel using the Next.js preset; no environment variables needed.

## Demo
Launch mission, watch six stages across three fictional projects, select each project and approve or reject its simulated PR. Adjust cost assumptions. Savings = approved baseline hours × hourly rate − approved tasks × (AI cost per task + review hours × hourly rate). Negative savings are possible. No real merge or deployment.

## Production architecture (not implemented)
- Jira webhook receiver with signature/auth validation, event deduplication, ticket eligibility rules and durable queue. Polling fallback if webhooks unavailable.
- Orchestrator with persistent job state, retries, per-repository concurrency locks, timeouts and audit trail. Workers outside Vercel request lifetimes (container jobs or managed durable workflows).
- GitHub App with least-privilege repository permissions; isolated ephemeral checkout pinned to base SHA. Agent uses an LLM with constrained tools to propose a patch. Treat ticket/repository text as untrusted; restrict network, secrets and commands. No production credentials in workers.
- CI executes tests and scans in isolated runners. Failed checks stop the workflow; successful checks permit draft PR creation and reviewer notification. Branch protection and required human approval remain authoritative; no autonomous merge.
- Reporting agent reads authorized structured job metrics, aggregates costs and produces reports. Record actual token, compute, review and rework costs against measured baselines. Dashboard reads authenticated tenant-scoped API; use RBAC, encrypted secrets, retention controls and observability.
- Pilot on one sandbox repository with low-risk tasks and acceptance criteria. Measure correctness, review effort, cycle time and total cost before expanding. No guaranteed 5–10x improvement.
