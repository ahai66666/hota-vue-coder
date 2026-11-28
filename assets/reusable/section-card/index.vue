<template>
  <section class="hota-section" :aria-label="title || undefined">
    <header v-if="title || $slots.header || $slots.actions" class="hota-section__header">
      <slot name="header"><div><h2 class="hota-section__title">{{ title }}</h2><p v-if="subtitle" class="hota-section__subtitle">{{ subtitle }}</p></div></slot>
      <div v-if="$slots.actions" class="hota-section__actions"><slot name="actions" /></div>
    </header>
    <div v-if="$slots.default" class="hota-section__body"><slot /></div>
    <footer v-if="$slots.footer" class="hota-section__footer"><slot name="footer" /></footer>
  </section>
</template>
<script lang="ts">
export default { name: "SectionCard", props: { title: { type: String, default: "" }, subtitle: { type: String, default: "" } } };
</script>
<style>
.hota-section {
  display: grid;
  gap: var(--spacing-4);
  min-width: 0;
  padding: var(--spacing-4);
  background: var(--gray-0);
  color: var(--on-surface);
  border-radius: var(--radius-container);
  box-shadow: var(--shadow-card);
}

.dark .hota-section {
  --on-surface: var(--gray-90);
  --on-surface-variant: var(--gray-50);
}

.hota-section__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-gutter);
}

.hota-section__title { margin: 0; color: var(--on-surface); font: var(--font-headline-3); }
.hota-section__subtitle { margin: var(--spacing-1) 0 0; color: var(--on-surface-variant); font: var(--font-body-1); }
.hota-section__body { min-width: 0; }
.hota-section__actions { display: flex; align-items: center; flex-wrap: wrap; gap: var(--spacing-inline); margin-inline-start: auto; }
</style>
