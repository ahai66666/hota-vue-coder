<template>
  <dl
    class="hota-read-only-form"
    :class="{ 'hota-read-only-form--left': labelPosition === 'left' }"
    :style="{ '--read-only-form-label-width': labelWidth }"
  >
    <div v-for="field in fields" :key="field.id" class="hota-read-only-form__field">
      <dt class="hota-read-only-form__label">{{ field.label }}</dt>
      <dd class="hota-read-only-form__value">{{ field.value == null || field.value === "" ? emptyText : field.value }}</dd>
    </div>
  </dl>
</template>

<script lang="ts">
import type { PropType } from "vue";

type ReadOnlyField = {
  id: string;
  label: string;
  value?: string | number | null;
};

export default {
  name: "ReadOnlyForm",
  props: {
    fields: { type: Array as PropType<readonly ReadOnlyField[]>, required: true },
    labelPosition: { type: String, default: "top", validator: (value: string) => value === "top" || value === "left" },
    labelWidth: String,
    emptyText: { type: String, default: "—" },
  },
};
</script>

<style>
.hota-read-only-form {
  --read-only-form-label-width: var(--size_level40);
  display: grid;
  gap: var(--spacing-4);
  margin: 0;
  min-width: 0;
  font: var(--font-body-2);
}

.hota-read-only-form__field {
  display: grid;
  gap: var(--spacing-2);
  min-width: 0;
}

.hota-read-only-form--left .hota-read-only-form__field {
  grid-template-columns: min(var(--read-only-form-label-width), 45%) minmax(0, 1fr);
  align-items: start;
  gap: 0;
}

.hota-read-only-form--left .hota-read-only-form__label {
  padding-inline-end: var(--spacing-2);
}

.hota-read-only-form__label {
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}

.hota-read-only-form__value {
  margin: 0;
  color: var(--color-text-primary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
