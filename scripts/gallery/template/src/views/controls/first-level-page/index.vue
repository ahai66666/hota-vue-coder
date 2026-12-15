<template>
  <section class="gallery-stack" data-pattern="first-level-page">
    <div class="gallery-row">
      <el-switch v-model="showTitleDescription" active-text="显示标题描述" aria-label="显示标题描述" />
      <el-switch v-model="showTitleButton" active-text="显示标题右侧按钮" aria-label="显示标题右侧按钮" />
    </div>
    <FirstLevelPage v-model:collapsed="collapsed" :title="activePage" title-tag="h2" class="gallery-first-level-page"
      account-name="管理员" @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <el-menu :collapse="isCollapsed" :collapse-transition="false" :default-active="activePage"
          aria-label="一级页面导航" @select="activePage = $event">
          <el-menu-item index="设备概览">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备概览</template>
          </el-menu-item>
          <el-menu-item index="设备列表">
            <Icon name="server-filled" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备列表</template>
          </el-menu-item>
          <el-menu-item index="运维报表">
            <Icon name="file-chart-column" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>运维报表</template>
          </el-menu-item>
        </el-menu>
      </template>
      <template v-if="showTitleDescription" #title-description>演示数据</template>
      <template v-if="showTitleButton" #title-actions>
        <el-button size="large" @click="refreshCards">刷新</el-button>
      </template>

      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
      <template v-if="activePage === '设备概览'">
        <TitledCard title="设备统计" statistics>
          <DeviceStatistic title="设备总数" :value="listRecords.length" icon-tone="blue" />
          <DeviceStatistic title="在线设备" :value="counts.online" icon-tone="green" />
          <DeviceStatistic title="维护中" :value="counts.maintenance" icon-tone="orange" />
          <DeviceStatistic title="离线设备" :value="counts.offline" icon-tone="red" />
        </TitledCard>
        <SectionCard title="设备信息" class="hota-section--flat">
          <FormBlock :fields="deviceFields" readonly />
        </SectionCard>
      </template>
      <DeviceTableCard v-else-if="activePage === '设备列表'" :records="listRecords" :selectable="false"
        :initial-query="listQuery" @query-change="listQuery = $event" />
      <SectionCard v-else title="运行报告" class="hota-section--flat">
        <p>本周已完成 {{ completedUpgrades }} 台设备升级。</p>
      </SectionCard>
    </FirstLevelPage>
  </section>
</template>

<script lang="ts">
import TitledCard from "../../../components/card-block/titled-card.vue";
import { computed, ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import FirstLevelPage from "../../first-level-page/index.vue";
import SectionCard from "../../../components/section-card/index.vue";
import FormBlock from "../../../components/form-block/index.vue";
import { sampleRecords } from "../../../api/preview.ts";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryFirstLevelPageSample",
  components: { TitledCard, FirstLevelPage, SectionCard, FormBlock, DeviceStatistic, DeviceTableCard, Icon },
  setup() {
    const activePage = ref("设备概览");
    const collapsed = ref(false);
    const showTitleDescription = ref(false);
    const showTitleButton = ref(false);
    const showAccount = ref(false);
    const completedUpgrades = ref(100);
    const listQuery = ref({});
    const listRecords = ref([...sampleRecords]);
    const counts = computed(() => ({
      online: listRecords.value.filter(row => row.status === "在线").length,
      maintenance: listRecords.value.filter(row => row.status === "维护中").length,
      offline: listRecords.value.filter(row => row.status === "离线").length,
    }));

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
    return { activePage, collapsed, showTitleDescription, showTitleButton, showAccount, deviceFields, counts, completedUpgrades, listRecords, listQuery, refreshCards };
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
</style>
