<template>
  <section class="gallery-box gallery-stack" data-component="table">
    <p class="gallery-note">点击带排序图标的列头，按升序、降序、取消排序依次切换。点击另一列会切换排序字段。拖动表头分隔线调整它左侧的列宽。向右拉宽，向左缩窄。</p>
    <section v-for="example in tableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'table-' + example.id">
      <h2 :id="'table-' + example.id">{{ example.label }}</h2>
      <HotaDataTable :data="example.id === 'index' ? wideTableRows : tableRows" :columns="example.columns"
        :leading="example.id === 'plain' ? undefined : example.id"
        :show-column-settings-when-fits="example.showColumnSettingsWhenFits"
        :highlight-current-row="example.id !== 'selection'" row-key="id">
        <template #row-actions="{ row }">
          <TableActions :actions="tableActions.slice(0, example.actionCount)" @action="showTableAction(row, $event)" />
        </template>
      </HotaDataTable>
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
import HotaDataTable from "../../../components/table/index.vue";
import TableActions from "../../../components/table/actions.vue";
import { sampleRecords } from "../../../api/preview.ts";
import { tableActions, useTableActionPreview } from "../table-action-preview.ts";

export default {
  name: "GalleryTableSample",
  components: { HotaDataTable, TableActions },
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
    ].map(example => ({ ...example, columns: [
      { key: "name", title: "设备名称", minWidth: 135, sortable: true },
      { key: "location", title: "区域", minWidth: 130, sortable: true },
      { key: "status", title: "状态", minWidth: 110 },
      ...(example.id === "index" ? wideTableColumns : []),
    ] }));
    return { tableRows, wideTableRows, tableExamples, tableActionDialog, showTableAction, tableActions };
  },
};
</script>
