<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "../components/interact/readonly/WorkspaceContext.vue"; // HARNESS: path (doc: ./components/WorkspaceContext.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8640 (doc: /api/copilotkit). The page shows no backend: "default" = sample_agent (Deep Agents quickstart agent, langgraph dev 8641) -->
  <CopilotKitProvider runtime-url="http://localhost:8640/api/copilotkit">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
