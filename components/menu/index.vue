<!-- Lucian UX/UI Prompt #417 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#417 -->
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { ElMenu } from 'element-plus'
import MenuNodes from './nodes.vue'

defineOptions({ name: 'HotaMenu' })

interface MenuItem {
  id: string
  label: string
  icon?: string
  disabled?: boolean
  children?: readonly MenuItem[]
}

interface Props {
  modelValue?: string
  collapsed?: boolean
  items?: readonly MenuItem[]
  showIcon?: boolean
  opened?: readonly string[]
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
  items: () => [],
  showIcon: true,
  opened: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
// Element Plus replaces the entire list on collapse. Let labels exit first.
const rail = ref(props.collapsed)
const pill = ref<HTMLElement | null>(null)
const reduced = typeof window === 'undefined' ? undefined : window.matchMedia('(prefers-reduced-motion: reduce)')
let timer: ReturnType<typeof setTimeout> | undefined

function syncRail() {
  clearTimeout(timer)
  if (props.collapsed && !reduced?.matches) {
    timer = setTimeout(() => { rail.value = true }, 150)
  } else {
    rail.value = props.collapsed
  }
}

watch(() => props.collapsed, syncRail)
reduced?.addEventListener('change', syncRail)
onBeforeUnmount(() => {
  clearTimeout(timer)
  reduced?.removeEventListener('change', syncRail)
})

// Carry the current geometry across the keyed ElMenu root replacement.
let previousY: number | undefined
let previousWidth: number | undefined
watch(rail, () => {
  const marker = pill.value
  const root = marker?.parentElement
  if (!marker || !root || reduced?.matches) return
  const rect = root.getBoundingClientRect()
  if (!marker.hidden) previousY = marker.getBoundingClientRect().top - rect.top + root.scrollTop
  if (!root.closest('.hota-first-level-page__aside')) previousWidth = rect.width
})

const stopTracking = watch(pill, (el, _, onCleanup) => {
  const root = el?.parentElement
  if (!el || !root) return

  if (previousWidth !== undefined) {
    const width = root.style.width
    const transition = root.style.transition
    root.style.transition = 'none'
    root.style.width = previousWidth + 'px'
    void root.offsetWidth
    root.style.transition = transition
    root.style.width = width
    previousWidth = undefined
  }

  function visibleRow(menu: HTMLElement) {
    const rows = menu.querySelectorAll<HTMLElement>(
      '.el-sub-menu.is-active > .el-sub-menu__title, .el-menu-item.is-active',
    )
    return Array.from(rows).reverse().find(row =>
      row.offsetHeight && !row.closest('.el-sub-menu:not(.is-opened) > .el-menu--inline'),
    )
  }

  const position = () => {
    if (!root.isConnected) return
    const row = visibleRow(root)
    if (!row || !root.classList.contains('el-menu--vertical')) {
      el.hidden = true
      return
    }
    const rect = row.getBoundingClientRect()
    const y = rect.top - root.getBoundingClientRect().top + root.scrollTop - root.clientTop
    el.style.height = rect.height + 'px'
    if (el.hidden) {
      el.hidden = false
      el.style.transition = 'none'
      el.style.transform = 'translateY(' + (previousY ?? y) + 'px)'
      void el.offsetWidth
      el.style.transition = ''
    }
    el.style.transform = 'translateY(' + y + 'px)'
    previousY = y
  }

  position()
  const resize = new ResizeObserver(position)
  resize.observe(root)
  const mutations = new MutationObserver(records => {
    if (records.some(record => record.target !== el)) position()
  })
  mutations.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class', 'style', 'hidden'],
  })
  onCleanup(() => {
    resize.disconnect()
    mutations.disconnect()
  })
}, { flush: 'post' })
onBeforeUnmount(stopTracking)
</script>

<template>
  <ElMenu
    class="hota-menu-motion"
    :class="{ 'hota-menu-motion--rail': rail, 'hota-menu-motion--collapsing': collapsed && !rail }"
    :collapse="rail"
    :collapse-transition="false"
    :default-active="modelValue"
    :default-openeds="opened.slice()"
    @select="emit('update:modelValue', $event)"
  >
    <slot><MenuNodes :items="items" :show-icon="showIcon || collapsed" /></slot>
    <li ref="pill" class="hota-menu-motion__pill" role="presentation" aria-hidden="true" hidden />
  </ElMenu>
</template>
