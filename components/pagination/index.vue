<!-- Lucian UX/UI Prompt #449 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#449 -->
<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, onUpdated, ref } from 'vue'
import { ElPagination } from 'element-plus'

defineOptions({ name: 'HotaPagination' })

interface Props {
  total: number
  selectedCount?: number
}

withDefaults(defineProps<Props>(), {
  selectedCount: 0,
})

interface HotaLabels {
  selected?: (count: number) => string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})

const pagination = ref<InstanceType<typeof ElPagination>>()
let root: HTMLElement | undefined
let pager: HTMLElement | undefined
let mutations: MutationObserver | undefined
let resize: ResizeObserver | undefined
let reduced: MediaQueryList | undefined
let previous: string[] = []
let current = 0
let resetTimer: number | undefined
let rolling: HTMLElement[] = []

function resetMotion() {
  window.clearTimeout(resetTimer)
  pager?.classList.remove('is-squeezing', 'is-backward')
  for (const item of rolling) {
    delete item.dataset.rollFrom
    delete item.dataset.rollTo
  }
  rolling = []
}

function syncPager() {
  const list = root?.querySelector<HTMLElement>('.el-pager') ?? undefined
  if (list !== pager) {
    resetMotion()
    resize?.disconnect()
    pager = list
    current = 0
    previous = []
    if (list) resize?.observe(list)
  }
  const active = list?.querySelector<HTMLElement>('li.is-active')
  if (!list || !active) return
  const items = Array.from(list.querySelectorAll('li'))
  const values = items.map(item => item.textContent?.trim() || '…')
  const page = Number(active.textContent)
  const animate = current && page !== current && !reduced?.matches
  if (animate) {
    resetMotion()
    list.classList.toggle('is-backward', page < current)
    // Restart the squeeze even when the page stays in the same visual slot.
    void list.offsetWidth
    list.classList.add('is-squeezing')
    items.forEach((item, index) => {
      // Element Plus inserts an extra slot in the middle window. Keep the last page anchored.
      if (index === items.length - 1) return
      const from = index === previous.length - 1 ? '…' : previous[index]
      if (!from || from === values[index]) return
      item.dataset.rollFrom = from
      item.dataset.rollTo = values[index]
      rolling.push(item)
    })
    resetTimer = window.setTimeout(resetMotion, 560)
  }
  list.style.setProperty('--page-x', active.offsetLeft + 'px')
  list.style.setProperty('--page-pill-width', active.offsetWidth + 'px')
  list.style.setProperty('--page-pill-height', active.offsetHeight + 'px')
  list.style.setProperty('--page-pill-top', active.offsetTop + 'px')
  list.classList.add('has-page-pill')
  current = page
  previous = values
}

function observeRoot() {
  const element = pagination.value?.$el
  if (root === element) return
  mutations?.disconnect()
  root = element instanceof HTMLElement ? element : undefined
  if (root) mutations?.observe(root, {
    childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-current'],
  })
  syncPager()
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.addEventListener('change', resetMotion)
  mutations = new MutationObserver(syncPager)
  resize = new ResizeObserver(syncPager)
  observeRoot()
})
onUpdated(observeRoot)
onBeforeUnmount(() => {
  mutations?.disconnect()
  resize?.disconnect()
  reduced?.removeEventListener('change', resetMotion)
  resetMotion()
})
</script>

<template>
  <ElPagination
    ref="pagination"
    class="hota-pagination"
    :total="total"
    :page-sizes="[10, 20, 30]"
    :layout="total < 10 ? 'total, slot' : 'total, slot, ->, prev, pager, next, jumper, sizes'"
  >
    <span v-if="selectedCount > 0" class="hota-pagination-selection" role="status">
      <slot name="selection-summary" :count="selectedCount">{{
        hotaLabels.selected ? hotaLabels.selected(selectedCount) : '，已选择 ' + selectedCount + ' 条'
      }}</slot>
    </span>
  </ElPagination>
</template>

<style>
.el-pagination.hota-pagination > .hota-pagination-selection {
  margin-inline-start: calc(-1 * var(--spacing-2));
}

.hota-pagination .el-pager {
  position: relative;
  isolation: isolate;
  --page-x: 0px;
  --page-pill-top: 0px;
  --page-pill-width: 0px;
  --page-pill-height: 0px;
}

.hota-pagination .el-pager.has-page-pill::before {
  content: '';
  position: absolute;
  pointer-events: none;
  left: 0;
  top: var(--page-pill-top);
  width: var(--page-pill-width);
  height: var(--page-pill-height);
  background: var(--gray-05);
  border-radius: var(--radius-base);
  transform-origin: calc(50% + var(--page-x)) center;
  transform: translateX(var(--page-x));
}

.el-pagination.hota-pagination .el-pager.has-page-pill li {
  position: relative;
  background-color: transparent;
}

.el-pagination.hota-pagination .el-pager.has-page-pill li.number.is-active {
  background-color: transparent;
}

.hota-pagination :is(.btn-prev, .btn-next):enabled:hover {
  background-color: var(--color-hover);
}

.hota-pagination :is(.btn-prev, .btn-next):disabled {
  opacity: .3;
}

@media (prefers-reduced-motion: no-preference) {
  .hota-pagination .el-pager.has-page-pill::before {
    transition: transform .55s var(--motion-ease-spring);
  }

  .hota-pagination .el-pager.is-squeezing::before {
    animation: hota-page-squeeze .55s var(--motion-ease-standard);
  }

  .hota-pagination .el-pager li[data-roll-from] {
    --page-roll-offset: 22px;
    overflow: hidden;
    -webkit-text-fill-color: transparent;
  }

  .hota-pagination .el-pager.is-backward li[data-roll-from] {
    --page-roll-offset: -22px;
  }

  .hota-pagination .el-pager li[data-roll-from] > svg {
    opacity: 0;
  }

  .hota-pagination li[data-roll-from]::before,
  .hota-pagination li[data-roll-from]::after {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    pointer-events: none;
    -webkit-text-fill-color: currentColor;
  }

  .hota-pagination li[data-roll-from]::before {
    content: attr(data-roll-from) / '';
    animation: hota-page-out 300ms var(--motion-ease-standard) forwards;
  }

  .hota-pagination li[data-roll-from]::after {
    content: attr(data-roll-to) / '';
    animation: hota-page-in 400ms var(--motion-ease-spring);
  }

  .hota-pagination :is(.btn-prev, .btn-next) {
    transition: background-color .2s, color .2s, opacity .25s, transform 350ms var(--motion-ease-spring);
  }

  .hota-pagination :is(.btn-prev, .btn-next):enabled:active {
    transform: scale(.9);
  }
}

@keyframes hota-page-squeeze {
  35% { scale: 1.22 0.9; }
}

@keyframes hota-page-in {
  from { transform: translateY(var(--page-roll-offset)); opacity: 0; }
}

@keyframes hota-page-out {
  to { transform: translateY(calc(-1 * var(--page-roll-offset))); opacity: 0; }
}
</style>
