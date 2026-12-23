<template>
  <div class="hota-table-settings" @click.stop>
    <span v-if="resolvedLabel">{{ resolvedLabel }}</span>
    <el-popover v-if="showWhenFits || (overflow ?? hasHorizontalOverflow) || hidden.size > 0" placement="bottom-end" trigger="click" :width="208" :show-arrow="false" :popper-options="popperOptions" @hide="dragging = null">
      <template #reference>
        <el-button size="small" class="hota-icon-button" text :aria-label="hotaLabels.columnSettings ?? '列设置'" :title="hotaLabels.columnSettings ?? '列设置'">
          <Icon name="settings" size="1rem" style="color: var(--color-text-secondary)" />
        </el-button>
      </template>
      <ul class="hota-table-settings__list" :aria-label="hotaLabels.visibleColumns ?? '显示列'">
        <li v-for="column in columns" :key="column.key"
          @dragover.prevent="dragOver(column.key, $event)" @drop.prevent="dragging = null">
          <el-button size="small" text class="hota-icon-button hota-column-grip" draggable="true"
            :aria-label="hotaLabels.moveColumn ? hotaLabels.moveColumn(column.title) : '移动' + column.title + '列'" :title="hotaLabels.dragReorder ?? '拖动调整列顺序'"
            @dragstart="startDrag(column.key, $event)" @dragend="dragging = null"
            @keydown.up.stop.prevent="moveBy(column.key, -1)" @keydown.down.stop.prevent="moveBy(column.key, 1)">
            <span class="hota-column-grip__dots" aria-hidden="true" />
          </el-button>
          <span>{{ column.title }}</span>
          <el-switch size="small" :disabled="column.configurable === false || (!hidden.has(column.key) && columns.length - hidden.size <= 1)" :aria-label="column.title" :model-value="!hidden.has(column.key)"
            @change="$emit('toggle', column.key, $event)" />
        </li>
      </ul>
    </el-popover>
  </div>
</template>

<script lang="ts">

import { Icon } from "../../../assets/shared/icon.js";

export default {
  inject: { hotaLabels: { default: () => ({}) } },
  components: { Icon },
  props: {
    columns: { type: Array, required: true },
    hidden: { type: Set, required: true },
    label: { type: String, default: undefined },
    showWhenFits: Boolean,
    overflow: { type: Boolean, default: undefined },
    tableElement: { type: Object, default: undefined },
  },
  emits: ["toggle", "move"],
  computed: {
    resolvedLabel() {
      return this.label ?? this.hotaLabels.operation ?? "操作";
    },
  },
  data: () => ({
    dragging: null as string | null,
    hasHorizontalOverflow: false,
    overflowObserver: null as MutationObserver | null,
    popperOptions: { modifiers: [{ name: "offset", options: { offset: [8, 8] } }] },
  }),
  watch: {
    tableElement() { this.observeOverflow(); },
  },
  mounted() {
    this.observeOverflow();
  },
  beforeUnmount() {
    this.overflowObserver?.disconnect();
  },
  methods: {
    observeOverflow() {
      this.overflowObserver?.disconnect();
      const table = this.tableElement ?? this.$el.closest(".el-table");
      if (!table) return;
      const syncOverflow = () => {
        this.hasHorizontalOverflow = table.classList.contains("el-table--scrollable-x");
      };
      syncOverflow();
      if (typeof MutationObserver !== "undefined") {
        this.overflowObserver = new MutationObserver(syncOverflow);
        this.overflowObserver.observe(table, { attributes: true, attributeFilter: ["class"] });
      }
    },
    startDrag(key: string, event: DragEvent) {
      this.dragging = key;
      event.dataTransfer.setData("text/plain", key);
      event.dataTransfer.effectAllowed = "move";
    },
    dragOver(key: string, event: DragEvent) {
      if (!this.dragging || key === this.dragging) return;
      const from = this.columns.findIndex(column => column.key === this.dragging);
      const to = this.columns.findIndex(column => column.key === key);
      const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const middle = bounds.top + bounds.height / 2;
      if ((from < to && event.clientY >= middle) || (from > to && event.clientY <= middle)) {
        this.$emit("move", this.dragging, to);
      }
    },
    moveBy(key: string, delta: number) {
      const to = this.columns.findIndex(column => column.key === key) + delta;
      if (to >= 0 && to < this.columns.length) this.$emit("move", key, to);
    },
  },
};
</script>

<style>
.hota-column-grip__dots {
  display: inline-block;
  width: 0.5rem;
  height: 1rem;
  background: radial-gradient(circle, currentColor 1px, transparent 1.25px) 0 0 / 50% 25%;
  pointer-events: none;
}
</style>
