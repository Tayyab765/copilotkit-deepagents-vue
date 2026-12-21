# Findings: CopilotKit docs, Deep Agents (Python) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/deepagents (Vue 3 + Vite frontend, Deep Agents Python backend), found by following each page verbatim in this harness. Page statuses come from the team's QA status document (`team-testing-doc.docx`, Deep Agents › Guides (Vue), LangGraph.python column; Quickstarts › Vue). The document gives no reason for most failing rows, so each entry below quotes what the page itself shows.
Stack: @copilotkit/vue 1.91.0, @copilotkit/runtime 1.91.0 (npm latest), @ag-ui/client 1.0.5, vue 3.5.47, vite 8.4.1; deepagents 0.7.44, copilotkit 0.1.97, langgraph 1.2.25, langchain-openai 1.8.5, langgraph-cli (inmem); Node 24.21.0, npm 12.2.0; Microsoft Windows 11 Home. Docs: https://docs.copilotkit.ai/vue/deepagents (snapshot 2026-12-03); the Declarative pages (Deep Agents sidebar, Vue tab): https://docs.copilotkit.ai/deepagents/generative-ui/components (read 2026-12-08).

## Dev blockers

### [State Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/state-rendering)
**#1 The Vue panel reads state the page's Deep Agent never writes; the Deep Agents UI step is React.**
- **Doc:** banner "Not available for Langchain DeepAgents yet."; the Vue `ResearchProgress.vue` reads `type ResearchState = { status?: string; draft?: string; completed?: number; total?: number }` from agent `researcher`; the Deep Agents step's `agent.py` streams only `searches` (`StateItem(state_key="searches", ...)`), and its "Render the state in the UI" code is `app/page.tsx` with `useAgent` from `@copilotkit/react-core/v2`.
- **Result:** with the page's prompt ("write a report") the agent finishes and streams `searches`, but the panel stays at "Idle" with the progress bar at 0/1 and no draft; the report appears only in the chat (2 of 2 runs, 2026-12-21, @copilotkit/vue 1.93.1). The page has no Vue code for `searches`. React snippet kept in `my-copilot-app/doc-verbatim/state-rendering.page.tsx.txt`.

### [Render agent state in your app](https://docs.copilotkit.ai/vue/deepagents/shared-state/rendering-in-app)
**#2 No agent on the page writes the items the canvas renders.**
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas without a page reload." The page shows only the Vue canvas (`items: { id; label; done }[]`); for the agent it links Shared State, whose Deep Agent declares only `language`.
- **Result:** team doc: ❌ Issue. No tool or state field in any agent the page points to writes `items`.

### [State Streaming](https://docs.copilotkit.ai/vue/deepagents/shared-state/streaming)
**#3 The Vue view reads `document`; the page's Deep Agent streams `searches`; the Deep Agents UI step is React.**
- **Doc:** banner "Not available for Langchain DeepAgents yet."; Vue `StreamingDocument.vue` renders `state.document` from agent `writer`; the Deep Agents `agent.py` streams `searches` (`report_research_progress`), and its UI step is `app/page.tsx` (`@copilotkit/react-core/v2`).
- **Result:** with the page's prompt ("draft a short document") the LIVE badge shows, but the text stays at "Waiting for a draft…" during and after the run; the agent streams `searches` and the document appears only in the chat (2 of 2 runs, 2026-12-21, @copilotkit/vue 1.93.1). The only code for `searches` is React. Snippet kept in `my-copilot-app/doc-verbatim/shared-state-streaming.page.tsx.txt`.

### [HITL Overview](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop)
**#4 The Deep Agents frontend step is React only.**
- **Doc:** "Handle the interrupt in your frontend": `app/page.tsx` with `import { useInterrupt } from "@copilotkit/react-core/v2";` and JSX `render`. The Vue `MeetingApproval.vue` on the same page registers a `schedule_meeting` frontend tool; the page's Deep Agent pauses with `interrupt("Before we start, what would you like to call me?")` instead.
- **Result:** team doc: ❌ Issue. A Vue reader has no Vue code for the interrupt the page's agent raises. Snippet kept in `my-copilot-app/doc-verbatim/hitl.page.tsx.txt`.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/useInterrupt)
**#5 MeetingChat waits for a meeting interrupt the page's agent never raises.**
- **Doc:** "Ask the agent to book a call. The picker appears in the chat." `MeetingChat.vue` (agent `gen-ui-interrupt`) reads `{ topic, attendee }` from a `schedule_meeting` interrupt; the page's only agent (`AgentNameMiddleware`) interrupts with the string "Before we start, what would you like to call me?" and has no `schedule_meeting` tool.
- **Result:** team doc: ❌ Issue. The booking flow the page promises has no backend on the page.

### [Headless Interrupts](https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/headless)
**#6 No agent for `interrupt-headless`.**
- **Doc:** "Click **Start**. The agent pauses, and the panel shows **Approve** and **Cancel**." The page gives only the Vue panels (`useInterrupt({ agentId: "interrupt-headless", renderInChat: false })`), no agent and no runtime registration.
- **Result:** team doc: ❌ Issue. **Confirmed by harness:** the id is registered to the useInterrupt page's agent (`backend/agents/interrupt_agent.py`), wiring the reader would have to guess.

### [Sub-agents](https://docs.copilotkit.ai/vue/deepagents/multi-agent/subagents)
**#7 Not available for Deep Agents: the page gives no code.**
- **Doc:** banner "**Not available for Langchain DeepAgents yet.** The code on this page comes from the showcase's `subagents` demo, and Langchain DeepAgents doesn't have it yet." "Setting up sub-agents", "Exposing sub-agents as tools" and "Rendering a live delegation log" have no code blocks.
- **Result:** team doc: ❌ "the page says 'Not available for Langchain DeepAgents yet'". Nothing to build.

## Minor notes

- **#8** [Tool Call Rendering](https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering): `WeatherToolCard.vue` reads `parameters.city`, but the page's Deep Agent tool takes `location` (`def get_weather(location: str)`), so the card heading stays empty; the page also shows the "Not available for Langchain DeepAgents yet" banner.

- **#9** [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components): the Vue tab sets up only a `BuiltInAgent` (step 2); for a Deep Agent the page says only "Do step 3 only ... For a LangChain Python agent, add `CopilotKitMiddleware`". On that setup the step 4 prompt "Compare the Starter, Team, and Enterprise plans in a table" gets a question back ("Which product or service...?", 4 of 4 runs, also on [Transports](https://docs.copilotkit.ai/deepagents/generative-ui/components/transports)); the table renders once the reader answers.
- **#10** [Surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces): `FeaturedProducts.vue` imports `../product`, `../shop-ui` and `./ProductRow.vue`, which the page never shows (`shop-ui` is on the next page, Catalogs); no product source is given, so "show me cheap running shoes" gets "I can't access a product catalog"; with products in the prompt the agent swaps the Featured Products row.
- **#11** [Catalogs](https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs): `ProductCard`'s description says "Copy every value from a product of a tool result", but no page gives that tool; without product data the grid can render with no cards.
- **#12** [State and actions](https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions): two separate `src/shop-ui.ts` snippets (state + `bind`, then `functions` + `events`) for the same `ProductCard` must be merged by hand; `useCartStore` (`./cart-store`) is never shown, the snippets leave out the `z`, `createGenerativeUI` and `ProductCard` imports, and the page's `ProductCard.vue` never renders the bound `inCart`.
- **#13** [Adopt from A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui): the Vue "After" catalog uses `Airport`, `Arrow` and `z` without defining or importing them.
- **#14** [Standard catalog](https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog) / [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components): the Map note says "Run `npm install maplibre-gl`", which installs maplibre-gl 6.22.0 (npm latest), but `@copilotkit/vue` 1.92.0 declares `peerOptional maplibre-gl@"^5.0.0"`, so the install fails with ERESOLVE ("Conflicting peer dependency: maplibre-gl@5.24.1"). Harness: `maplibre-gl@^5.24.1` (CI run of 2026-12-10 failed at npm install on all shards).
