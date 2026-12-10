// HARNESS: path -> page root for the one Vite app (src/App.vue renders it; src/pages/HomeApp.vue lists it).
// A page whose import is broken only breaks its own route.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/QuickstartApp.vue";
import HomeApp from "./pages/HomeApp.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
export const routes: Record<string, unknown> = {
  "/": HomeApp, // HARNESS: harness home (sidebar of every page); the quickstart is /quickstart
  "/quickstart": QuickstartApp,
  // chat pages
  "/prebuilt-components": page(() => import("./pages/PrebuiltComponentsApp.vue")),
  "/slots": page(() => import("./pages/SlotsApp.vue")),
  "/headless-ui": page(() => import("./pages/HeadlessUiApp.vue")),
  "/threads-drawer": page(() => import("./pages/ThreadsDrawerApp.vue")),
  "/headless-threads": page(() => import("./pages/HeadlessThreadsApp.vue")),
  // basics + generative UI pages
  "/frontend-tools": page(() => import("./pages/FrontendToolsApp.vue")),
  "/tool-based": page(() => import("./pages/ToolBasedApp.vue")),
  "/tool-rendering": page(() => import("./pages/ToolRenderingApp.vue")),
  "/state-rendering": page(() => import("./pages/StateRenderingApp.vue")),
  "/mcp-apps": page(() => import("./pages/McpAppsApp.vue")),
  // interactivity pages
  "/shared-state": page(() => import("./pages/SharedStateApp.vue")),
  "/shared-state-rendering": page(() => import("./pages/RenderingInAppApp.vue")),
  "/shared-state-streaming": page(() => import("./pages/StreamingApp.vue")),
  "/shared-state-readonly": page(() => import("./pages/AgentReadonlyApp.vue")),
  "/hitl": page(() => import("./pages/HitlApp.vue")),
  "/use-interrupt": page(() => import("./pages/UseInterruptApp.vue")),
  "/headless-interrupts": page(() => import("./pages/HeadlessInterruptsApp.vue")),
  "/governed-actions": page(() => import("./pages/GovernedActionsApp.vue")),
  "/webmcp": page(() => import("./pages/WebmcpApp.vue")),
  // agent capabilities
  "/subagents": page(() => import("./pages/SubagentsApp.vue")),
  // Declarative generative UI (https://docs.copilotkit.ai/deepagents/generative-ui/components/...): one folder per page in ./pages/declarative/
  "/components": page(() => import("./pages/declarative/components/Page.vue")),
  "/surfaces": page(() => import("./pages/declarative/surfaces/Page.vue")),
  "/catalogs": page(() => import("./pages/declarative/catalogs/Page.vue")),
  "/standard-catalog": page(() => import("./pages/declarative/standard-catalog/Page.vue")),
  "/state-and-actions": page(() => import("./pages/declarative/state-and-actions/Page.vue")),
  "/theming": page(() => import("./pages/declarative/theming/Page.vue")),
  "/transports": page(() => import("./pages/declarative/transports/Page.vue")),
  "/markdown-mode": page(() => import("./pages/declarative/markdown-mode/Page.vue")),
  "/from-a2ui": page(() => import("./pages/declarative/from-a2ui/Page.vue")),
};
