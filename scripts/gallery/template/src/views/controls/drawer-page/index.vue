<template>
  <section class="gallery-stack" data-pattern="drawer-page">
    <DrawerPage v-model:collapsed="collapsed" title="设备列表"
      account-name="管理员" class="gallery-drawer-page" @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <HotaMenu :collapsed="isCollapsed" model-value="devices" aria-label="二级页面导航">
          <el-menu-item index="devices">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备列表</template>
          </el-menu-item>
        </HotaMenu>
      </template>
      <template #breadcrumb>
        <HotaBreadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备列表</el-breadcrumb-item>
        </HotaBreadcrumb>
      </template>

      <HotaAlert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
      <CardGroup v-model="activePageTab" :tabs="tabs">
        <template #tab="{ tab }">
          <SectionCard class="hota-section--flat hota-card-tabs__label">
            <DeviceStatistic :title="tab.label" :value="tab.records.length" :icon-tone="tab.iconTone" />
          </SectionCard>
        </template>
        <template #default="{ tab }">
          <DeviceTableCard :records="tab.records" link-names @name-click="openDeviceDetails"
            @status-change="updateStatus" />
        </template>
      </CardGroup>

      <template #drawer>
        <DeviceDetailDrawer v-if="selectedDevice && deviceDetails" :key="selectedDevice.id"
          v-model="drawerOpen" :device-name="selectedDevice.name" v-bind="deviceDetails"
          :groups="selectedGroups" @action="openDeviceAction" />

        <HotaDialog v-model="deviceActionOpen" append-to-body
          :title="deviceAction === 'delete' ? '删除设备' : '加入分组'" :status="deviceAction === 'delete' ? 'error' : undefined"
          :primary-action="{ id: 'confirm', type: deviceAction === 'delete' ? 'danger' : 'primary', label: deviceAction === 'delete' ? '删除' : '加入', disabled: deviceAction !== 'delete' && !selectedGroupName }"
          @action="applyDeviceAction">
          <p v-if="deviceAction === 'delete'">确认从示例列表删除「{{ selectedDevice?.name }}」？</p>
          <HotaSelect v-else v-model="selectedGroupName" placeholder="请选择分组" aria-label="选择分组">
            <el-option v-for="group in availableGroups" :key="group.name" :label="group.name" :value="group.name"
              :disabled="selectedGroups.some(item => item.name === group.name)" />
          </HotaSelect>
        </HotaDialog>
      </template>
    </DrawerPage>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import HotaMenu from "../../../components/menu/index.vue";
import HotaBreadcrumb from "../../../components/breadcrumb/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { computed, ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import { sampleRecords } from "../../../api/preview.ts";
import DrawerPage from "../../drawer-page/index.vue";
import CardGroup from "../../../components/card-group/index.vue";
import DeviceDetailDrawer from "../../../components/device-detail-drawer/index.vue";
import SectionCard from "../../../components/section-card/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";

export default {
  name: "GalleryDrawerPageSample",
  components: { HotaSelect, HotaMenu, HotaBreadcrumb, HotaAlert, HotaDialog,
    Icon, DrawerPage, CardGroup, DeviceDetailDrawer, SectionCard, DeviceStatistic, DeviceTableCard,
  },
  setup() {
    const collapsed = ref(false);
    const drawerOpen = ref(false);
    const showAccount = ref(false);
    const activePageTab = ref("online");
    const records = ref(sampleRecords);
    type DeviceRecord = typeof sampleRecords[number];
    type DeviceGroup = { name: string; type: "static" | "dynamic"; level: string; joinedAt: string };
    const deviceId = ref<DeviceRecord["id"]>();
    const selectedDevice = computed(() => records.value.find(row => row.id === deviceId.value));
    const deviceDetails = computed(() => {
      const row = selectedDevice.value;
      if (!row) return undefined;
      return {
        serialNumber: "HOTA-" + String(row.id).padStart(5, "0"),
        systemVersion: "V2.1.0",
        statusFields: [
          { id: "upgrade-status", label: "系统升级状态", value: "升级成功" },
          { id: "upgrade-time", label: "更新升级时间", value: "2026-12-02 16:20" },
          { id: "registered-at", label: "设备注册时间", value: "2026-11-21 10:15" },
          { id: "last-active", label: "最新活跃时间", value: "2026-12-03 09:42" },
        ],
        fields: [
          { id: "model", label: "型号代码", value: row.name.startsWith("网关") ? "HOTA GW-01" : "HOTA SW-48" },
          { id: "mac", label: "MAC地址", value: "02:00:00:00:00:" + row.id.toString(16).padStart(2, "0").toUpperCase() },
          { id: "ip", label: "IP地址", value: "192.168.1." + (row.id + 9) },
          { id: "login-user", label: "登录用户", value: "管理员" },
        ],
        upgradeLogs: [{ time: "2026-12-02 16:20", action: "V2.1.0", result: "成功" }],
        userLogs: [{ time: "2026-12-03 09:42", user: "管理员", action: "同步设备状态", result: "成功" }],
        remark: "部署于" + row.location + "，当前状态：" + row.status + "。",
      };
    });
    const availableGroups = [
      { name: "核心网络", type: "static", level: "一级" },
      { name: "重点巡检", type: "static", level: "二级" },
    ] as const;
    const addedGroups = ref<Record<number, DeviceGroup[]>>({});
    const selectedGroups = computed<DeviceGroup[]>(() => {
      const row = selectedDevice.value;
      if (!row) return [];
      return [
        { name: row.location, type: "dynamic", level: "二级", joinedAt: "2026-11-21 10:32" },
        ...(addedGroups.value[row.id] ?? []),
      ];
    });
    const deviceActionOpen = ref(false);
    const deviceAction = ref("");
    const selectedGroupName = ref("");
    const groups = [
      { id: "online", label: "在线设备", iconTone: "green", status: "在线" },
      { id: "maintenance", label: "维护中设备", iconTone: "orange", status: "维护中" },
      { id: "offline", label: "离线设备", iconTone: "red", status: "离线" },
      { id: "all", label: "全部设备", iconTone: "blue" },
    ];
    const tabs = computed(() => groups.map(group => ({
      ...group,
      records: group.status ? records.value.filter(row => row.status === group.status) : records.value,
    })));
    function updateStatus({ ids, status }: { ids: (string | number)[]; status: string }) {
      const changed = new Set(ids);
      records.value = records.value.map(row => changed.has(row.id) ? { ...row, status } : row);
    }
    function openDeviceDetails(row: DeviceRecord) {
      deviceId.value = row.id;
      drawerOpen.value = true;
    }
    function openDeviceAction(action: string) {
      deviceAction.value = action;
      selectedGroupName.value = "";
      deviceActionOpen.value = true;
    }
    function applyDeviceAction(action: string) {
      deviceActionOpen.value = false;
      const row = selectedDevice.value;
      if (action !== "confirm" || !row) return;
      if (deviceAction.value === "delete") {
        drawerOpen.value = false;
        records.value = records.value.filter(item => item.id !== row.id);
        delete addedGroups.value[row.id];
        return;
      }
      const group = availableGroups.find(item => item.name === selectedGroupName.value);
      if (!group || selectedGroups.value.some(item => item.name === group.name)) return;
      const joinedAt = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Taipei" }).slice(0, 16);
      addedGroups.value[row.id] = [...(addedGroups.value[row.id] ?? []), { ...group, joinedAt }];
    }
    return {
      collapsed, drawerOpen, showAccount, activePageTab, tabs,
      selectedDevice, deviceDetails, selectedGroups, availableGroups, deviceActionOpen, deviceAction, selectedGroupName,
      updateStatus, openDeviceDetails, openDeviceAction, applyDeviceAction,
    };
  },
};
</script>

<style>
.gallery-drawer-page {
  block-size: 34rem;
  border-radius: var(--radius-container);
  overflow: hidden;
  border: var(--border-width-thin) solid var(--divider);
}
</style>
