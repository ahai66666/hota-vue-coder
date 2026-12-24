<!-- Lucian UX/UI Prompt #008 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#008 -->
<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'

defineOptions({ name: 'CopyButton' })

interface Props {
  text: string
  label?: string
  copiedLabel?: string
  failedLabel?: string
}

interface HotaLabels {
  copy?: string
  copied?: string
  copyFailed?: string
}

const props = defineProps<Props>()
const labels = inject<HotaLabels>('hotaLabels', {})
const state = ref<'idle' | 'copied' | 'failed'>('idle')
const hint = computed(() => {
  if (state.value === 'copied') return props.copiedLabel ?? labels.copied ?? '已复制'
  if (state.value === 'failed') return props.failedLabel ?? labels.copyFailed ?? '复制失败，请手动复制'
  return props.label ?? labels.copy ?? '复制'
})

let timer: number | undefined
let request = 0

function reset() {
  request++
  window.clearTimeout(timer)
  state.value = 'idle'
}

watch(() => props.text, reset)
onBeforeUnmount(reset)

function fallback(text: string) {
  const focus = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true
  field.style.cssText = 'position:fixed;left:-9999px;top:0'
  document.body.append(field)
  try {
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    if (focus instanceof HTMLElement) focus.focus({ preventScroll: true })
  }
}

async function copy() {
  reset()
  const current = request
  const text = props.text
  let success = false
  try {
    await navigator.clipboard.writeText(text)
    success = true
  } catch {
    if (current !== request) return
    success = fallback(text)
  }
  if (current !== request) return
  state.value = success ? 'copied' : 'failed'
  timer = window.setTimeout(reset, 1800)
}
</script>

<template>
  <button
    type="button"
    class="hota-copy"
    :class="'is-' + state"
    :disabled="!text"
    :title="hint"
    :aria-label="hint"
    @click.stop="copy"
  >
    <svg class="hota-copy__icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
    </svg>
    <svg class="hota-copy__check" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 12.5l4.2 4.2L18.5 8" />
    </svg>
    <span role="status">{{ state === 'idle' ? '' : hint }}</span>
  </button>
</template>

<style scoped>
.hota-copy {
  position: relative;
  display: inline-grid;
  place-items: center;
  vertical-align: middle;
  inline-size: var(--size_level12);
  block-size: var(--size_level12);
  padding: 0;
  border: 0;
  border-radius: var(--radius-action);
  background: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: color var(--motion-duration-fast) var(--motion-ease-standard);
}
.hota-copy:disabled { cursor: default; }
.hota-copy:enabled:hover { color: var(--color-action); background: var(--color-select); }
.hota-copy:focus-visible { outline: var(--outline-width-focus) solid var(--focus-ring); }
.hota-copy svg {
  grid-area: 1 / 1;
  width: var(--size_level8);
  height: var(--size_level8);
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity var(--motion-duration-fast) var(--motion-ease-standard),
    transform var(--motion-duration-base) var(--motion-ease-spring);
}
.hota-copy__check { opacity: 0; transform: scale(.4) rotate(-30deg); }
.hota-copy__check path {
  stroke-width: 2.6;
  stroke-dasharray: 22;
  stroke-dashoffset: 22;
  transition: stroke-dashoffset var(--motion-duration-slow) var(--motion-ease-standard);
}
.is-copied .hota-copy__icon { opacity: 0; transform: scale(.4) rotate(30deg); }
.is-copied .hota-copy__check { opacity: 1; transform: none; color: var(--color-success); }
.is-copied .hota-copy__check path { stroke-dashoffset: 0; }
.hota-copy span {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.hota-copy.is-failed span {
  bottom: 100%;
  right: 0;
  width: max-content;
  height: auto;
  clip-path: none;
  padding: var(--spacing-1);
  background: var(--surface-container);
  color: var(--error);
  font: var(--font-body-1);
}
</style>
