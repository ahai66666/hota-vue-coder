<template>
  <section class="gallery-box gallery-stack" data-component="table-v2">
    <section v-for="example in virtualTableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'virtual-table-' + example.id">
      <h2 :id="'virtual-table-' + example.id">{{ example.label }}</h2>
      <div class="official-virtual">
        <el-auto-resizer>
          <template #default="{ width, height }">
            <el-table-v2 :columns="fitVirtualColumns(example, width)" :data="virtualRows" row-key="id" fixed
              :width="width" :height="height" :header-height="tableRowHeight" :row-height="tableRowHeight" />
          </template>
        </el-auto-resizer>
      </div>
    </section>
  </section>
  <el-dialog
    v-model="tableActionDialog.open" :title="tableActionDialog.title" width="min(400px, 90vw)">
    <p>{{ tableActionDialog.message }}</p>
    <template #footer>
      <el-button type="primary" @click="tableActionDialog.open = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts">
import { h, reactive } from "vue";
import { ElCheckbox } from "element-plus";
import TableColumnResize from "../../../components/table/column-resize.vue";
import TableActions from "../../../components/table/actions.vue";
import TableColumnSettings from "../table-column-settings.vue";
import { tableActions, useTableActionPreview } from "../table-action-preview.ts";

export default {
  name: "GalleryTableV2Sample",
  setup() {
    const { tableActionDialog, showTableAction } = useTableActionPreview();
    const tableRowHeight = typeof window === "undefined"
      ? 40
      : Number.parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--size_level20")) || 40;
    const virtualRows = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: "设备 " + (i + 1),
      location: ["台北机房", "新竹机房", "高雄机房"][i % 3],
      status: i % 3 ? "在线" : "待检查",
    }));
    type VirtualRow = (typeof virtualRows)[number];
    const selectedIds = reactive(new Set<number>());
    const virtualColumns = [
      { key: "name", dataKey: "name", title: "设备名称", width: 135, grow: true },
      { key: "location", dataKey: "location", title: "区域", width: 130, grow: true },
      { key: "status", dataKey: "status", title: "状态", width: 110, grow: true },
    ];
    function actionColumn(actionCount: number, columns, hidden: Set<string>) {
      return {
        key: "actions", title: "操作", width: 112, fixed: "right" as const,
        headerCellRenderer: () => h(TableColumnSettings, {
          columns,
          hidden,
          onMove: (key: string, index: number) => {
            const from = columns.findIndex(column => column.key === key);
            if (from !== index) columns.splice(index, 0, ...columns.splice(from, 1));
          },
          onToggle: (key: string, visible: boolean) => {
            if (visible) hidden.delete(key);
            else hidden.add(key);
          },
        }),
        cellRenderer: ({ rowData }: { rowData: VirtualRow }) => h(TableActions, {
          actions: tableActions.slice(0, actionCount),
          onAction: (action: string) => showTableAction(rowData, action),
        }),
      };
    }
    const indexColumn = {
      key: "index", title: "序号", width: 64, align: "center",
      cellRenderer: ({ rowIndex }: { rowIndex: number }) => rowIndex + 1,
    };
    const selectionColumn = {
      key: "selection", width: 56, align: "center",
      headerCellRenderer: () => h(ElCheckbox, {
        modelValue: selectedIds.size === virtualRows.length,
        indeterminate: selectedIds.size > 0 && selectedIds.size < virtualRows.length,
        ariaLabel: "全选设备",
        onChange: (checked: boolean) => {
          selectedIds.clear();
          if (checked) virtualRows.forEach(row => selectedIds.add(row.id));
        },
      }),
      cellRenderer: ({ rowData }: { rowData: VirtualRow }) => h(ElCheckbox, {
        modelValue: selectedIds.has(rowData.id),
        ariaLabel: "选择" + rowData.name,
        onChange: (checked: boolean) => {
          if (checked) selectedIds.add(rowData.id);
          else selectedIds.delete(rowData.id);
        },
      }),
    };
    const virtualTableExamples = [
      { id: "plain", label: "无辅助列", columns: virtualColumns, actionCount: 1 },
      { id: "index", label: "序号", columns: [indexColumn, ...virtualColumns], actionCount: 3 },
      { id: "selection", label: "复选框多选", columns: [selectionColumn, ...virtualColumns], actionCount: 4 },
    ].map(example => {
      const hidden = reactive(new Set<string>());
      const widths = reactive<Record<string, number>>({});
      const settings = reactive(virtualColumns.map(({ key, title }) => ({ key, title })));
      return { ...example, hidden, settings, widths, action: actionColumn(example.actionCount, settings, hidden) };
    });
    function fitVirtualColumns(example: (typeof virtualTableExamples)[number], width: number) {
      const columns = [
        ...example.columns.filter(column => ["index", "selection"].includes(column.key)),
        ...example.settings.filter(column => !example.hidden.has(column.key))
          .map(setting => example.columns.find(column => column.key === setting.key)!),
        example.action,
      ];
      const widthOf = column => example.widths[column.key] ?? column.width;
      const extra = Math.max(0, width - columns.reduce((total, column) => total + widthOf(column), 0));
      const share = extra / Math.max(1, columns.filter(column => "grow" in column && !example.widths[column.key]).length);
      return columns.map((column, index) => "grow" in column ? {
        ...column,
        width: example.widths[column.key] ?? column.width + share,
        headerCellRenderer: () => [
          h("span", { class: "el-table-v2__cell-text" }, column.title),
          index === 1 && example.id !== "plain" ? h(TableColumnResize, {
            previous: true,
            minWidth: 48,
            title: example.id === "index" ? "序号" : "复选框",
            onResize: (width: number) => { example.widths[example.id] = width; },
          }) : null,
          h(TableColumnResize, {
            title: column.title,
            onResize: (width: number) => { example.widths[column.key] = width; },
          }),
        ],
      } : { ...column, width: widthOf(column) });
    }
    return { tableRowHeight, virtualRows, virtualTableExamples, fitVirtualColumns, tableActionDialog };
  },
};
</script>

<style>
.official-virtual { height:12rem; }
</style>
