<script setup lang="ts">
// HARNESS: harness home, not a doc page. A sidebar of every tested page (labels, groups and statuses from
// ../../../assignment.json, routes from ../routes.ts) and the selected page's demo in a frame. Each demo route
// itself stays full-screen, which is what the recorder films.
import { computed, onMounted, ref } from "vue";
import assignment from "../../../assignment.json";
import { routes } from "../routes";

type Row = { id: string; label: string; group: string | null; docPath: string; status: string; excluded?: boolean };
const docUrl = (p: Row) => (/^https?:\/\//.test(p.docPath) ? p.docPath : assignment.docBase + p.docPath);
const routeOf = (p: Row) => (p.id === "quickstart" ? "/quickstart" : `/${p.id}`);

const pages = (assignment.pages as Row[]).filter((p) => !p.excluded && routes[routeOf(p)]);
const groups = computed(() => {
  const out: { name: string; items: Row[] }[] = [];
  for (const p of pages) {
    const name = p.group ?? (p.id === "quickstart" ? "Get started" : "Basics");
    const last = out[out.length - 1];
    if (last && last.name === name) last.items.push(p);
    else out.push({ name, items: [p] });
  }
  return out;
});

const selected = ref<Row>(pages[0]!);
function pick(p: Row) {
  selected.value = p;
  history.replaceState(null, "", `#${p.id}`);
}
onMounted(() => {
  const hit = pages.find((p) => p.id === location.hash.slice(1));
  if (hit) selected.value = hit;
});
</script>

<template>
  <div class="home">
    <aside class="side">
      <header class="brand">
        <strong>{{ assignment.framework }} + Vue</strong>
        <span>{{ pages.length }} pages</span>
      </header>
      <nav>
        <section v-for="g in groups" :key="g.name">
          <h4>{{ g.name }}</h4>
          <button
            v-for="p in g.items"
            :key="p.id"
            :class="{ on: p.id === selected.id }"
            @click="pick(p)"
          >
            <span class="st">{{ p.status }}</span>{{ p.label }}
          </button>
        </section>
      </nav>
    </aside>
    <main class="main">
      <div class="bar">
        <span class="st">{{ selected.status }}</span>
        <strong>{{ selected.label }}</strong>
        <a :href="routeOf(selected)" target="_blank">Open full page ↗</a>
        <a :href="docUrl(selected)" target="_blank">Docs ↗</a>
      </div>
      <iframe :key="selected.id" :src="routeOf(selected)" :title="selected.label" />
    </main>
  </div>
</template>

<style scoped>
.home { display: grid; grid-template-columns: 280px 1fr; height: 100vh; font-family: system-ui, sans-serif; }
.side { border-right: 1px solid #e5e7eb; overflow-y: auto; background: #fafafa; }
.brand { display: flex; flex-direction: column; gap: 2px; padding: 16px; border-bottom: 1px solid #e5e7eb; }
.brand span { color: #6b7280; font-size: 12px; }
nav { padding: 8px; }
h4 { margin: 14px 8px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #6b7280; }
nav button { display: flex; gap: 8px; width: 100%; padding: 6px 8px; border: 0; border-radius: 6px; background: none; text-align: left; font-size: 14px; cursor: pointer; }
nav button:hover { background: #f0f0f0; }
nav button.on { background: #e8e8ff; font-weight: 600; }
.st { width: 1.2em; flex: none; }
.main { display: flex; flex-direction: column; min-width: 0; }
.bar { display: flex; align-items: center; gap: 14px; padding: 10px 16px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
.bar a { color: #4f46e5; text-decoration: none; }
.bar a:first-of-type { margin-left: auto; }
iframe { flex: 1; width: 100%; border: 0; }
</style>
