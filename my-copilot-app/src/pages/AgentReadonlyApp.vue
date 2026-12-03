<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "../components/interact/readonly/WorkspaceContext.vue"; // HARNESS: path (doc: ./components/WorkspaceContext.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8620 (doc: /api/copilotkit). The page shows no backend: "default" = sample_agent (Deep Agents quickstart agent, langgraph dev 8621) -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
