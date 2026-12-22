<template>
  <div class="hota-collapsible-menu">
    <button type="button" class="hota-collapsible-menu__trigger"
      :aria-expanded="expanded" :aria-controls="controls || contentId" @click="toggle">
      <span>{{ label }}</span>
      <Icon class="hota-collapsible-menu__arrow" name="chevron-down" size="1rem" aria-hidden="true" />
    </button>
    <div v-if="!controls" v-show="expanded" :id="contentId" class="hota-collapsible-menu__content">
      <slot />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, ref, useId } from "vue";
import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "CollapsibleMenu",
  components: { Icon },
  props: {
    label: { type: String, required: true },
    modelValue: { type: Boolean, default: undefined },
    controls: String,
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const localExpanded = ref(false);
    const expanded = computed(() => props.modelValue ?? localExpanded.value);
    function toggle() {
      const next = !expanded.value;
      localExpanded.value = next;
      emit("update:modelValue", next);
    }
    return { contentId: useId(), expanded, toggle };
  },
};
</script>

<style>
.hota-collapsible-menu__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  font: var(--font-body-2);
  color: var(--interactive-link);
  cursor: pointer;
  padding: 0;
  border: 0;
  background: transparent;
  white-space: nowrap;
}

.hota-collapsible-menu__trigger:hover {
  color: var(--interactive-link-hover);
}

.hota-collapsible-menu__trigger:focus-visible {
  outline: var(--outline-width-focus) solid var(--focus-ring);
  outline-offset: var(--outline-offset-gap);
}

.hota-collapsible-menu__arrow {
  flex: none;
  transition: transform 160ms ease;
}

.hota-collapsible-menu__trigger[aria-expanded="true"] .hota-collapsible-menu__arrow {
  transform: rotate(180deg);
}

.hota-collapsible-menu__content {
  margin-block-start: var(--spacing-2);
}

@media (prefers-reduced-motion: reduce) {
  .hota-collapsible-menu__arrow {
    transition: none;
  }
}
</style>
