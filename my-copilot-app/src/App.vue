<script setup lang="ts">
// HARNESS: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue). Routes: ./routes.ts.
import { routes } from "./routes";
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? routes["/"];
</script>
<template><component :is="Root" /></template>
