<template>
  <div class="hota-data-table">
    <el-table ref="table" v-bind="$attrs"
      :class="{ 'hota-data-table--resize-scrolled': resizeScrollLeft > 0 }"
      :style="{ width: '100%', '--table-resize-scroll-left': resizeScrollLeft + 'px' }"
      @scroll="releaseScrollReserve">
      <el-table-column v-if="leading === 'index'" type="index" :label="hotaLabels.index ?? '序号'" :width="auxWidth ?? 64" align="center" />
      <el-table-column v-else-if="leading === 'selection'" type="selection" :width="auxWidth ?? 56" align="center" />
      <slot name="columns">
        <el-table-column v-for="(column, index) in visibleColumns" :key="column.key + '-' + index"
          :prop="column.key" :label="column.title" :min-width="column.minWidth"
          :width="displayWidth(column, index, !!$slots['row-actions'])" :sortable="column.sortable" :resizable="false"
          :sort-orders="column.sortOrders ?? ['ascending', 'descending', null]"
          :class-name="!leading && index === 0 ? 'hota-table-leading-data' : ''">
          <template #header>
            {{ column.title }}
            <TableColumnResize v-if="index > 0 && visibleColumns[index - 1].resizable !== false" previous :title="visibleColumns[index - 1].title"
              @resize="resizeColumn($event, visibleColumns[index - 1].key)" />
            <TableColumnResize v-else-if="index === 0 && leading" previous :min-width="48"
              :title="leading === 'index' ? (hotaLabels.index ?? '序号') : (hotaLabels.checkbox ?? '复选框')" @resize="resizeColumn($event)" />
            <TableColumnResize v-if="index === visibleColumns.length - 1 && column.resizable !== false"
              :class="{ 'hota-data-table-resize-at-end': $slots['row-actions'] }"
              :title="column.title" @resize="resizeColumn($event, column.key)" />
          </template>
          <template #default="scope">
            <slot name="cell" v-bind="scope" :field="column">{{ scope.row[column.key] }}</slot>
          </template>
        </el-table-column>
      </slot>
      <el-table-column v-if="$slots['row-actions']" :label="hotaLabels.operation ?? '操作'" :width="actionWidth + spareWidth(true)" fixed="right">
        <template #header>
          <TableColumnResize v-if="visibleColumns.length && visibleColumns.at(-1).resizable !== false && !$slots.columns" previous
            class="hota-data-table-resize-before-operation" :title="visibleColumns.at(-1).title"
            @resize="resizeColumn($event, visibleColumns.at(-1).key)" />
          <slot name="operation-header">
            <TableColumnSettings v-if="!hideColumnSettings" :columns="orderedColumns" :hidden="hidden" :show-when-fits="showColumnSettingsWhenFits"
              @toggle="toggleColumn" @move="moveColumn" />
            <span v-else>{{ hotaLabels.operation ?? '操作' }}</span>
          </slot>
        </template>
        <template #default="scope">
          <slot name="row-actions" v-bind="scope" />
        </template>
      </el-table-column>
    </el-table>
    <TableColumnSettings v-if="!hideColumnSettings && !$slots['row-actions'] && !$slots.columns && table"
      class="hota-data-table__settings" label="" :table-element="table.$el"
      :columns="orderedColumns" :hidden="hidden" :show-when-fits="showColumnSettingsWhenFits"
      @toggle="toggleColumn" @move="moveColumn" />
  </div>
</template>

<script lang="ts">
import { computed, inject, nextTick, reactive, ref, watch, onMounted, onBeforeUnmount } from "vue";
import type { PropType } from "vue";
import TableColumnResize from "./column-resize.vue";
import TableColumnSettings from "./column-settings.vue";

type DataColumn = {
  key: string;
  title: string;
  minWidth?: number;
  width?: number;
  configurable?: boolean;
  resizable?: boolean;
  sortable?: boolean | "custom";
  sortOrders?: Array<"ascending" | "descending" | null>;
};
type TableInstance = {
  $el: HTMLElement;
  doLayout: () => void;
  clearSelection: () => void;
  clearSort: () => void;
  columns: readonly { property?: string; realWidth?: number | null }[];
};

export default {
  name: "HotaDataTable",
  inheritAttrs: false,
  components: { TableColumnResize, TableColumnSettings },
  props: {
    columns: { type: Array as PropType<readonly DataColumn[]>, required: true },
    leading: String as PropType<"index" | "selection">,
    actionWidth: { type: Number, default: 112 },
    showColumnSettingsWhenFits: Boolean,
    hideColumnSettings: Boolean,
    preferenceKey: String,
  },
  setup(props, { expose }) {
    const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
    const table = ref<TableInstance | null>(null);
    const widths = reactive<Partial<Record<string, number>>>({});
    const hidden = reactive(new Set<string>());
    const order = ref<string[]>([]);
    const auxWidth = ref<number>();
    const resizeScrollLeft = ref(0);
    const orderedColumns = computed(() => {
      const byKey = new Map(props.columns.map(column => [column.key, column]));
      return [
        ...order.value.map(key => byKey.get(key)).filter(Boolean),
        ...props.columns.filter(column => !order.value.includes(column.key)),
      ] as DataColumn[];
    });
    const visibleColumns = computed(() => orderedColumns.value.filter(column => !hidden.has(column.key)));
    // Keep only requested widths in preferences. The final column absorbs unused space.
    const viewportWidth = ref(0);
    let observer: ResizeObserver | undefined;
    onMounted(() => {
      const root = table.value?.$el;
      if (!root) return;
      viewportWidth.value = root.clientWidth;
      observer = new ResizeObserver(() => { viewportWidth.value = root.clientWidth; });
      observer.observe(root);
    });
    onBeforeUnmount(() => observer?.disconnect());
    function spareWidth(hasActions: boolean) {
      let used = hasActions ? props.actionWidth : 0;
      if (props.leading) used += auxWidth.value ?? (props.leading === "index" ? 64 : 56);
      for (const column of visibleColumns.value) {
        const width = widths[column.key] ?? column.width;
        if (width == null) return 0; // Element Plus still has flexible columns.
        used += width;
      }
      return Math.max(0, viewportWidth.value - used);
    }
    function displayWidth(column: DataColumn, index: number, hasActions: boolean) {
      const width = widths[column.key] ?? column.width;
      return width != null && !hasActions && index === visibleColumns.value.length - 1
        ? width + spareWidth(false) : width;
    }
    watch(() => props.columns, columns => {
      const available = new Set(columns.filter(c => c.configurable !== false).map(c => c.key));
      for (const key of hidden) if (!available.has(key)) hidden.delete(key);
      if (columns.length && !visibleColumns.value.length) hidden.delete(columns[0].key);
    });

    // Preferences contain column metadata only. Never persist rows, queries or selection.
    const storageKey = computed(() => props.preferenceKey && "hota.columns.v1." + props.preferenceKey);
    watch(storageKey, key => {
      hidden.clear();
      order.value = [];
      auxWidth.value = undefined;
      for (const field of Object.keys(widths)) delete widths[field];
      if (!key) return;
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (!saved || !Array.isArray(saved.order) || !Array.isArray(saved.hidden)) return;
        const known = new Set(props.columns.map(c => c.key));
        order.value = [...new Set<string>(saved.order.filter((k: string) => known.has(k)))];
        for (const c of props.columns) {
          if (c.configurable !== false && saved.hidden.includes(c.key) && hidden.size < known.size - 1) hidden.add(c.key);
          const w = saved.widths?.[c.key];
          if (c.resizable !== false && Number.isFinite(w) && w >= 32 && w <= 10000) widths[c.key] = w;
        }
      } catch { /* Storage may be unavailable in embedded previews. */ }
    }, { immediate: true });
    function saveColumns() {
      if (!storageKey.value) return;
      try {
        localStorage.setItem(storageKey.value, JSON.stringify({ order: order.value, hidden: [...hidden], widths }));
      } catch { /* Keep the live layout when storage is disabled. */ }
    }
    function toggleColumn(key: string, visible: boolean) {
      if (props.columns.find(c => c.key === key)?.configurable === false) return;
      if (!visible && visibleColumns.value.length <= 1) return;
      if (visible) hidden.delete(key);
      else hidden.add(key);
      saveColumns();
    }
    function moveColumn(key: string, index: number) {
      const keys = orderedColumns.value.map(column => column.key);
      const from = keys.indexOf(key);
      if (from < 0 || index === from) return;
      keys.splice(from, 1);
      keys.splice(index, 0, key);
      order.value = keys;
      saveColumns();
    }
    function releaseScrollReserve({ scrollLeft }: { scrollLeft: number }) {
      resizeScrollLeft.value = Math.min(resizeScrollLeft.value, Math.max(0, scrollLeft));
    }
    async function resizeColumn(width: number, target?: string) {
      const instance = table.value;
      const scroller = instance?.$el.querySelector(".el-table__body-wrapper .el-scrollbar__wrap");
      resizeScrollLeft.value = Math.max(0, scroller?.scrollLeft ?? 0);
      for (const { property, realWidth } of instance?.columns ?? []) {
        if (property && property !== target && widths[property] === undefined && realWidth != null && realWidth > 0) {
          widths[property] = realWidth;
        }
      }
      if (target) widths[target] = width;
      else auxWidth.value = width;
      // Apply the column widths and table layout before the browser paints.
      await nextTick();
      instance?.doLayout();
      saveColumns();
    }
    expose({
      clearSelection: () => table.value?.clearSelection(),
      clearSort: () => table.value?.clearSort(),
    });
    return { hotaLabels, table, spareWidth, displayWidth, hidden, auxWidth, orderedColumns, visibleColumns, resizeScrollLeft,
      toggleColumn, moveColumn, releaseScrollReserve, resizeColumn };
  },
};
</script>
