<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc http://localhost:8200/api/copilotkit (its BuiltInAgent server.ts, step 2). The page's own path for an existing setup
       ("Already have CopilotKit running? Do step 3 only ... For a LangChain Python agent, add CopilotKitMiddleware") is used instead:
       harness runtime 8640, /components prefix = LangGraphAgent to sample_agent (backend/agents/sample_agent.py, CopilotKitMiddleware). -->
  <CopilotKitProvider
    runtime-url="http://localhost:8640/components/api/copilotkit"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
