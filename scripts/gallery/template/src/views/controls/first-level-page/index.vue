<template>
  <section class="gallery-stack" data-pattern="first-level-page">
    <div class="gallery-row">
      <HotaSwitch v-model="showTitleDescription" active-text="显示标题描述" aria-label="显示标题描述" />
      <HotaSwitch v-model="showTitleButton" active-text="显示标题右侧按钮" aria-label="显示标题右侧按钮" />
    </div>
    <FirstLevelPage v-model:collapsed="collapsed" :title="activePage" title-tag="h2" class="gallery-first-level-page" :class="{ 'gallery-first-level-page--list': view === 'list' }"
      account-name="管理员" @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <PatternMenu :collapsed="isCollapsed" :active="activePage" />
      </template>
      <template v-if="showTitleDescription" #title-description>演示数据</template>
      <template v-if="showTitleButton" #title-actions>
        <HotaButton size="large" @click="refreshCards">刷新</HotaButton>
      </template>

      <HotaAlert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
      <template v-if="activePage === '设备概览'">
        <TitledCard title="设备统计" statistics>
          <DeviceStatistic title="设备总数" :value="listRecords.length" icon-tone="blue" />
          <DeviceStatistic title="在线设备" :value="counts.online" icon-tone="green" />
          <DeviceStatistic title="维护中" :value="counts.maintenance" icon-tone="orange" />
          <DeviceStatistic title="离线设备" :value="counts.offline" icon-tone="red" />
        </TitledCard>
        <TitledCard title="设备信息">
          <FormBlock :fields="deviceFields" readonly />
        </TitledCard>
        <TitledCard title="机房设备分布">
          <HotaDataTable :data="regions" :columns="regionColumns" row-key="location" />
        </TitledCard>
        <DeviceTableCard title="设备清单" :records="listRecords" :selectable="false" />
      </template>
      <DeviceTableCard v-else-if="activePage === '设备列表'" :records="listRecords" :selectable="false"
        :initial-query="listQuery" @query-change="listQuery = $event" />
      <TitledCard v-else title="运行报告">
        <p>本周已完成 {{ completedUpgrades }} 台设备升级。</p>
      </TitledCard>
    </FirstLevelPage>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaSwitch from "../../../components/switch/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import HotaDataTable from "../../../components/table/index.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";
import { computed, ref } from "vue";
import PatternMenu from "../first-level-page/navigation.vue";
import FirstLevelPage from "../../first-level-page/index.vue";
import FormBlock from "../../../components/form-block/index.vue";
import { sampleRecords } from "../../../api/preview.ts";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryFirstLevelPageSample",
  components: { HotaButton, HotaSwitch, HotaAlert, HotaDataTable, TitledCard, FirstLevelPage, FormBlock, DeviceStatistic, DeviceTableCard, PatternMenu },
  props: { view: String },
  setup(props) {
    const activePage = computed(() => props.view === "list" ? "设备列表" : props.view === "report" ? "运维报表" : "设备概览");
    const collapsed = ref(false);
    const showTitleDescription = ref(false);
    const showTitleButton = ref(false);
    const showAccount = ref(false);
    const completedUpgrades = ref(100);
    const listQuery = ref({});
    const listRecords = ref([...sampleRecords]);
    function summarize(records: typeof sampleRecords) {
      return {
        online: records.filter(row => row.status === "在线").length,
        maintenance: records.filter(row => row.status === "维护中").length,
        offline: records.filter(row => row.status === "离线").length,
      };
    }
    const counts = computed(() => summarize(listRecords.value));
    const regions = computed(() => [...new Set(listRecords.value.map(row => row.location))].map(location => {
      const records = listRecords.value.filter(row => row.location === location);
      return { location, total: records.length, ...summarize(records) };
    }));
    const regionColumns = [
      { key: "location", title: "机房", minWidth: 120 },
      { key: "total", title: "设备总数" },
      { key: "online", title: "在线" },
      { key: "maintenance", title: "维护中" },
      { key: "offline", title: "离线" },
    ];

    function refreshCards() {
      if (activePage.value === "设备概览" || activePage.value === "设备列表") {
        listRecords.value = listRecords.value.map((row, index) => index === 0
          ? { ...row, status: row.status === "在线" ? "维护中" : "在线" }
          : row);
      } else {
        completedUpgrades.value = completedUpgrades.value === 100 ? 104 : 100;
      }
    }

    const deviceFields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "location", label: "区域", value: "台北机房" },
      { id: "owner", label: "负责人", value: "网络运维组" },
      { id: "version", label: "固件版本", value: "V2.1.0" },
    ];
    return { regions, regionColumns, activePage, collapsed, showTitleDescription, showTitleButton, showAccount, deviceFields, counts, completedUpgrades, listRecords, listQuery, refreshCards };
  },
};
</script>

<style>
.gallery-first-level-page {
  block-size: 30rem;
  border-radius: var(--radius-container);
  overflow: hidden;
  border: var(--border-width-thin) solid var(--divider);
}
.gallery-first-level-page--list {
  block-size: max(24rem, calc(100dvh - 4rem));
}
</style>
