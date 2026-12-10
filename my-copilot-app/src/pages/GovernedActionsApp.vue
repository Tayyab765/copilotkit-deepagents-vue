<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "../components/interact/governed/GovernedActionApproval.vue"; // HARNESS: path (doc: ./components/)
import GovernedActionTool from "../components/interact/governed/GovernedActionTool.vue"; // HARNESS: path (doc: ./components/)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8640 (doc: /api/copilotkit). The page shows no agent: "default" = sample_agent (Deep Agents quickstart agent, langgraph dev 8641) -->
  <CopilotKitProvider runtime-url="http://localhost:8640/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
