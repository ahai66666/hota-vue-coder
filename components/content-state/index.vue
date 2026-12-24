<script setup lang="ts">
import { computed, inject } from 'vue'

defineOptions({ name: 'ContentState' })

interface Props {
  state?: 'initial' | 'loading' | 'empty' | 'filtered' | 'error' | 'forbidden'
  message?: string
  description?: string
  actionLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  state: 'empty',
  message: '',
  description: '',
  actionLabel: '',
})

const emit = defineEmits<{
  action: []
}>()

interface HotaLabels {
  noData?: string
  stateError?: string
  stateFiltered?: string
  stateForbidden?: string
  stateInitial?: string
  stateLoading?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})

const defaultMessage = computed(() => {
  const map: Record<string, string> = {
    initial: hotaLabels.stateInitial ?? '开始使用',
    loading: hotaLabels.stateLoading ?? '正在加载',
    empty: hotaLabels.noData ?? '暂无数据',
    filtered: hotaLabels.stateFiltered ?? '没有符合条件的结果',
    error: hotaLabels.stateError ?? '加载失败，请重试',
    forbidden: hotaLabels.stateForbidden ?? '暂无查看权限',
  }
  return map[props.state] || hotaLabels.noData || '暂无数据'
})
</script>

<template>
  <div
    class="hota-state"
    :role="state === 'error' ? 'alert' : 'status'"
    :aria-busy="state === 'loading' ? 'true' : undefined"
  >
    <span v-if="state === 'loading'" class="hota-state__spinner" aria-hidden="true"></span>
    <p class="hota-state__message">{{ message || defaultMessage }}</p>
    <p v-if="description" class="hota-state__description">{{ description }}</p>
    <button
      v-if="actionLabel && state !== 'loading'"
      type="button"
      class="hota-state__action"
      @click="emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>

<style>
.hota-state {
  min-height: 10rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-inline);
  padding: var(--spacing-inset);
  text-align: center;
  color: var(--on-surface-variant);
}
.hota-state__message {
  margin: 0;
  font: var(--font-body-2);
}
.hota-state__description {
  margin: 0;
  max-width: 34rem;
  font: var(--font-body-1);
}
.hota-state__action {
  border: none;
  background: transparent;
  color: var(--interactive-link);
  font: var(--font-body-2);
  cursor: pointer;
  padding: var(--spacing-1) var(--spacing-2);
}
.hota-state__action:focus-visible {
  outline: var(--outline-width-focus) solid var(--focus-ring);
  outline-offset: var(--outline-offset-gap);
}
.hota-state__spinner {
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid var(--outline-variant);
  border-top-color: var(--primary);
  border-radius: var(--radius-full);
  animation: hota-state-spin 0.8s linear infinite;
}
@keyframes hota-state-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .hota-state__spinner {
    animation: none;
  }
}
</style>
