// HARNESS: the Vue quickstart's server.ts (createCopilotNodeListener) with LangGraphAgents in place of BuiltInAgent.
// The Vue Deep Agents pages give Python agents but never show how the Vue runtime reaches them (no runtime wiring
// on any page), so each agent is a LangGraphAgent to its graph on the LangGraph API server (backend/langgraph.json).
// One CopilotRuntime per path prefix, each registering the agent ids its page uses:
//   /api/copilotkit            -> sample_agent (ADDED: the Deep Agents quickstart's agent; pages that give no agent)
//   /<page>/api/copilotkit     -> that page's own graph
// Port 8640 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

// CHANGED: the LangGraph API server (`langgraph dev`) on 8641 (doc: 8123 / 8000).
const LANGGRAPH_URL = process.env.LANGGRAPH_DEPLOYMENT_URL ?? "http://localhost:8641";
export const graph = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: LANGGRAPH_URL, graphId, langsmithApiKey: "" });

// prefix -> graph id, plus the agent ids the page's Vue code uses (CopilotChat uses "default").
const RUNTIMES: Record<string, { graphId: string; ids: string[] }> = {
  "": { graphId: "sample_agent", ids: ["default"] },
  // genui pages
  "/tool-rendering": { graphId: "tool_rendering", ids: ["default"] },
  "/state-rendering": { graphId: "state_rendering", ids: ["default", "researcher"] }, // page's agentId "researcher"
  "/mcp-apps": { graphId: "sample_agent", ids: ["default"] }, // the page gives no agent
  // interact pages
  "/shared-state": { graphId: "shared_state", ids: ["default", "workspace"] }, // page's agentId "workspace"
  "/shared-state-streaming": { graphId: "state_streaming", ids: ["default", "writer"] }, // page's agentId "writer"
  "/hitl": { graphId: "interrupt_agent", ids: ["default"] },
  "/use-interrupt": { graphId: "interrupt_agent", ids: ["default", "gen-ui-interrupt"] }, // page's agentId
  "/headless-interrupts": { graphId: "interrupt_agent", ids: ["default", "interrupt-headless"] }, // page's agentId
  "/subagents": { graphId: "sample_agent", ids: ["default"] }, // the page gives no code for Deep Agents
  // Declarative generative UI pages (/deepagents/generative-ui/components/...). Their Vue tabs set up a BuiltInAgent
  // (Components and surfaces, step 2); the page's own path for an existing setup is "Do step 3 only ... For a LangChain
  // Python agent, add CopilotKitMiddleware": sample_agent is the Deep Agents quickstart agent with that middleware.
  "/components": { graphId: "sample_agent", ids: ["default"] },
  "/surfaces": { graphId: "sample_agent", ids: ["default"] },
  "/catalogs": { graphId: "sample_agent", ids: ["default"] },
  "/standard-catalog": { graphId: "sample_agent", ids: ["default"] },
  "/state-and-actions": { graphId: "sample_agent", ids: ["default"] },
  "/theming": { graphId: "sample_agent", ids: ["default"] },
  "/transports": { graphId: "sample_agent", ids: ["default"] },
  "/markdown-mode": { graphId: "sample_agent", ids: ["default"] },
  "/from-a2ui": { graphId: "sample_agent", ids: ["default"] },
};

const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the sample_agent LangGraphAgent stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // HARNESS: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

// doc (Transports, "Tool transport"): `generativeUI: true` on the CopilotRuntime, verbatim (the doc's
// app/api/copilotkit/route.ts is a Next.js file; this harness's runtime is this Node server).
RUNTIME_OPTIONS["/transports"] = { generativeUI: true };

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, { graphId, ids }]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: new CopilotRuntime({
        ...RUNTIME_OPTIONS[prefix],
        agents: Object.fromEntries(ids.map((id) => [id, graph(graphId)])),
      }),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8640);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
