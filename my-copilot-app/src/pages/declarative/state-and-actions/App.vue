<script setup lang="ts">
// ADDED: the page gives no provider; the one from Catalogs (`:generativeUI="{ ui: shopUI }"`), with <slot />.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { shopUI } from "./shop-ui";
</script>

<template>
  <!-- CHANGED: harness runtime 8640, /state-and-actions prefix = LangGraphAgent to sample_agent (Deep Agent with CopilotKitMiddleware). -->
  <CopilotKitProvider runtime-url="http://localhost:8640/state-and-actions/api/copilotkit" :generativeUI="{ ui: shopUI }">
    <slot />
  </CopilotKitProvider>
</template>
