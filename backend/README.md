# backend/

Deep Agents (Python) served by one LangGraph API server: `uv run langgraph dev --port 8621 --no-browser`
(started by `../start-all.sh`). One graph per agent, listed in `langgraph.json`.

| Graph | File | Doc page |
|---|---|---|
| `sample_agent` | `agents/sample_agent.py` | ADDED: the Deep Agents quickstart's agent, for guide pages that give no agent |
| `tool_rendering` | `agents/tool_rendering.py` | Tool Call Rendering |
| `state_rendering` | `agents/state_rendering.py` | State Rendering |
| `shared_state` | `agents/shared_state.py` | Shared State (also Render agent state in your app) |
| `state_streaming` | `agents/state_streaming.py` | State Streaming |
| `interrupt_agent` | `agents/interrupt_agent.py` | HITL Overview, Pausing the Agent for Input, Headless Interrupts |

Key: `backend/.env` (`OPENAI_API_KEY=...`), read through `langgraph.json` `"env"`.
