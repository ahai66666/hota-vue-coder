<template>
  <section class="gallery-box gallery-stack" data-block="card">
    <section v-if="!variant || variant === 'titled'" class="gallery-stack" aria-labelledby="card-block-titled">
      <h2 id="card-block-titled">有标题</h2>
      <div class="gallery-chart-grid">
        <TitledCard v-for="example in chartCards" :key="example.id" :title="example.title">
          <CircularChartRight :example="example" />
        </TitledCard>
        <TitledCard title="升级总进度">
          <CircularChartRight :example="upgradeProgress">
            <template #side>
              <el-timeline class="hota-task-timeline hota-task-timeline--small gallery-upgrade-progress-timeline"
                aria-label="设备升级状态">
                <el-timeline-item :timestamp="`成功 ${successful.value} 台 · 失败 ${failed.value} 台`" data-task-state="completed">
                  已完成
                </el-timeline-item>
                <el-timeline-item :timestamp="`设备总数 ${total} 台`" data-task-state="pending" hollow>
                  未开始
                </el-timeline-item>
              </el-timeline>
            </template>
          </CircularChartRight>
        </TitledCard>
        <TitledCard title="版本分布">
          <template #actions>
            <el-link class="hota-link-with-arrow" href="#blocks/card-block/titled" @click.prevent="versionListOpen = true">
              <span>查看全部</span>
              <Icon name="chevron-right" size="1rem" aria-hidden="true" />
            </el-link>
          </template>
          <div class="gallery-chart-frame">
            <Chart :option="versionChart.option" :style="{ height: versionChart.plotHeight }"
              @rendered="onVersionChartRendered" />
            <div class="gallery-chart-center" :style="{ left: versionChart.centerSummary.left, top: versionChart.centerSummary.top }">
              <span class="gallery-chart-center-value">{{ versionChart.centerSummary.value }}</span>
              <span class="gallery-chart-center-label">{{ versionChart.centerSummary.label }}</span>
            </div>
          </div>
          <ChartBottomLegend :legend="versionChart.bottomLegend" label="版本图例" />
        </TitledCard>
      </div>
      <div class="gallery-chart-grid">
        <TitledCard v-for="example in stackedCharts" :key="example.id" :title="example.title">
          <template #actions>
            <template v-if="example.id === 'stacked-area'">
              <el-select v-model="trendVersion" class="hota-select--borderless" aria-label="系统版本">
                <el-option label="全部版本" value="all" />
                <el-option v-for="version in versions" :key="version.name" :label="version.name" :value="version.name" />
              </el-select>
              <el-select v-model="trendDays" class="hota-select--borderless" aria-label="时间区间">
                <el-option v-for="days in [7, 14, 30]" :key="days" :label="'最近 ' + days + ' 天'" :value="days" />
              </el-select>
            </template>
            <el-text v-else type="info" class="hota-text-description">近一周数据</el-text>
          </template>
          <p class="gallery-chart-axis-unit">单位：{{ example.axisUnit }}</p>
          <Chart class="gallery-chart" :option="example.option" @rendered="onStackedChartRendered(example.id, $event)" />
          <ChartBottomLegend :legend="example.bottomLegend" layout="axis"
            :selection="stackedLegendSelection[example.id]"
            @action="(type, name) => handleStackedLegendAction(example.id, type, name)" />
        </TitledCard>
      </div>
      <el-dialog v-model="versionListOpen" title="全部版本" width="min(480px, 90vw)">
        <HotaDataTable :data="versions"
          :columns="[{ key: 'name', title: '版本' }, { key: 'value', title: '设备数量（台）' }]" />
      </el-dialog>
      <DeviceGroupExample />
      <DeviceTableCard title="设备列表" :records="sampleRecords" :selectable="false" :show-toolbar="false">
        <template #actions>
          <el-button size="large" @click="openDevicePage('list')">查看全部</el-button>
        </template>
      </DeviceTableCard>
    </section>
    <section v-if="!variant || variant === 'untitled'" class="gallery-stack" aria-labelledby="card-block-untitled">
      <h2 id="card-block-untitled">无标题</h2>
      <section v-if="!example" class="gallery-card-example" aria-labelledby="untitled-card-one">
        <h3 id="untitled-card-one">卡片一 · 设备信息</h3>
        <DeviceInfoCard name="核心交换机 01" title-href="#patterns/third-level-page" :tags="deviceTags" :fields="deviceFields" />
      </section>
      <section v-if="!example || example === 'device-description-card'" class="gallery-card-example" aria-labelledby="untitled-card-two">
        <h3 id="untitled-card-two">卡片二 · 设备说明</h3>
        <el-switch v-model="descriptionCollapsible" active-text="显示折叠按钮" aria-label="显示折叠按钮" />
        <DeviceInfoCard name="核心交换机 02" :tags="deviceTags" description="部署于台北机房，负责核心网络接入。" :fields="deviceDescriptionFields"
          :collapsible="descriptionCollapsible">
          <template #actions>
            <ButtonActions size="large" aria-label="核心交换机 02 操作"
              :primary-action="{ id: 'details', label: '查看详情' }"
              :secondary-actions="[{ id: 'list', label: '设备列表' }]"
              @action="openDevicePage" />
          </template>
        </DeviceInfoCard>
      </section>
      <section v-if="!example || example === 'device-table-card'" class="gallery-card-example" aria-labelledby="untitled-card-three">
        <h3 id="untitled-card-three">卡片三 · 设备表格</h3>
        <el-radio-group v-model="selectable" aria-label="表格卡片配置">
          <el-radio :value="true">带复选框</el-radio>
          <el-radio :value="false">无复选框</el-radio>
        </el-radio-group>
        <DeviceTableCard :records="sampleRecords" :selectable="selectable" :row-filter="deviceRowFilter">
          <template #advanced-filter>
            <AdvancedFilter v-model="deviceFilters" :fields="deviceFilterFields" @save="saveDeviceFilters" />
          </template>
        </DeviceTableCard>
      </section>
      <section v-if="!example || example === 'tabbed-device-table-card'" class="gallery-card-example" aria-labelledby="tabbed-device-table-example">
        <h3 id="tabbed-device-table-example">设备表格 · 带页签</h3>
        <TabbedDeviceTableCard v-model="activeDeviceTab" :tabs="deviceTableTabs" />
      </section>
      <section v-if="!example" class="gallery-card-example" aria-labelledby="untitled-card-four">
        <h3 id="untitled-card-four">卡片四 · 步骤条</h3>
        <StepsCard :steps="cardSteps" :active="1" />
      </section>
    </section>
  </section>
</template>

<script lang="ts">
import { computed, ref, toRaw } from "vue";
import { ElMessage } from "element-plus";
import AdvancedFilter from "../../../components/advanced-filter/index.vue";
import Chart from "../../../../assets/shared/chart.js";
import { Icon } from "../../../../assets/shared/icon.js";
import { sampleRecords } from "../../../api/preview.ts";
import ButtonActions from "../../../components/button-actions/index.vue";
import DeviceGroupExample from "./device-group-example.vue";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import StepsCard from "../../../components/card-block/steps-card.vue";
import TabbedDeviceTableCard from "../../../components/card-block/tabbed-device-table-card.vue";
import { addPieSeparators, addVerticalStackSpacing, chartExamples, createCircularChartExample, createWeeklyTaskBarExample } from "../../chart-options.ts";
import ChartBottomLegend from "../chart/chart-bottom-legend.vue";
import CircularChartRight from "../chart/circular-chart-right.vue";
import HotaDataTable from "../../../components/table/index.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";

export default {
  name: "GalleryCardBlockSample",
  components: { AdvancedFilter, ButtonActions, Chart, ChartBottomLegend, CircularChartRight, DeviceGroupExample, DeviceInfoCard, DeviceTableCard, HotaDataTable, Icon, StepsCard, TabbedDeviceTableCard, TitledCard },
  props: { variant: String, example: String },
  setup() {
    const selectable = ref(true);
    const deviceFilters = ref<{ location?: string | null; status?: string | null }>({});
    const deviceFilterFields = ([
      { id: "location", label: "区域" },
      { id: "status", label: "状态" },
    ] as const).map(field => ({
      ...field,
      options: [...new Set(sampleRecords.map(row => row[field.id]))].map(value => ({ label: value, value })),
    }));
    const deviceRowFilter = computed(() => {
      const { location, status } = deviceFilters.value;
      return (row: typeof sampleRecords[number]) =>
        (!location || row.location === location) && (!status || row.status === status);
    });

    function saveDeviceFilters(values: typeof deviceFilters.value) {
      try {
        localStorage.setItem("hota-card-table-saved-filters", JSON.stringify(values));
        ElMessage.success("筛选条件已保存到此浏览器");
      } catch {
        ElMessage.error("筛选条件保存失败");
      }
    }
    const activeDeviceTab = ref("all");
    const deviceStatusTabs = [
      { id: "online", label: "在线设备", status: "在线" },
      { id: "maintenance", label: "维护中设备", status: "维护中" },
      { id: "offline", label: "离线设备", status: "离线" },
    ];
    const deviceTableTabs = [
      { id: "all", label: "全部设备", records: sampleRecords },
      ...deviceStatusTabs.map(tab => ({
        id: tab.id,
        label: tab.label,
        records: sampleRecords.filter(row => row.status === tab.status),
      })),
    ];
    const descriptionCollapsible = ref(true);
    const cardSteps = [
      { id: "create", title: "创建" },
      { id: "review", title: "审核" },
      { id: "complete", title: "完成" },
    ];
    function openDevicePage(action: string) {
      window.location.hash = action === "details" ? "#patterns/third-level-page" : "#patterns/second-level-page";
    }
    const deviceTags = [{ id: "latest", label: "最新获得", color: "purple" }];
    const deviceFields = [
      { id: "address", label: "管理地址", value: "192.168.1.10" },
      { id: "location", label: "区域", value: "台北机房" },
      { id: "owner", label: "负责人", value: "网络运维组" },
      { id: "version", label: "固件版本", value: "V2.1.0" },
    ];
    const upgradeResults = [
      { name: "成功", value: 92, color: "var(--color-success)" },
      { name: "失败", value: 8, color: "var(--color-error)" },
      { name: "待升级", value: 25, color: "var(--gray-10)" },
    ];
    const deviceDescriptionFields = [
      { id: "address", label: "管理地址", value: "192.168.1.11" },
      ...deviceFields.slice(1),
      { id: "status", label: "状态", value: "在线" },
      { id: "rack", label: "机柜", value: "A02" },
      { id: "ports", label: "端口数量", value: "48" },
    ];
    const [successful, failed, pending] = upgradeResults;
    const executed = successful.value + failed.value;
    const total = executed + pending.value;
    const upgradeProgress = createCircularChartExample("doughnut", {
      data: [
        { name: "已完成", value: executed, color: "var(--blue-50)" },
        { name: "未执行", value: pending.value, color: "var(--gray-10)" },
      ],
      summary: { value: total ? Math.round(100 * executed / total) : 0, unit: "%", label: "总进度" },
      legendPlacement: "right",
      selectableLegend: false,
    });
    const upgradeSuccessRate = executed
      ? { value: Math.round(100 * successful.value / executed), unit: "%", label: "成功率" }
      : { value: "—", label: "成功率" };
    const versions = [
      { name: "7.0.0.42 SP27", value: 56 },
      { name: "7.0.0.42 SP26", value: 34 },
      { name: "7.0.0.42 SP25", value: 24 },
      { name: "7.0.0.41 SP24", value: 18 },
      { name: "7.0.0.41 SP23", value: 14 },
      { name: "7.0.0.40 SP22", value: 12 },
    ];
    const versionListOpen = ref(false);
    const versionExample = createCircularChartExample("doughnut", {
      data: versions,
      legendPlacement: "bottom",
      showLegendValues: true,
      selectableLegend: false,
      summary: { value: versions.length, label: "版本数量" },
    });
    const versionChart = {
      ...versionExample,
      centerSummary: versionExample.centerSummary!,
      bottomLegend: versionExample.bottomLegend!,
    };
    function onVersionChartRendered(chart: Parameters<typeof addPieSeparators>[0]) {
      addPieSeparators(chart, "pie");
    }
    const trendVersion = ref("all");
    const trendDays = ref(7);
    const versionTotal = versions.reduce((sum, version) => sum + version.value, 0);
    const dateFormat = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" });
    function recentDateLabels(count: number) {
      const today = new Date();
      return Array.from({ length: count }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - (count - index - 1));
        return dateFormat.format(date);
      });
    }
    const stackedExamples = [
      ...chartExamples.filter(example => example.id === "stacked-area"),
      createWeeklyTaskBarExample(recentDateLabels(7)),
    ];
    const stackedLegendSelection = ref<Record<string, Record<string, boolean>>>({});
    const stackedCharts = computed(() => {
      const version = versions.find(({ name }) => name === trendVersion.value);
      const ratio = version ? version.value / versionTotal : 1;
      const daysAgo = Array.from({ length: trendDays.value }, (_, index) => trendDays.value - index - 1);
      const dates = recentDateLabels(trendDays.value);
      return stackedExamples.map(example => {
        if (example.id !== "stacked-area") return example;
        return {
          ...example,
          option: {
            ...example.option,
            xAxis: { ...example.option.xAxis, data: dates },
            // Updating filter data should retain visibility without rebuilding the chart on a legend click.
            legend: { ...example.option.legend, selected: toRaw(stackedLegendSelection.value)[example.id] ?? {} },
            series: example.option.series.map(series => ({
              ...series,
              data: daysAgo.map(days => {
                const weeklyValue = series.data[series.data.length - 1 - (days % series.data.length)];
                const historyFactor = 1 - Math.floor(days / series.data.length) * 0.08;
                return Math.round(weeklyValue * historyFactor * ratio);
              }),
            })),
          },
        };
      });
    });
    type ChartInstance = Parameters<typeof addVerticalStackSpacing>[0];
    const stackedChartInstances = new Map<string, ChartInstance>();
    function onStackedChartRendered(id: string, chart: ChartInstance) {
      if (id === "stacked-bar") addVerticalStackSpacing(chart);
      stackedChartInstances.set(id, chart);
      stackedLegendSelection.value[id] = {};
      chart.on("legendselectchanged", (event: { selected: Record<string, boolean> }) => {
        stackedLegendSelection.value[id] = event.selected;
      });
    }
    function handleStackedLegendAction(id: string, type: string, name: string) {
      const chart = stackedChartInstances.get(id);
      if (!chart || chart.isDisposed()) return;
      chart.dispatchAction(type === "legendToggleSelect" ? { type, name } : { type, seriesName: name });
    }

    const chartCards = [
      createCircularChartExample("doughnut", { legendPlacement: "right", showLegendValues: true }),
      createCircularChartExample("pie", { legendPlacement: "right", showLegendValues: true }),
      {
        ...createCircularChartExample("doughnut", {
          data: upgradeResults,
          summary: upgradeSuccessRate,
          legendPlacement: "right",
          showLegendValues: true,
          selectableLegend: false,
        }),
        id: "upgrade-success-rate",
        title: "升级成功率",
      },
    ];

    return {
      chartCards, stackedCharts, trendVersion, trendDays, stackedLegendSelection, onStackedChartRendered, handleStackedLegendAction,
      versionChart, versions, versionListOpen, onVersionChartRendered, upgradeProgress, successful, failed, total, deviceTags, deviceFields, cardSteps,
      deviceDescriptionFields, descriptionCollapsible, selectable, sampleRecords, openDevicePage,
      activeDeviceTab, deviceTableTabs, deviceFilters, deviceFilterFields, deviceRowFilter, saveDeviceFilters,
    };
  },
};
</script>

<style>
.gallery-card-example {
  display: grid;
  gap: var(--spacing-2);
  min-inline-size: 0;
}

.gallery-box .gallery-card-example > h3 {
  margin: 0;
}

.gallery-upgrade-progress-timeline.is-start {
  padding-inline-start: 0;
  min-inline-size: 0;
}

.gallery-upgrade-progress-timeline > .el-timeline-item:last-child {
  padding-block-end: 0;
}

[aria-labelledby="card-block-titled"] > .hota-section,
[aria-labelledby="card-block-titled"] > .gallery-chart-grid > .hota-section {
  align-content: start;
}

[data-block="card"] .gallery-chart-grid > .hota-section {
  --gallery-chart-card-insets: calc(2 * var(--spacing-4));
}

.gallery-box[data-block="card"] {
  background: var(--gray-10);
}
</style>
