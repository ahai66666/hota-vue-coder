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
    <div v-if="!example || example === 'device-group-columns'" class="gallery-row">
      <h2 id="card-group-columns-title">设备分组</h2>
      <el-switch v-model="fillGroupHeight" active-text="固定高度" aria-label="固定高度" />
    </div>
    <div v-if="!example || example === 'device-group-columns'" class="gallery-card-tabs-stage"
      :class="fillGroupHeight ? 'gallery-group-fixed' : 'gallery-group-auto'">
      <CardGroupColumns :fill-height="fillGroupHeight" aria-labelledby="card-group-columns-title">
        <template #left>
          <DeviceGroupExample :selected-id="selectedGroup.id" @select="selectedGroup = $event" />
        </template>
        <template #right-top>
          <DeviceInfoCard v-if="featured" :name="featured.name"
            :description="`部署于${featured.location}，当前分组为「${selectedGroup.label}」。${selectedGroup.description || ''}`"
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
          <div ref="groupTable" class="gallery-group-table" tabindex="-1" :aria-label="`分组设备列表：${selectedGroup.label}`">
            <DeviceTableCard :key="selectedGroup.id" :aria-label="`${selectedGroup.label}设备表格`" class="gallery-card-table--compact-search"
              :records="regionalRecords" :columns="regionalColumns" @status-change="updateStatus">
              <template #cell="{ row, field }">
                <StatusTag v-if="field.key === 'upgradeStatus'" :text="row.upgradeStatus" :tone="row.upgradeTone" />
                <StatusTag v-else-if="field.key === 'onlineStatus'" :text="row.onlineStatus"
                  :tone="row.status === '离线' ? 'neutral' : 'success'" />
                <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
              </template>
              <template #row-actions="{ row }">
                <TableActions :actions="regionalRowActions" @action="openDeviceDetails(row)" />
              </template>
            </DeviceTableCard>
          </div>
        </template>
      </CardGroupColumns>
    </div>
  </section>
  <DeviceRecordDrawer v-model="drawerOpen" :record="detailDevice" :groups="detailGroups" />
</template>

<script lang="ts">
import { computed, ref } from "vue";
import { ElMessage } from "element-plus";
import ButtonActions from "../../../components/button-actions/index.vue";
import { devicesInGroup, groupDeviceRecords } from "../../../api/group-devices.ts";
import type { GroupRule } from "../../../api/group-devices.ts";
import CardGroup from "../../../components/card-group/index.vue";
import CardGroupColumns from "../../../components/card-group/columns.vue";
import DeviceGroupExample from "../card-block/device-group-example.vue";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import SectionCard from "../../../components/section-card/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import StatusTag from "../../../components/status-tag/index.vue";
import TableActions from "../../../components/table/actions.vue";
import { tableActions } from "../table-action-preview.ts";
import DeviceRecordDrawer from "../device-record-drawer.vue";

export default {
  name: "GalleryCardGroupSample",
  props: { example: String },
  components: { ButtonActions, CardGroup, CardGroupColumns, DeviceGroupExample, DeviceInfoCard, SectionCard, DeviceStatistic, DeviceTableCard,
    StatusTag, TableActions, DeviceRecordDrawer },
  setup() {
    const fillGroupHeight = ref(false);
    const activeTab = ref("online");
    const groups = [
      { id: "online", label: "在线设备", iconTone: "green", status: "在线" },
      { id: "maintenance", label: "维护中设备", iconTone: "orange", status: "维护中" },
      { id: "offline", label: "离线设备", iconTone: "red", status: "离线" },
      { id: "all", label: "全部设备", iconTone: "blue" },
    ];
    const records = ref(groupDeviceRecords);
    const selectedGroup = ref<{ id: string; label: string; description?: string; region: string; children?: unknown[]; rule?: GroupRule }>({
      id: "static-0", label: groupDeviceRecords[0].location, region: groupDeviceRecords[0].location, children: [],
    });
    const featured = computed(() => regionalRecords.value[0]);
    const managementAddress = computed(() => featured.value?.address ?? "");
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
    const regionalRecords = computed(() => devicesInGroup(records.value, selectedGroup.value));
    const groupTable = ref<HTMLElement>();
    const drawerOpen = ref(false);
    const detailDevice = ref<typeof groupDeviceRecords[number]>();
    const detailGroups = ref<{ name: string; type: "static" | "dynamic"; level: string; joinedAt: string }[]>([]);

    function openDeviceDetails(row: typeof groupDeviceRecords[number]) {
      const group = selectedGroup.value;
      detailDevice.value = row;
      detailGroups.value = [{
        name: group.label, type: group.id.startsWith("dynamic-") ? "dynamic" : "static",
        level: group.children ? "一级" : "二级", joinedAt: "—",
      }];
      drawerOpen.value = true;
    }

    const regionalColumns = ref([
      { key: "name", title: "设备名称", minWidth: 100 },
      { key: "upgradeStatus", title: "升级状态", minWidth: 104 },
      { key: "onlineStatus", title: "在线状态", minWidth: 100 },
      { key: "location", title: "区域", minWidth: 100 },
      { key: "status", title: "状态", minWidth: 80 },
    ]);
    const regionalRowActions = tableActions.slice(0, 1);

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
        openDeviceDetails(featured.value);
        return;
      }
      groupTable.value?.focus();
      groupTable.value?.scrollIntoView({ block: "nearest" });
    }

    return {
      activeTab, tabs, fillGroupHeight, selectedGroup, featured, featuredFields, featuredActions, regionalRecords, updateStatus, handleFeaturedAction,
      regionalColumns,
      regionalRowActions, groupTable, drawerOpen, detailDevice, detailGroups, openDeviceDetails,
    };
  },
};
</script>

<style>
.gallery-group-fixed {
  block-size: calc(100dvh - 4rem);
}
.gallery-group-auto {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-block-size: calc(100dvh - 4rem);
}
.gallery-group-table {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}
</style>
