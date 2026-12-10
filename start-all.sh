#!/usr/bin/env bash
# HARNESS: starts Deep Agents (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8641 LangGraph API server (`langgraph dev`, backend/langgraph.json): one graph per Deep Agent
#   8640 runtime (my-copilot-app/server.deepagents.ts; doc: 8200), one runtime per path prefix, LangGraphAgents to 8641
#   8645 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5230 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run langgraph dev --port 8641 --no-browser > ../logs/backend-8641.log 2>&1) &
cd my-copilot-app
(PORT=8640 npx tsx server.deepagents.ts > ../logs/runtime-8640.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8645 via the doc's PORT override
(PORT=8645 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8645.log 2>&1) &
(npm run dev > ../logs/vite-5230.log 2>&1) &
wait
