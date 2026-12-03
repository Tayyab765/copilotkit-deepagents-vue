<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8620, /tool-rendering prefix = graph tool_rendering (backend/agents/tool_rendering.py, from the page). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
