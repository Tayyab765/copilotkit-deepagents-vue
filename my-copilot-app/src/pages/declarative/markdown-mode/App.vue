<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8640, /markdown-mode prefix = LangGraphAgent to sample_agent (Deep Agent with CopilotKitMiddleware). -->
  <CopilotKitProvider runtime-url="http://localhost:8640/markdown-mode/api/copilotkit" :generativeUI="{ ui: standardUI, transport: 'markdown' }">
    <slot />
  </CopilotKitProvider>
</template>
