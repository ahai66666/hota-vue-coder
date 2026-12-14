<template>
  <section class="gallery-stack" data-pattern="third-level-page">
    <ThirdLevelPage v-model:collapsed="collapsed" title="设备详情" :device-overview="deviceOverview"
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
          <el-breadcrumb-item><a href="#patterns/drawer-page">设备列表</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备详情</el-breadcrumb-item>
        </el-breadcrumb>
      </template>

      <template #device-actions>
        <ButtonActions size="large" aria-label="设备说明操作"
          :secondary-actions="[{ id: 'list', label: '设备列表' }]" @action="openSecondLevel" />
      </template>
      <TitledCard title="设备状态分布">
        <Chart :option="statusChart" style="height: 12rem" />
      </TitledCard>
      <TabbedDeviceTableCard v-model="activeDeviceTab" :tabs="deviceStatusTabs" />
      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
    </ThirdLevelPage>
  </section>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import type { PropType } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import Chart from "../../../../assets/shared/chart.js";
import { deviceStatusTabs, getOverviewDevices } from "../../../api/preview.ts";
import ThirdLevelPage from "../../third-level-page/index.vue";
import ButtonActions from "../../../components/button-actions/index.vue";
import TabbedDeviceTableCard from "../../../components/card-block/tabbed-device-table-card.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";

export default {
  name: "GalleryThirdLevelPageSample",
  components: { Icon, ThirdLevelPage, ButtonActions, Chart, TabbedDeviceTableCard, TitledCard },
  props: { deviceRoute: Object as PropType<{ id?: string }> },
  setup(props) {
    const collapsed = ref(false);
    const showAccount = ref(false);
    const activeDeviceTab = ref("all");
    const statusTabs = deviceStatusTabs.slice(1);
    const statusChart = {
      aria: { enabled: true },
      tooltip: { trigger: "axis" },
      grid: { left: 8, right: 8, top: 16, bottom: 8, containLabel: true },
      xAxis: { type: "category", data: statusTabs.map(tab => tab.label) },
      yAxis: { type: "value", minInterval: 1 },
      series: [{
        name: "设备数量",
        type: "bar",
        barMaxWidth: 32,
        itemStyle: { color: "var(--blue-50)" },
        data: statusTabs.map(tab => tab.records.length),
      }],
    };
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
    function openSecondLevel() {
      window.location.hash = "#patterns/drawer-page";
    }
    return { collapsed, showAccount, deviceOverview, activeDeviceTab, deviceStatusTabs, statusChart, openSecondLevel };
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
</style>
