#!/usr/bin/env bash
# HARNESS: starts Deep Agents (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8621 LangGraph API server (`langgraph dev`, backend/langgraph.json): one graph per Deep Agent
#   8620 runtime (my-copilot-app/server.deepagents.ts; doc: 8200), one runtime per path prefix, LangGraphAgents to 8621
#   8625 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5220 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run langgraph dev --port 8621 --no-browser > ../logs/backend-8621.log 2>&1) &
cd my-copilot-app
(PORT=8620 npx tsx server.deepagents.ts > ../logs/runtime-8620.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8625 via the doc's PORT override
(PORT=8625 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8625.log 2>&1) &
(npm run dev > ../logs/vite-5220.log 2>&1) &
wait
