<template>
  <el-tag type="info" effect="light" size="small" disable-transitions class="hota-closable-tag">
    <span class="hota-closable-tag__label">{{ label }}</span>
    <button v-if="!disabled" type="button" class="hota-closable-tag__close"
      :aria-label="(hotaLabels.remove ?? '移除') + label" @click.stop="$emit('close', $event)">
      <Icon name="x" size="var(--size_level6)" aria-hidden="true" />
    </button>
  </el-tag>
</template>

<script lang="ts">
import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "ClosableTag",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { Icon },
  props: {
    label: { type: String, required: true },
    disabled: Boolean,
  },
  emits: ["close"],
};
</script>

<style>
.el-tag.hota-closable-tag {
  block-size: var(--size_level14);
  min-inline-size: 0;
  max-inline-size: 100%;
  font: var(--font-body-2);
  color: var(--color-text-primary);
}

.hota-closable-tag .el-tag__content {
  min-inline-size: 0;
  gap: var(--spacing-0-5);
}

.hota-closable-tag__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hota-closable-tag__close {
  display: inline-grid;
  place-items: center;
  flex: none;
  inline-size: var(--size_level7);
  block-size: var(--size_level7);
  padding: 0;
  border: 0;
  border-radius: var(--radius-base);
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.hota-closable-tag__close:focus-visible {
  outline: var(--outline-width-focus) solid var(--focus-ring);
  outline-offset: var(--outline-offset-gap);
}
</style>
