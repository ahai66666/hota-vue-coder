<template>
  <section class="gallery-stack" data-pattern="second-level-page">
    <SecondLevelPage v-model:collapsed="collapsed" title="设备详情" class="gallery-first-level-page"
      @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <el-menu :collapse="isCollapsed" :collapse-transition="false" default-active="devices" aria-label="二级页面导航">
          <el-menu-item index="devices" @click="openOverview">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备概览</template>
          </el-menu-item>
        </el-menu>
      </template>
      <template #breadcrumb>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备详情</el-breadcrumb-item>
        </el-breadcrumb>
      </template>

      <DeviceInfoCard :name="device.name" :description="device.description" :fields="deviceFields" />
      <TabbedDeviceTableCard v-model="activeDeviceTab" :tabs="deviceStatusTabs" />
      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
    </SecondLevelPage>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import SecondLevelPage from "../../second-level-page/index.vue";
import { deviceStatusTabs, getOverviewDevices } from "../../../api/preview.ts";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import TabbedDeviceTableCard from "../../../components/card-block/tabbed-device-table-card.vue";

export default {
  name: "GallerySecondLevelPageSample",
  components: { Icon, SecondLevelPage, DeviceInfoCard, TabbedDeviceTableCard },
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
    function openOverview() {
      window.location.hash = "#patterns/first-level-page";
    }
    return { collapsed, showAccount, device, deviceFields, activeDeviceTab, deviceStatusTabs, openOverview };
  },
};
</script>
