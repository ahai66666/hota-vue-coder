<script setup lang="ts">
import { computed, inject, ref } from 'vue'

interface Props {
  title: string
  previous?: boolean
  startWidth?: number
  minWidth?: number
}

const props = withDefaults(defineProps<Props>(), {
  previous: false,
  minWidth: 64,
})

const emit = defineEmits<{
  resize: [width: number]
}>()

interface HotaLabels {
  resizeColumn?: (title: string) => string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const start = ref<null | { x: number; width: number }>(null)

const resizeLabel = computed(() =>
  hotaLabels.resizeColumn ? hotaLabels.resizeColumn(props.title) : `调整「${props.title}」列宽`,
)

function headerWidth(element: HTMLElement): number {
  if (props.startWidth != null) return props.startWidth
  const cell = element.closest('th, .el-table-v2__header-cell')
  const target = props.previous ? cell?.previousElementSibling : cell
  return target ? target.getBoundingClientRect().width : props.minWidth
}

function startResize(event: PointerEvent) {
  if (event.button !== 0) return
  const handle = event.currentTarget as HTMLElement
  start.value = { x: event.clientX, width: headerWidth(handle) }
  handle.setPointerCapture(event.pointerId)
}

function resize(event: PointerEvent) {
  if (start.value) {
    emit('resize', Math.max(props.minWidth, Math.round(start.value.width + event.clientX - start.value.x)))
  }
}

function resizeKey(delta: number, event: KeyboardEvent) {
  emit(
    'resize',
    Math.max(props.minWidth, Math.round(headerWidth(event.currentTarget as HTMLElement) + delta)),
  )
}
</script>

<template>
  <span
    class="hota-column-resize"
    :class="{ 'hota-column-resize--start': previous, 'hota-column-resize--dragging': start }"
    role="separator"
    aria-orientation="vertical"
    :aria-label="resizeLabel"
    :title="resizeLabel"
    tabindex="0"
    @click.stop
    @pointerdown.stop.prevent="startResize"
    @pointermove="resize"
    @lostpointercapture="start = null"
    @keydown.left.stop.prevent="resizeKey(-8, $event)"
    @keydown.right.stop.prevent="resizeKey(8, $event)"
  />
</template>
