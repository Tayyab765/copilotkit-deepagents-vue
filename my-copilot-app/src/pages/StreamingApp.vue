<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "../components/interact/streaming/StreamingDocument.vue"; // HARNESS: path (doc: ./components/StreamingDocument.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8620 /shared-state-streaming (doc: /api/copilotkit), graph state_streaming (backend/agents/state_streaming.py, from the page) -->
  <CopilotKitProvider runtime-url="http://localhost:8620/shared-state-streaming/api/copilotkit">
    <StreamingDocument />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
