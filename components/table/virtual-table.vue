<template>
  <div class="hota-data-table">
    <el-table-v2 v-bind="$attrs" :columns="renderedColumns" :width="width" fixed />
    <TableColumnSettings v-if="!actionColumn" class="hota-data-table__settings" label=""
      :columns="orderedColumns" :hidden="hidden" :overflow="overflow" @move="moveColumn" @toggle="toggleColumn" />
  </div>
</template>

<script lang="ts">
import { computed, h, reactive, ref } from "vue";
import type { PropType } from "vue";
import TableColumnResize from "./column-resize.vue";
import TableColumnSettings from "./column-settings.vue";

type VirtualColumn = {
  key: string;
  title?: string;
  width: number;
  auxiliary?: boolean;
  grow?: boolean;
  headerCellRenderer?: (scope: unknown) => unknown;
};

export default {
  name: "HotaVirtualTable",
  inheritAttrs: false,
  components: { TableColumnSettings },
  props: {
    columns: { type: Array as PropType<readonly VirtualColumn[]>, required: true },
    actionColumn: Object as PropType<VirtualColumn>,
    width: { type: Number, required: true },
  },
  setup(props) {
    const widths = reactive<Partial<Record<string, number>>>({});
    const hidden = reactive(new Set<string>());
    const order = ref<string[]>([]);
    const orderedColumns = computed(() => {
      const columns = props.columns.filter(column => !column.auxiliary);
      const byKey = new Map(columns.map(column => [column.key, column]));
      return [...order.value.map(key => byKey.get(key)).filter(Boolean),
        ...columns.filter(column => !order.value.includes(column.key))] as VirtualColumn[];
    });
    const visibleColumns = computed(() => orderedColumns.value.filter(column => !hidden.has(column.key)));
    const lastColumn = computed(() => visibleColumns.value.at(-1));
    const columns = computed(() => [
      ...props.columns.filter(column => column.auxiliary),
      ...visibleColumns.value,
      ...(props.actionColumn ? [props.actionColumn] : []),
    ]);
    const fittedColumns = computed(() => {
      const resized = Object.keys(widths).length > 0;
      const flexible = resized
        ? [lastColumn.value].filter(column => column && column.grow !== false)
        : visibleColumns.value.filter(column => column.grow !== false);
      const total = columns.value.reduce((sum, column) => sum + (widths[column.key] ?? column.width), 0);
      const share = flexible.length ? Math.max(0, props.width - total) / flexible.length : 0;
      return columns.value.map(column => ({
        ...column,
        width: (widths[column.key] ?? column.width) + (flexible.includes(column) ? share : 0),
      }));
    });
    const overflow = computed(() => fittedColumns.value.reduce((sum, column) => sum + column.width, 0) > props.width + 0.5);
    function resizeColumn(key: string, width: number) {
      for (const column of fittedColumns.value) {
        if (column.key !== props.actionColumn?.key && column.key !== lastColumn.value?.key &&
            widths[column.key] === undefined) {
          widths[column.key] = column.width;
        }
      }
      widths[key] = width;
    }
    function toggleColumn(key: string, visible: boolean) {
      if (visible) hidden.delete(key);
      else hidden.add(key);
    }
    function moveColumn(key: string, index: number) {
      const keys = orderedColumns.value.map(column => column.key);
      const from = keys.indexOf(key);
      if (from < 0 || index === from) return;
      keys.splice(from, 1);
      keys.splice(index, 0, key);
      order.value = keys;
    }
    function resizeHandle(column: VirtualColumn, previous: boolean) {
      return h(TableColumnResize, {
        previous,
        startWidth: column.width,
        minWidth: column.auxiliary ? 48 : 64,
        title: column.title || "复选框",
        onResize: (width: number) => resizeColumn(column.key, width),
      });
    }
    const renderedColumns = computed(() => fittedColumns.value.map((column, index, rendered) => {
      if (column.auxiliary) return column;
      const previous = rendered[index - 1];
      const isAction = column.key === props.actionColumn?.key;
      return {
        ...column,
        headerCellRenderer: (scope: unknown) => [
          isAction
            ? h(TableColumnSettings, {
              columns: orderedColumns.value, hidden, overflow: overflow.value,
              onToggle: toggleColumn, onMove: moveColumn,
            })
            : column.headerCellRenderer?.(scope) ?? h("span", { class: "el-table-v2__cell-text" }, column.title),
          previous && (!isAction || !overflow.value) ? resizeHandle(previous, true) : null,
          !isAction && (index === rendered.length - 1 ||
            (overflow.value && rendered[index + 1]?.key === props.actionColumn?.key))
            ? resizeHandle(column, false) : null,
        ],
      };
    }));
    return { renderedColumns, orderedColumns, hidden, overflow, toggleColumn, moveColumn };
  },
};
</script>
