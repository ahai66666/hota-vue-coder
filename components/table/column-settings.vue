<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ElButton, ElPopover, ElSwitch } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

interface ColumnItem {
  key: string
  title: string
  configurable?: boolean
}

interface Props {
  columns: readonly ColumnItem[]
  hidden: Set<string>
  label?: string
  showWhenFits?: boolean
  overflow?: boolean
  tableElement?: HTMLElement
}

const props = withDefaults(defineProps<Props>(), {
  showWhenFits: false,
  overflow: undefined,
})

const emit = defineEmits<{
  toggle: [key: string, visible: boolean]
  move: [key: string, index: number]
}>()

interface HotaLabels {
  columnSettings?: string
  dragReorder?: string
  moveColumn?: (title: string) => string
  operation?: string
  visibleColumns?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const rootEl = ref<HTMLElement | null>(null)
const dragging = ref<string | null>(null)
const hasHorizontalOverflow = ref(false)
let overflowObserver: MutationObserver | null = null
const popperOptions = { modifiers: [{ name: 'offset', options: { offset: [8, 8] } }] }

const resolvedLabel = computed(() => props.label ?? hotaLabels.operation ?? '操作')

function observeOverflow() {
  overflowObserver?.disconnect()
  const table = props.tableElement ?? rootEl.value?.closest('.el-table')
  if (!table) return
  const syncOverflow = () => {
    hasHorizontalOverflow.value = table.classList.contains('el-table--scrollable-x')
  }
  syncOverflow()
  if (typeof MutationObserver !== 'undefined') {
    overflowObserver = new MutationObserver(syncOverflow)
    overflowObserver.observe(table, { attributes: true, attributeFilter: ['class'] })
  }
}

watch(() => props.tableElement, observeOverflow)
onMounted(observeOverflow)
onBeforeUnmount(() => overflowObserver?.disconnect())

function startDrag(key: string, event: DragEvent) {
  dragging.value = key
  event.dataTransfer?.setData('text/plain', key)
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move'
}

function dragOver(key: string, event: DragEvent) {
  if (!dragging.value || key === dragging.value) return
  const from = props.columns.findIndex((column) => column.key === dragging.value)
  const to = props.columns.findIndex((column) => column.key === key)
  const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const middle = bounds.top + bounds.height / 2
  if ((from < to && event.clientY >= middle) || (from > to && event.clientY <= middle)) {
    emit('move', dragging.value, to)
  }
}

function moveBy(key: string, delta: number) {
  const to = props.columns.findIndex((column) => column.key === key) + delta
  if (to >= 0 && to < props.columns.length) emit('move', key, to)
}
</script>

<template>
  <div ref="rootEl" class="hota-table-settings" @click.stop>
    <span v-if="resolvedLabel">{{ resolvedLabel }}</span>
    <ElPopover
      v-if="showWhenFits || (overflow ?? hasHorizontalOverflow) || hidden.size > 0"
      placement="bottom-end"
      trigger="click"
      :width="208"
      :show-arrow="false"
      :popper-options="popperOptions"
      @hide="dragging = null"
    >
      <template #reference>
        <ElButton
          size="small"
          class="hota-icon-button"
          text
          :aria-label="hotaLabels.columnSettings ?? '列设置'"
          :title="hotaLabels.columnSettings ?? '列设置'"
        >
          <Icon name="settings" size="1rem" style="color: var(--color-text-secondary)" />
        </ElButton>
      </template>
      <ul class="hota-table-settings__list" :aria-label="hotaLabels.visibleColumns ?? '显示列'">
        <li
          v-for="column in columns"
          :key="column.key"
          @dragover.prevent="dragOver(column.key, $event)"
          @drop.prevent="dragging = null"
        >
          <ElButton
            size="small"
            text
            class="hota-icon-button hota-column-grip"
            draggable="true"
            :aria-label="
              hotaLabels.moveColumn ? hotaLabels.moveColumn(column.title) : '移动' + column.title + '列'
            "
            :title="hotaLabels.dragReorder ?? '拖动调整列顺序'"
            @dragstart="startDrag(column.key, $event)"
            @dragend="dragging = null"
            @keydown.up.stop.prevent="moveBy(column.key, -1)"
            @keydown.down.stop.prevent="moveBy(column.key, 1)"
          >
            <Icon name="grip-vertical" size="1rem" />
          </ElButton>
          <span>{{ column.title }}</span>
          <ElSwitch
            size="small"
            :disabled="
              column.configurable === false || (!hidden.has(column.key) && columns.length - hidden.size <= 1)
            "
            :aria-label="column.title"
            :model-value="!hidden.has(column.key)"
            @change="emit('toggle', column.key, Boolean($event))"
          />
        </li>
      </ul>
    </ElPopover>
  </div>
</template>
