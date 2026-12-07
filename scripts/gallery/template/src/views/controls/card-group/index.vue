<template>
  <section class="gallery-stack" data-block="card-group">
    <h2 v-if="!example || example === 'device-statistic-tabs'">卡片页签 · 切换表格数据</h2>
    <div v-if="!example || example === 'device-statistic-tabs'" class="gallery-card-tabs-stage">
      <CardGroup v-model="activeTab" :tabs="tabs">
        <template #tab="{ tab }">
          <SectionCard class="hota-section--flat hota-card-tabs__label">
            <DeviceStatistic :title="tab.label" :value="tab.records.length" :icon-tone="tab.iconTone" />
          </SectionCard>
        </template>
        <template #default="{ tab }">
          <DeviceTableCard :records="tab.records" @status-change="updateStatus" />
        </template>
      </CardGroup>
    </div>
    <h2 v-if="!example || example === 'card-content-tabs'">卡片页签 · 切换内容卡片</h2>
    <div v-if="!example || example === 'card-content-tabs'" class="gallery-card-tabs-stage">
      <CardGroup v-model="activeContentTab" :tabs="contentTabs">
        <template #default="{ tab }">
          <TitledCard :title="tab.title">
            <p>{{ tab.content }}</p>
          </TitledCard>
        </template>
      </CardGroup>
    </div>
    <div v-if="!example || example === 'device-group-columns'" class="gallery-row">
      <h2 id="card-group-columns-title">设备分组</h2>
      <el-switch v-model="fillGroupHeight" active-text="固定高度" aria-label="固定高度" />
    </div>
    <div v-if="!example || example === 'device-group-columns'" class="gallery-card-tabs-stage"
      :style="fillGroupHeight ? { blockSize: '26rem' } : undefined">
      <CardGroupColumns :fill-height="fillGroupHeight" aria-labelledby="card-group-columns-title">
        <template #left>
          <DeviceGroupExample :selected-id="selectedGroup.id" @select="selectedGroup = $event" />
        </template>
        <template #right-top>
          <DeviceInfoCard v-if="featured" :name="featured.name"
            :description="`部署于${featured.location}，当前分组为「${selectedGroup.label}」。`"
            :fields="featuredFields" :collapsible="false">
            <template #actions>
              <ButtonActions size="large" role="group" :aria-label="`${featured.name} 操作`"
                :secondary-actions="featuredActions" @action="handleFeaturedAction" />
            </template>
          </DeviceInfoCard>
          <SectionCard v-else :title="selectedGroup.label" class="hota-section--flat">
            <el-empty description="该分组暂无设备" />
          </SectionCard>
        </template>
        <template #right-bottom>
          <DeviceTableCard :key="selectedGroup.id" :aria-label="`${selectedGroup.label}设备表格`" class="gallery-card-table--compact-search"
            :records="regionalRecords" @status-change="updateStatus">
            <template #columns>
              <el-table-column v-for="(column, index) in visibleRegionalColumns" :key="column.key + '-' + index"
                :prop="column.key" :label="column.title" :min-width="column.minWidth">
                <template #default="{ row }">
                  <StatusTag v-if="column.key === 'upgradeStatus'" :text="row.upgradeStatus.label" :tone="row.upgradeStatus.tone" />
                  <StatusTag v-else-if="column.key === 'onlineStatus'" :text="row.status === '离线' ? '离线' : '在线'"
                    :tone="row.status === '离线' ? 'neutral' : 'success'" />
                  <template v-else>{{ row[column.key] }}</template>
                </template>
              </el-table-column>
            </template>
            <template #operation-header>
              <TableColumnSettings :columns="regionalColumns" :hidden="hiddenRegionalColumns"
                @toggle="setRegionalColumnVisibility" @move="moveRegionalColumn" />
            </template>
            <template #row-actions="{ row }">
              <TableActions :actions="regionalRowActions" @action="showTableAction(row, $event)" />
            </template>
          </DeviceTableCard>
        </template>
      </CardGroupColumns>
    </div>
  </section>
  <el-dialog v-model="tableActionDialog.open" :title="tableActionDialog.title" width="min(400px, 90vw)">
    <p>{{ tableActionDialog.message }}</p>
    <template #footer>
      <el-button type="primary" @click="tableActionDialog.open = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts">
import { computed, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import ButtonActions from "../../../components/button-actions/index.vue";
import { sampleRecords } from "../../../api/preview.ts";
import CardGroup from "../../../components/card-group/index.vue";
import CardGroupColumns from "../../../components/card-group/columns.vue";
import DeviceGroupExample from "../card-block/device-group-example.vue";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import SectionCard from "../../../components/section-card/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";

import StatusTag from "../../../components/status-tag/index.vue";
import TableActions from "../../../components/table/actions.vue";
import TableColumnSettings from "../table-column-settings.vue";
import { tableActions, useTableActionPreview } from "../table-action-preview.ts";

export default {
  name: "GalleryCardGroupSample",
  props: { example: String },
  components: { ButtonActions, CardGroup, CardGroupColumns, DeviceGroupExample, DeviceInfoCard, SectionCard, DeviceStatistic, DeviceTableCard,
    StatusTag, TableActions, TableColumnSettings, TitledCard },
  setup() {
    const fillGroupHeight = ref(false);
    const activeContentTab = ref("overview");
    const contentTabs = [
      { id: "overview", label: "设备概览", title: "设备部署", content: "核心交换机部署于台北机房，负责核心网络接入。" },
      { id: "schedule", label: "维护计划", title: "下次维护", content: "周五 22:00 开始固件升级，预计维护 30 分钟。" },
      { id: "contact", label: "运维联系", title: "设备负责人", content: "网络运维组负责设备巡检、告警处理和故障排查。" },
    ];
    const activeTab = ref("online");
    const groups = [
      { id: "online", label: "在线设备", iconTone: "green", status: "在线" },
      { id: "maintenance", label: "维护中设备", iconTone: "orange", status: "维护中" },
      { id: "offline", label: "离线设备", iconTone: "red", status: "离线" },
      { id: "all", label: "全部设备", iconTone: "blue" },
    ];
    const records = ref(sampleRecords);
    const selectedGroup = ref<{ id: string; label: string; region: string; children?: unknown[] }>({
      id: "static-0", label: sampleRecords[0].location, region: sampleRecords[0].location, children: [],
    });
    const featured = computed(() => regionalRecords.value[0]);
    const managementAddress = computed(() => featured.value ? `192.168.1.${10 + featured.value.id}` : "");
    const featuredActions = [
      { id: "list", label: "设备列表" },
      { id: "details", label: "查看详情" },
      { id: "copy-address", label: "复制管理地址" },
    ];
    const featuredFields = computed(() => {
      const device = featured.value;
      if (!device) return [];
      return [
        { id: "address", label: "管理地址", value: managementAddress.value },
        { id: "location", label: "区域", value: device.location },
        { id: "owner", label: "负责人", value: "网络运维组" },
        { id: "firmware", label: "固件版本", value: "V2.1.0" },
        { id: "status", label: "状态", value: device.status },
        { id: "rack", label: "机柜", value: "A" + String(device.id + 1).padStart(2, "0") },
        { id: "ports", label: "端口数量", value: "48" },
      ];
    });
    const upgradeStatuses = [
      { label: "升级成功", tone: "success" },
      { label: "升级中", tone: "info" },
      { label: "待升级", tone: "neutral" },
      { label: "升级失败", tone: "error" },
    ];
    const staticMembership: Record<string, readonly number[]> = {
      "static-0-0": [4, 10, 16, 22],
      "static-0-1": [1, 7, 13, 19, 25],
      "static-1-0": [5, 8, 14, 20, 26],
      "static-2-0": [6, 9, 15, 21],
    };
    const regionalRecords = computed(() => {
      const { id, region, children } = selectedGroup.value;
      const areaDevices = records.value.filter(row => row.location === region)
        .map(row => ({ ...row, upgradeStatus: upgradeStatuses[(row.id - 1) % upgradeStatuses.length] }));
      if (children) return areaDevices;
      if (id === "dynamic-0-0") return areaDevices.filter(row => row.name.startsWith("交换机") && row.status === "在线");
      if (id === "dynamic-1-0") return areaDevices.filter(row => row.upgradeStatus.label === "待升级");
      if (id === "dynamic-2-0") return areaDevices.slice(-3);
      return areaDevices.filter(row => staticMembership[id]?.includes(row.id));
    });
    const regionalColumns = ref([
      { key: "name", title: "设备名称", minWidth: 100 },
      { key: "upgradeStatus", title: "升级状态", minWidth: 104 },
      { key: "onlineStatus", title: "在线状态", minWidth: 100 },
      { key: "location", title: "区域", minWidth: 100 },
      { key: "status", title: "状态", minWidth: 80 },
    ]);
    const hiddenRegionalColumns = reactive(new Set<string>());
    const visibleRegionalColumns = computed(() =>
      regionalColumns.value.filter(column => !hiddenRegionalColumns.has(column.key)));
    const regionalRowActions = tableActions.slice(0, 1);
    const { tableActionDialog, showTableAction } = useTableActionPreview();

    function setRegionalColumnVisibility(key: string, visible: boolean) {
      if (visible) hiddenRegionalColumns.delete(key);
      else hiddenRegionalColumns.add(key);
    }

    function moveRegionalColumn(key: string, index: number) {
      const columns = regionalColumns.value;
      const from = columns.findIndex(column => column.key === key);
      if (from !== index) columns.splice(index, 0, ...columns.splice(from, 1));
    }
    const tabs = computed(() => groups.map(group => ({
      id: group.id,
      label: group.label,
      iconTone: group.iconTone,
      records: group.status ? records.value.filter(row => row.status === group.status) : records.value,
    })));

    function updateStatus({ ids, status }: { ids: (string | number)[]; status: string }) {
      const changed = new Set(ids);
      records.value = records.value.map(row => changed.has(row.id) ? { ...row, status } : row);
    }

    async function handleFeaturedAction(action: string) {
      if (action === "copy-address") {
        try {
          await navigator.clipboard.writeText(managementAddress.value);
          ElMessage.success("已复制管理地址");
        } catch {
          ElMessage.error("复制管理地址失败");
        }
        return;
      }
      if (action === "details" && featured.value) {
        showTableAction(featured.value, "details");
        return;
      }
      window.location.hash = "#patterns/second-level-page";
    }

    return {
      activeTab, tabs, activeContentTab, contentTabs, fillGroupHeight, selectedGroup, featured, featuredFields, featuredActions, regionalRecords, updateStatus, handleFeaturedAction,
      visibleRegionalColumns, regionalColumns, hiddenRegionalColumns, setRegionalColumnVisibility, moveRegionalColumn,
      regionalRowActions, tableActionDialog, showTableAction,
    };
  },
};
</script>
