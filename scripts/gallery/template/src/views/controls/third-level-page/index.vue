<template>
  <section class="gallery-stack" data-pattern="third-level-page">
    <div class="gallery-row">
      <el-radio-group v-model="mode" aria-label="三级页面展示方式">
        <el-radio-button label="breadcrumb">三级面包屑页面</el-radio-button>
        <el-radio-button label="drawer">抽屉承载三级内容</el-radio-button>
      </el-radio-group>
    </div>

    <ThirdLevelPage v-if="mode === 'breadcrumb'" v-model:collapsed="collapsed" title="设备详情" :device-overview="deviceOverview"
      account-name="管理员" class="gallery-third-level-page" @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <el-menu :collapse="isCollapsed" :collapse-transition="false" default-active="devices" aria-label="三级页面导航">
          <el-menu-item index="devices" @click="openSecondLevel">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备列表</template>
          </el-menu-item>
        </el-menu>
      </template>
      <template #breadcrumb>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item><a href="#patterns/third-level-page?mode=list">设备列表</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备详情</el-breadcrumb-item>
        </el-breadcrumb>
      </template>

      <template #device-actions>
        <ButtonActions size="large" aria-label="设备说明操作"
          :secondary-actions="[{ id: 'list', label: '设备列表' }]" @action="openSecondLevel" />
      </template>
      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
      <SectionCard class="hota-section--flat gallery-third-level-page__empty-card" aria-label="场景自定义卡片占位" />
    </ThirdLevelPage>

    <SecondLevelPage v-else v-model:collapsed="collapsed" title="设备列表"
      account-name="管理员" class="gallery-third-level-page" @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <el-menu :collapse="isCollapsed" :collapse-transition="false" default-active="devices" aria-label="二级页面导航">
          <el-menu-item index="devices">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备列表</template>
          </el-menu-item>
        </el-menu>
      </template>
      <template #breadcrumb>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备列表</el-breadcrumb-item>
        </el-breadcrumb>
      </template>

      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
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

      <DeviceDetailDrawer v-if="selectedDevice && deviceDetails" :key="selectedDevice.id"
        v-model="drawerOpen" :device-name="selectedDevice.name" v-bind="deviceDetails"
        :groups="selectedGroups" @action="openDeviceAction" />

      <el-dialog v-model="deviceActionOpen" append-to-body
        :title="deviceAction === 'delete' ? '删除设备' : '加入分组'" width="min(400px, 90vw)">
        <p v-if="deviceAction === 'delete'">确认从示例列表删除「{{ selectedDevice?.name }}」？</p>
        <el-select v-else v-model="selectedGroupName" placeholder="请选择分组" aria-label="选择分组">
          <el-option v-for="group in availableGroups" :key="group.name" :label="group.name" :value="group.name"
            :disabled="selectedGroups.some(item => item.name === group.name)" />
        </el-select>
        <template #footer>
          <ButtonActions size="large"
            :primary-action="{ id: 'confirm', label: deviceAction === 'delete' ? '删除' : '加入', disabled: deviceAction !== 'delete' && !selectedGroupName }"
            :secondary-actions="[{ id: 'cancel', label: '取消' }]"
            @action="applyDeviceAction" />
        </template>
      </el-dialog>
    </SecondLevelPage>
  </section>
</template>

<script lang="ts">
import { computed, ref, watch } from "vue";
import type { PropType } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import { sampleRecords, getOverviewDevices } from "../../../api/preview.ts";
import SecondLevelPage from "../../second-level-page/index.vue";
import ThirdLevelPage from "../../third-level-page/index.vue";
import ButtonActions from "../../../components/button-actions/index.vue";
import CardGroup from "../../../components/card-group/index.vue";
import DeviceDetailDrawer from "../../../components/device-detail-drawer/index.vue";
import SectionCard from "../../../components/section-card/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";

export default {
  name: "GalleryThirdLevelPageSample",
  components: {
    Icon, SecondLevelPage, ThirdLevelPage, ButtonActions, CardGroup, DeviceDetailDrawer, SectionCard, DeviceStatistic, DeviceTableCard,
  },
  props: { deviceRoute: Object as PropType<{ id?: string; list?: boolean }> },
  setup(props) {
    const mode = ref("breadcrumb");
    watch(() => props.deviceRoute, route => {
      mode.value = route?.list ? "drawer" : "breadcrumb";
    }, { immediate: true });
    const collapsed = ref(false);
    const drawerOpen = ref(false);
    const showAccount = ref(false);
    const activePageTab = ref("online");
    const records = ref(sampleRecords);
    const overviewDevices = getOverviewDevices();
    const deviceOverview = computed(() => {
      const device = overviewDevices.find(item => item.id === props.deviceRoute?.id) ?? overviewDevices[1];
      return {
        name: device.name,
        description: device.description,
        tags: [{ id: "latest", label: "最新获得", color: "purple" }],
        fields: [
          { id: "address", label: "管理地址", value: device.address },
          { id: "location", label: "区域", value: device.location },
          { id: "owner", label: "负责人", value: device.owner },
          { id: "version", label: "固件版本", value: device.version },
          { id: "status", label: "状态", value: device.status },
        ],
      };
    });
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
    watch(mode, () => {
      drawerOpen.value = false;
      deviceActionOpen.value = false;
    });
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
    function openSecondLevel() {
      window.location.hash = "#patterns/third-level-page?mode=list";
    }
    return {
      mode, collapsed, drawerOpen, showAccount, activePageTab, tabs, deviceOverview,
      selectedDevice, deviceDetails, selectedGroups, availableGroups, deviceActionOpen, deviceAction, selectedGroupName,
      updateStatus, openDeviceDetails, openDeviceAction, applyDeviceAction, openSecondLevel,
    };
  },
};
</script>

<style>
.gallery-third-level-page {
  block-size: 34rem;
  border-radius: var(--radius-container);
  overflow: hidden;
  border: var(--border-width-thin) solid var(--divider);
}

.gallery-third-level-page__empty-card {
  min-block-size: 15rem;
}
</style>
