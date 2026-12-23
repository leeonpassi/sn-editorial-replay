# Editorial Replay Live

Review a revised publication order against active articles and required notices.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-editorial-replay/releases/download/live-v1.0.0/x_snc_wf_replay.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Editorial Replay → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Editorial Replay

[![Verify](https://github.com/leeonpassi/sn-editorial-replay/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-editorial-replay/actions/workflows/check.yml)

Compare editorial rankings, protect mandatory advisories and reconstruct decisions from immutable input snapshots.

## Instance integrations

**Version 0.2.1** adds a [native MCP Server Console registration](INTEGRATIONS.md#native-mcp-server-console) for owner-only decision lookups. The scoped ZIP and the instance registration are separate deployment steps. OAuth client validation remains open.

[Integration guide](INTEGRATIONS.md) · [Instance test](instance_test.py) · [Fluent agent and workflow](servicenow/src/fluent/workflow.now.ts)

The **Editorial Replay Verification** workflow delegates to a read-only AI Agent Studio script tool. Authenticated MCP clients can invoke the scoped evaluator at `/api/x_snc_lp_replay/decisions/mcp`. The optional Workflow Data Fabric adapter requires a steward-approved projection. No external warehouse, customer data or secret is packaged.

## Try the decision

Open `/x_snc_lp_replay_workbench.do` on your installed instance. The React page evaluates synthetic inputs locally and keeps ten results in memory. It never approves a run. Use [the sample](sample.json) in the workbench or API.

### Try the workbench

Start with **Buried advisory**. The upgrade advisory moves from fourth to first, displacing Welcome. Select **Lower relevance** and move Welcome down two positions to recover the original relevance score. **Too many required** shows why four mandatory stories cannot fit into three slots.

The recommendation updates immediately. Use **Recent comparisons** to revisit an input or **Advanced** to apply custom JSON. **Save simulation** creates a separate ServiceNow snapshot. It never executes the proposed business action.

This lab adapts the local [YouTube editor](https://github.com/leeonpassi/sn-youtube-newsletter) and [Daily Brief](https://github.com/leeonpassi/sn-daily-brief) ranking patterns. Optional command `node rank.mjs sample.json` sends titles to local Ollama and emits a candidate JSON batch. Paste it into the workbench. The minimum fixture is one labeled source, the maximum is twelve. The 30 test rotations exercise invariants on one fixture, not independently labeled quality data. Editorial flags and labels need a trusted upstream owner.

## Architecture

```mermaid
flowchart LR
  A[React preview] --> B[Browser policy]
  A -->|Manual submission| C[Scoped request]
  C --> D{Enabled?}
  D -->|No| E[Held]
  D -->|Yes| F[Async REST]
  F --> G[Decision API]
  G --> H[(SQLite WAL)]
  I[Reviewer] -->|Replay and digest check| H
  H --> J[Local outbox]
```

The preview runs locally. Save simulation executes the scoped server policy and persists an instance snapshot. The standalone container has a separate ledger. Read [policy](policy.mjs), [ledger and API](service.mjs), [Fluent records](servicenow/src/fluent/workflow.now.ts) and [operations](OPERATIONS.md). The SDK adapter derives from [Change Review](https://github.com/leeonpassi/sn-change-review).

## Local verification

Use Node 24 and Docker Compose v2. Run from the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The API binds to 127.0.0.1:8311. Smoke submits sample-v1 and checks the replay. The named volume survives restart. Use a fresh ID for changed input.

## Build the scoped package

```sh
cd servicenow
npm ci
npm run build
npx --no-install now-sdk pack
```

CI publishes the ZIP under Actions artifacts. To install on an authorized development instance, configure a private SDK alias and run `npx --no-install now-sdk install --auth YOUR_ALIAS` from servicenow. Keep generated Fluent keys under version control. Never commit credentials or build outputs.
