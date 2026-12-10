<script setup lang="ts">
// ADDED: the page gives only the provider tag ("Tool transport"); its imports and <slot />.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8630, /transports prefix = LangGraphAgent to sample_agent
       (Deep Agent with CopilotKitMiddleware), with the page's runtime option generativeUI: true (server.deepagents.ts). -->
  <CopilotKitProvider runtime-url="http://localhost:8630/transports/api/copilotkit" :generativeUI="{ ui: standardUI }">
    <slot />
  </CopilotKitProvider>
</template>
