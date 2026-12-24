<!-- Lucian UX/UI Prompt #439 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#439 -->
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'

interface Props {
  loading: boolean
  pageSize?: number
  resetKey?: string | number
}

const props = withDefaults(defineProps<Props>(), { pageSize: 10 })
const placeholders = computed(() => Array.from(
  { length: Math.max(1, props.pageSize) },
  (_, index) => ({ id: 'skeleton-' + index, name: '' }),
))
// ResizeObserver 先测量占位行，再由表格在下一帧确定自动页大小。
// 等待两次布局完成，期间的新查询继续使用同一层骨架。
const settling = ref(false)
const pending = computed(() => props.loading || settling.value)
const revealing = ref(false)
let frame = 0
let timer: ReturnType<typeof setTimeout> | undefined

function cancelTransition() {
  cancelAnimationFrame(frame)
  clearTimeout(timer)
}

watch([() => props.loading, () => props.resetKey], ([busy]) => {
  cancelTransition()
  revealing.value = false
  settling.value = !busy
  if (busy) return
  let remaining = 3
  function settle() {
    if (--remaining > 0) {
      frame = requestAnimationFrame(settle)
      return
    }
    settling.value = false
    revealing.value = true
    timer = setTimeout(() => { revealing.value = false }, 1050)
  }
  frame = requestAnimationFrame(settle)
})
onUnmounted(cancelTransition)
</script>

<template>
  <div class="hota-table-skeleton" :class="{ 'is-loading': pending, 'is-revealing': revealing }" :aria-busy="pending">
    <slot :pending="pending" :placeholders="placeholders" />
  </div>
</template>

<style scoped>
.hota-table-skeleton {
  display: contents;
  --page-bone: color-mix(in srgb, var(--on-surface) 9%, var(--surface-container));
  --page-shine: rgb(255 255 255 / 75%);
  --page-delay: 0s;
}
@media (prefers-color-scheme: dark) {
  .hota-table-skeleton { --page-shine: rgb(255 255 255 / 7%); }
}
.hota-table-skeleton :deep(.el-table__row:nth-child(n+4)) { --page-delay: .12s; }
.hota-table-skeleton :deep(.el-table__row:nth-child(n+8)) { --page-delay: .22s; }
.hota-table-skeleton:is(.is-loading,.is-revealing) :deep(.el-table__row td::after) {
  content: "";
  position: absolute;
  pointer-events: none;
  inset: 50% auto auto 12px;
  transform: translateY(-50%);
  width: calc(76% - 18px);
  height: 12px;
  border-radius: 7px;
  background: linear-gradient(100deg, transparent 30%, var(--page-shine) 50%, transparent 70%)
    130% 0 / 220% 100% no-repeat var(--page-bone);
  animation: hota-table-skeleton-sh 1.25s ease-in-out infinite;
}
.hota-table-skeleton:is(.is-loading,.is-revealing) :deep(.el-table__row td.el-table-column--selection::after) {
  width: 14px;
  left: calc(50% - 7px);
  border-radius: 3px;
  height: 14px;
}
.hota-table-skeleton.is-loading :deep(.el-table__row .cell),
.hota-table-skeleton.is-loading :deep(.el-table__header .el-checkbox),
.hota-table-skeleton.is-loading :deep(.hota-pagination) { visibility: hidden; }
.hota-table-skeleton.is-revealing :deep(.el-table__row td::after) {
  animation: hota-table-skeleton-sh 1.25s ease-in-out infinite,
    hota-table-skeleton-out .5s cubic-bezier(.2,.8,.2,1) var(--page-delay) both;
}
.hota-table-skeleton.is-revealing :deep(.el-table__row .cell) {
  animation: hota-table-skeleton-in .5s cubic-bezier(.2,.8,.2,1) var(--page-delay) both;
}
@keyframes hota-table-skeleton-sh { to { background-position: -30% 0; } }
@keyframes hota-table-skeleton-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes hota-table-skeleton-in { from { opacity: 0; } to { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .hota-table-skeleton.is-loading :deep(.el-table__row td::after) { animation: none; background-image: none; }
  .hota-table-skeleton.is-revealing :deep(.el-table__row td::after) { display: none; animation: none; }
  .hota-table-skeleton.is-revealing :deep(.el-table__row .cell) { animation: none; }
}
</style>
