<template>
  <div class="hota-table-settings" @click.stop>
    <span v-if="label">{{ label }}</span>
    <HotaPopover v-if="showWhenFits || (overflow ?? hasHorizontalOverflow) || hidden.size > 0" placement="bottom-end" trigger="click" :width="208" :show-arrow="false" :popper-options="popperOptions" @hide="dragging = null">
      <template #reference>
        <HotaButton size="small" class="hota-icon-button" text aria-label="列设置" title="列设置">
          <Icon name="settings" size="1rem" style="color: var(--color-text-secondary)" />
        </HotaButton>
      </template>
      <ul class="hota-table-settings__list" aria-label="显示列">
        <li v-for="column in columns" :key="column.key"
          @dragover.prevent="dragOver(column.key, $event)" @drop.prevent="dragging = null">
          <HotaButton size="small" text class="hota-icon-button hota-column-grip" draggable="true"
            :aria-label="'移动' + column.title + '列'" title="拖动调整列顺序"
            @dragstart="startDrag(column.key, $event)" @dragend="dragging = null"
            @keydown.up.stop.prevent="moveBy(column.key, -1)" @keydown.down.stop.prevent="moveBy(column.key, 1)">
            <Icon name="grip-vertical" size="1rem" />
          </HotaButton>
          <span>{{ column.title }}</span>
          <HotaSwitch size="small" :disabled="column.configurable === false || (!hidden.has(column.key) && columns.length - hidden.size <= 1)" :aria-label="column.title" :model-value="!hidden.has(column.key)"
            @change="$emit('toggle', column.key, $event)" />
        </li>
      </ul>
    </HotaPopover>
  </div>
</template>

<script lang="ts">

import HotaButton from "../button/index.ts";
import HotaSwitch from "../switch/index.ts";
import HotaPopover from "../popover/index.ts";
import { Icon } from "../../../assets/shared/icon.js";

export default {
  components: { HotaButton, HotaSwitch, HotaPopover, Icon },
  props: {
    columns: { type: Array, required: true },
    hidden: { type: Set, required: true },
    label: { type: String, default: "操作" },
    showWhenFits: Boolean,
    overflow: { type: Boolean, default: undefined },
    tableElement: { type: Object, default: undefined },
  },
  emits: ["toggle", "move"],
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
