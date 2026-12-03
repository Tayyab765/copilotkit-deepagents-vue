<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "./components/MeetingChat.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 /use-interrupt registers the page's agent id -> graph interrupt_agent -->
  <CopilotKitProvider runtime-url="http://localhost:8620/use-interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
