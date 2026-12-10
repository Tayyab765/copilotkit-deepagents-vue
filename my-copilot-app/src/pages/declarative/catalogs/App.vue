<script setup lang="ts">
// ADDED: the page gives only the provider tag; its imports and <slot />.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { shopUI } from "./shop-ui";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8630, /catalogs prefix = LangGraphAgent to sample_agent (Deep Agent with CopilotKitMiddleware). -->
  <CopilotKitProvider runtime-url="http://localhost:8630/catalogs/api/copilotkit" :generativeUI="{ ui: shopUI }">
    <slot />
  </CopilotKitProvider>
</template>
