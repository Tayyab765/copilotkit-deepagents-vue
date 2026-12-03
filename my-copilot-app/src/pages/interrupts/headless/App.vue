<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "./components/HeadlessInterruptPanel.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 /headless-interrupts registers the page's agent id -> graph interrupt_agent -->
  <CopilotKitProvider runtime-url="http://localhost:8620/headless-interrupts/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
