<template>
  <div class="hota-data-table">
    <el-table ref="table" v-bind="$attrs"
      :class="{ 'hota-data-table--resize-scrolled': resizeScrollLeft > 0 }"
      :style="{ width: '100%', '--table-resize-scroll-left': resizeScrollLeft + 'px' }"
      @scroll="releaseScrollReserve">
      <el-table-column v-if="leading === 'index'" type="index" label="序号" :width="auxWidth ?? 64" align="center" />
      <el-table-column v-else-if="leading === 'selection'" type="selection" :width="auxWidth ?? 56" align="center" />
      <slot name="columns">
        <el-table-column v-for="(column, index) in visibleColumns" :key="column.key + '-' + index"
          :prop="column.key" :label="column.title" :min-width="column.minWidth"
          :width="widths[column.key] ?? column.width" :sortable="column.sortable" :resizable="false"
          :sort-orders="column.sortOrders ?? ['ascending', 'descending', null]"
          :class-name="!leading && index === 0 ? 'hota-table-leading-data' : ''">
          <template #header>
            {{ column.title }}
            <TableColumnResize v-if="index > 0" previous :title="visibleColumns[index - 1].title"
              @resize="resizeColumn($event, visibleColumns[index - 1].key)" />
            <TableColumnResize v-else-if="leading" previous :min-width="48"
              :title="leading === 'index' ? '序号' : '复选框'" @resize="resizeColumn($event)" />
            <TableColumnResize v-if="index === visibleColumns.length - 1"
              :class="{ 'hota-data-table-resize-at-end': $slots['row-actions'] }"
              :title="column.title" @resize="resizeColumn($event, column.key)" />
          </template>
          <template #default="scope">
            <slot name="cell" v-bind="scope" :field="column">{{ scope.row[column.key] }}</slot>
          </template>
        </el-table-column>
      </slot>
      <el-table-column v-if="$slots['row-actions']" label="操作" :width="actionWidth" fixed="right">
        <template #header>
          <TableColumnResize v-if="visibleColumns.length && !$slots.columns" previous
            class="hota-data-table-resize-before-operation" :title="visibleColumns.at(-1).title"
            @resize="resizeColumn($event, visibleColumns.at(-1).key)" />
          <slot name="operation-header">
            <TableColumnSettings :columns="orderedColumns" :hidden="hidden" :show-when-fits="showColumnSettingsWhenFits"
              @toggle="toggleColumn" @move="moveColumn" />
          </slot>
        </template>
        <template #default="scope">
          <slot name="row-actions" v-bind="scope" />
        </template>
      </el-table-column>
    </el-table>
    <TableColumnSettings v-if="!$slots['row-actions'] && !$slots.columns && table"
      class="hota-data-table__settings" label="" :table-element="table.$el"
      :columns="orderedColumns" :hidden="hidden" :show-when-fits="showColumnSettingsWhenFits"
      @toggle="toggleColumn" @move="moveColumn" />
  </div>
</template>

<script lang="ts">
import { computed, nextTick, reactive, ref } from "vue";
import type { PropType } from "vue";
import TableColumnResize from "./column-resize.vue";
import TableColumnSettings from "./column-settings.vue";

type DataColumn = {
  key: string;
  title: string;
  minWidth?: number;
  width?: number;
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
  },
  setup(props, { expose }) {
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
    }
    expose({
      clearSelection: () => table.value?.clearSelection(),
      clearSort: () => table.value?.clearSort(),
    });
    return { table, widths, hidden, auxWidth, orderedColumns, visibleColumns, resizeScrollLeft,
      toggleColumn, moveColumn, releaseScrollReserve, resizeColumn };
  },
};
</script>
