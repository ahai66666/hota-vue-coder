<template><span class="hota-status" :class="'hota-status--' + tone"><span class="hota-status__dot" aria-hidden="true"></span>{{ text }}</span></template>
<script lang="ts">
export default { name: "StatusTag", props: { text: { type: String, required: true }, tone: { type: String, default: "neutral", validator: (value: string) => ["success","warning","error","info","neutral"].includes(value) } } };
</script>
<style>
.hota-status {
  --hota-status-dot-color: var(--on-surface-variant);
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  padding: var(--spacing-0);
  background: transparent;
  color: var(--color-text-primary);
  font: var(--font-body-2);
  white-space: nowrap;
}

.hota-status__dot {
  flex: none;
  width: var(--size_level4);
  height: var(--size_level4);
  border-radius: var(--radius-full);
  background: var(--hota-status-dot-color);
}

.hota-status--success { --hota-status-dot-color: var(--success); }
.hota-status--warning { --hota-status-dot-color: var(--warning); }
.hota-status--error { --hota-status-dot-color: var(--error); }
.hota-status--info { --hota-status-dot-color: var(--info); }
</style>
