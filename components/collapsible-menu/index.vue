<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'CollapsibleMenu' })

interface Props {
  label: string
  modelValue?: boolean
  controls?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const contentId = useId()
const localExpanded = ref(false)
const expanded = computed(() => props.modelValue ?? localExpanded.value)

function toggle() {
  const next = !expanded.value
  localExpanded.value = next
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="hota-collapsible-menu">
    <button
      type="button"
      class="hota-collapsible-menu__trigger"
      :aria-expanded="expanded"
      :aria-controls="controls || contentId"
      @click="toggle"
    >
      <span>{{ label }}</span>
      <Icon class="hota-collapsible-menu__arrow" name="chevron-down" size="1rem" aria-hidden="true" />
    </button>
    <div v-if="!controls" v-show="expanded" :id="contentId" class="hota-collapsible-menu__content">
      <slot />
    </div>
  </div>
</template>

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
  transition: transform var(--motion-duration-fast) var(--motion-ease-standard);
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
