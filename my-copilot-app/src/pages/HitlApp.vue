<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the HITL overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat from the quickstart.
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue";
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8640 /hitl = graph interrupt_agent (backend/agents/interrupt_agent.py, from the page) -->
  <CopilotKitProvider runtime-url="http://localhost:8640/hitl/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
