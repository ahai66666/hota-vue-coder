<template>
  <section class="gallery-stack" data-pattern="second-level-page">
    <SecondLevelPage v-model:collapsed="collapsed" title="设备详情"
      :device-overview="{ name: device.name, description: device.description, fields: deviceFields }" class="gallery-first-level-page"
      @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <PatternMenu :collapsed="isCollapsed" active="设备详情" />
      </template>
      <template #breadcrumb>
        <HotaBreadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备详情</el-breadcrumb-item>
        </HotaBreadcrumb>
      </template>

      <TabbedDeviceTableCard v-model="activeDeviceTab" :tabs="deviceStatusTabs" />
      <HotaAlert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
    </SecondLevelPage>
  </section>
</template>

<script lang="ts">

import HotaBreadcrumb from "../../../components/breadcrumb/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import { ref } from "vue";
import PatternMenu from "../first-level-page/navigation.vue";
import SecondLevelPage from "../../second-level-page/index.vue";
import { deviceStatusTabs, getOverviewDevices } from "../../../api/preview.ts";
import TabbedDeviceTableCard from "../../../components/card-block/tabbed-device-table-card.vue";

export default {
  name: "GallerySecondLevelPageSample",
  components: { HotaBreadcrumb, HotaAlert, PatternMenu, SecondLevelPage, TabbedDeviceTableCard },
  setup() {
    const collapsed = ref(false);
    const showAccount = ref(false);
    const activeDeviceTab = ref("all");
    const [device] = getOverviewDevices();
    const deviceFields = [
      { id: "address", label: "管理地址", value: device.address },
      { id: "location", label: "区域", value: device.location },
      { id: "owner", label: "负责人", value: device.owner },
      { id: "version", label: "固件版本", value: device.version },
    ];
    return { collapsed, showAccount, device, deviceFields, activeDeviceTab, deviceStatusTabs };
  },
};
</script>
