<template>
  <div class="hota-field" :class="{ 'is-error': error }">
    <label class="hota-field__label" :for="forId">
      <span v-if="required" class="hota-field__required" aria-hidden="true">*</span>{{ label }}
    </label>
    <slot :input-id="forId" :error-id="error ? forId + '-error' : undefined" :invalid="Boolean(error)" />
    <p v-if="error" :id="forId + '-error'" class="hota-field__error" role="alert">{{ error }}</p>
    <p v-else-if="help" class="hota-field__help">{{ help }}</p>
  </div>
</template>
<script lang="ts">
export default { name: "FormField", props: { forId: { type: String, required: true }, label: { type: String, required: true }, required: { type: Boolean, default: false }, error: { type: String, default: "" }, help: { type: String, default: "" } } };
</script>
<style>
.hota-field { display: flex; flex-direction: column; min-width: 0; gap: var(--spacing-2); }
.hota-field__label { align-self: flex-start; font: var(--font-body-2); color: var(--on-surface); }
.hota-field__error { color: var(--error); }
.hota-field__error, .hota-field__help { margin: 0; font: var(--font-body-1); }
.hota-field__help { color: var(--on-surface-variant); }
</style>
