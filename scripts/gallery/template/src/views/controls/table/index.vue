<template>
  <section class="gallery-box gallery-stack" data-component="table">
    <p class="gallery-note">点击带排序图标的列头，按升序、降序、取消排序依次切换。点击另一列会切换排序字段。</p>
    <section v-for="example in tableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'table-' + example.id">
      <h2 :id="'table-' + example.id">{{ example.label }}</h2>
      <el-table :data="example.id === 'index' ? wideTableRows : tableRows"
        :highlight-current-row="example.id !== 'selection'" row-key="id" style="width:100%">
        <el-table-column v-if="example.id === 'index'" type="index" label="序号" :width="example.auxWidth ?? 64" align="center" />
        <el-table-column v-else-if="example.id === 'selection'" type="selection" :width="example.auxWidth ?? 56" align="center" />
        <el-table-column v-for="(column, index) in visibleDataColumns(example)" :key="column.key + '-' + index"
          :prop="column.key" :label="column.title" :min-width="column.minWidth" :width="column.width"
          :sortable="column.key === 'name' || column.key === 'location'"
          :sort-orders="['ascending', 'descending', null]"
          :class-name="example.id === 'plain' && index === 0 ? 'hota-table-leading-data' : ''">
          <template #header>
            {{ column.title }}
            <TableColumnResize v-if="index === 0 && example.id !== 'plain'" previous :min-width="48"
              :title="example.id === 'index' ? '序号' : '复选框'" @resize="example.auxWidth = $event" />
            <TableColumnResize :title="column.title" @resize="column.width = $event" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="112" fixed="right">
          <template #header>
            <TableColumnSettings :columns="example.columns" :hidden="example.hidden"
              :show-when-fits="example.showColumnSettingsWhenFits"
              @toggle="(key, visible) => setColumnVisibility(example.hidden, key, visible)"
              @move="(key, index) => moveTableColumn(example.columns, key, index)" />
          </template>
          <template #default="{ row }">
            <TableActions :actions="tableActions.slice(0, example.actionCount)" @action="showTableAction(row, $event)" />
          </template>
        </el-table-column>
      </el-table>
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
import { reactive } from "vue";
import TableColumnResize from "../table-column-resize.vue";
import TableActions from "../../../components/table/actions.vue";
import TableColumnSettings from "../table-column-settings.vue";
import { sampleRecords } from "../../../api/preview.ts";
import { tableActions, useTableActionPreview } from "../table-action-preview.ts";

export default {
  name: "GalleryTableSample",
  components: { TableActions, TableColumnResize, TableColumnSettings },
  setup() {
    const { tableActionDialog, showTableAction } = useTableActionPreview();
    const tableRows = sampleRecords.slice(0, 5).map((row, index) =>
      index === 4 ? { ...row, name: "网关 05 · 高雄数据中心机房核心网络接入设备" } : row);
    const wideTableRows = tableRows.map(row => ({
      ...row,
      deviceType: row.id % 2 ? "工业网关" : "核心交换机",
      ip: "192.168.10." + (100 + row.id),
      model: row.id % 2 ? "GW-2400" : "SW-4800",
      firmware: row.id % 2 ? "v2.8.1" : "v3.1.0",
      owner: ["运维一组", "网络平台主管组", "现场支持组"][(row.id - 1) % 3],
      lastSeen: `2026-11-28 09:${String(row.id * 7).padStart(2, "0")}`,
      assetCode: "NET-" + String(row.id).padStart(4, "0"),
    }));
    const wideTableColumns = [
      { key: "deviceType", title: "设备类型", minWidth: 128 },
      { key: "ip", title: "IP 地址", minWidth: 156 },
      { key: "model", title: "型号", minWidth: 120 },
      { key: "firmware", title: "固件版本", minWidth: 128 },
      { key: "owner", title: "负责团队", minWidth: 148 },
      { key: "lastSeen", title: "最后在线时间", minWidth: 184 },
      { key: "assetCode", title: "资产编号", minWidth: 136 },
    ];
    const tableExamples = [
      { id: "plain", label: "无辅助列", actionCount: 1, showColumnSettingsWhenFits: false },
      { id: "index", label: "序号", actionCount: 3, showColumnSettingsWhenFits: false },
      { id: "selection", label: "复选框多选", actionCount: 4, showColumnSettingsWhenFits: true },
    ].map(example => reactive({
      ...example,
      auxWidth: undefined as number | undefined,
      hidden: reactive(new Set<string>()),
      columns: reactive([
        { key: "name", title: "设备名称", minWidth: 135 },
        { key: "location", title: "区域", minWidth: 130 },
        { key: "status", title: "状态", minWidth: 110 },
        ...(example.id === "index" ? wideTableColumns.map(column => ({ ...column })) : []),
      ] as Array<{ key: string; title: string; minWidth?: number; width?: number }>),
    }));
    function visibleDataColumns(example: (typeof tableExamples)[number]) {
      return example.columns.filter(column => !example.hidden.has(column.key));
    }
    function moveTableColumn(columns: (typeof tableExamples)[number]["columns"], key: string, index: number) {
      const from = columns.findIndex(column => column.key === key);
      if (from !== index) columns.splice(index, 0, ...columns.splice(from, 1));
    }
    function setColumnVisibility(hidden: Set<string>, key: string, visible: boolean) {
      if (visible) hidden.delete(key);
      else hidden.add(key);
    }
    return { tableRows, wideTableRows, tableExamples, visibleDataColumns, moveTableColumn, setColumnVisibility, tableActionDialog, showTableAction, tableActions };
  },
};
</script>
