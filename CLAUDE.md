# Deep Agents (Python) + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Deep Agents (Python) (vue): https://docs.copilotkit.ai/vue/deepagents. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5230**: frontend (Vite)
  - **8640**: Copilot Runtime (my-copilot-app/server.deepagents.ts, one runtime per path prefix)
  - **8641**: Deep Agents server (`langgraph dev`, backend/langgraph.json), one graph per agent
  - **8645**: the Vue quickstart's own server.ts (BuiltInAgent, quickstart route only)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- The doc's ports 5173 / 8200 / 8000 are overridden. The runtime is one CopilotRuntime per path prefix (`/<page>/api/copilotkit`), each a `LangGraphAgent` to a graph on 8641.
- Each Deep Agents page's agent is the doc's Python tab verbatim in `backend/agents/*.py`; pages with no agent code run on `sample_agent` (the Deep Agents quickstart's Python agent: the Vue quickstart only sets up `BuiltInAgent`).
- Env files: `backend/.env` (`OPENAI_API_KEY`), `my-copilot-app/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- The Declarative generative UI pages (Components and surfaces and its sub-pages) are in the Deep Agents sidebar (`/deepagents/generative-ui/components/...`) with a Vue tab, not under /vue/deepagents: full-URL `docPath`, `sidebarRoot: deepagents`, routes in `my-copilot-app/src/pages/declarative/`, all on `sample_agent` (the page's own path for an existing setup: add `CopilotKitMiddleware`).
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
