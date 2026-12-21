<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "./components/StreamingDocument.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8640, /shared-state-streaming prefix = graph state_streaming (backend/agents/state_streaming.py, from the page). -->
  <CopilotKitProvider runtime-url="http://localhost:8640/shared-state-streaming/api/copilotkit">
    <StreamingDocument />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
