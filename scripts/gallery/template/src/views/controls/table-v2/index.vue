<template>
  <section class="gallery-box gallery-stack" data-component="table-v2">
    <section v-for="example in virtualTableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'virtual-table-' + example.id">
      <h2 :id="'virtual-table-' + example.id">{{ example.label }}</h2>
      <div class="official-virtual">
        <el-auto-resizer>
          <template #default="{ width, height }">
            <HotaVirtualTable :columns="example.columns" :action-column="example.action" :data="virtualRows" row-key="id"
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
import HotaVirtualTable from "../../../components/table/virtual-table.vue";
import TableActions from "../../../components/table/actions.vue";
import { tableActions, useTableActionPreview } from "../table-action-preview.ts";

export default {
  name: "GalleryTableV2Sample",
  components: { HotaVirtualTable },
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
    function actionColumn(actionCount: number) {
      return {
        key: "actions", title: "操作", width: 112, fixed: "right" as const,
        cellRenderer: ({ rowData }: { rowData: VirtualRow }) => h(TableActions, {
          actions: tableActions.slice(0, actionCount),
          onAction: (action: string) => showTableAction(rowData, action),
        }),
      };
    }
    const indexColumn = {
      key: "index", auxiliary: true, title: "序号", width: 64, align: "center",
      cellRenderer: ({ rowIndex }: { rowIndex: number }) => rowIndex + 1,
    };
    const selectionColumn = {
      key: "selection", auxiliary: true, width: 56, align: "center",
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
    ].map(example => ({ ...example, action: actionColumn(example.actionCount) }));
    return { tableRowHeight, virtualRows, virtualTableExamples, tableActionDialog };
  },
};
</script>

<style>
.official-virtual { height:12rem; }
</style>
