<template>
  <section class="gallery-box gallery-stack" data-block="card">
    <TitledCard v-if="(!variant || variant === 'titled') && (!example || example === 'device-statistic-card')" title="设备统计">
      <div class="gallery-device-statistics">
        <DeviceStatistic title="设备总数" :value="128" icon-tone="blue" />
        <DeviceStatistic title="在线设备" :value="96" icon-tone="green" />
        <DeviceStatistic title="维护中" :value="12" icon-tone="orange" />
        <DeviceStatistic title="离线设备" :value="20" icon-tone="red" />
      </div>
    </TitledCard>
    <section v-if="(!variant || variant === 'titled') && (!example || example === 'tabbed-device-table-card')" class="gallery-stack" aria-labelledby="card-block-titled">
      <h2 id="card-block-titled">有标题</h2>
      <template v-if="!example">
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
      </template>
      <section class="gallery-card-example" aria-labelledby="tabbed-device-table-example">
        <h3 id="tabbed-device-table-example">设备表格 · 带页签</h3>
        <TabbedDeviceTableCard v-model="activeDeviceTab" :tabs="deviceTableTabs" link-names
          @name-click="openTabbedDevice" />
        <DeviceRecordDrawer v-model="tabbedDrawerOpen" :record="tabbedDevice" />
      </section>
    </section>
    <section v-if="!variant || variant === 'untitled'" class="gallery-stack" aria-labelledby="card-block-untitled">
      <h2 id="card-block-untitled">无标题</h2>
      <section v-if="!example" class="gallery-card-example" aria-labelledby="untitled-card-one">
        <h3 id="untitled-card-one">卡片一 · 设备信息</h3>
        <DeviceInfoCard :name="overviewDevice.name" :title-href="'#patterns/third-level-page?device=' + overviewDevice.id" :tags="deviceTags" :fields="deviceFields" />
      </section>
      <section v-if="!example || example === 'device-description-card'" class="gallery-card-example" aria-labelledby="untitled-card-two">
        <h3 id="untitled-card-two">卡片二 · 设备说明</h3>
        <el-switch v-model="descriptionCollapsible" active-text="显示折叠按钮" aria-label="显示折叠按钮" />
        <DeviceInfoCard :name="descriptionDevice.name" :tags="deviceTags" :description="descriptionDevice.description" :fields="deviceDescriptionFields"
          :collapsible="descriptionCollapsible">
          <template #actions>
            <ButtonActions size="large" :aria-label="descriptionDevice.name + ' 操作'"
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
        <DeviceTableCard :records="cardDevices" :columns="deviceColumns" :selectable="selectable"
          :row-filter="deviceRowFilter" :batch-actions="deviceBatchActions" @batch-action="openDeviceBatch">
          <template #advanced-filter>
            <AdvancedFilter v-model="deviceFilters" :fields="deviceFilterFields" @save="saveDeviceFilters" />
          </template>
        </DeviceTableCard>
        <el-dialog v-model="deviceBatchOpen" :title="deviceBatchTitle"
          :width="deviceBatchAction === 'delete' ? '300px' : undefined"
          :class="{ 'hota-dialog-custom-content': deviceBatchAction !== 'delete' }">
          <template v-if="deviceBatchAction === 'delete'" #header="{ titleId, titleClass }">
            <span :id="titleId" :class="[titleClass, 'hota-dialog-title']" role="heading" aria-level="2">
              <Icon class="hota-dialog-status hota-dialog-status--error" name="dialog-error" size="var(--size_level12)" />
              <span>{{ deviceBatchTitle }}</span>
            </span>
          </template>
          <p v-if="deviceBatchAction === 'delete'">确定删除选中的 {{ deviceBatchIds.length }} 台设备？</p>
          <el-form v-else label-position="top" @submit.prevent="confirmDeviceBatch">
            <el-form-item v-if="deviceBatchAction === 'remark'" label="备注">
              <el-input v-model="deviceBatchValue" type="textarea" :rows="3" placeholder="请输入备注" />
            </el-form-item>
            <el-form-item v-else label="目标分组">
              <el-select v-model="deviceBatchValue" placeholder="请选择分组" style="width: 100%">
                <el-option v-for="group in deviceGroups" :key="group" :label="group" :value="group" />
              </el-select>
            </el-form-item>
          </el-form>
          <template #footer>
            <ButtonActions size="large" :primary-action="deviceBatchConfirm"
              :secondary-actions="[{ id: 'cancel', label: '取消' }]" @action="handleDeviceBatchAction" />
          </template>
        </el-dialog>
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
import { groupDeviceRecords } from "../../../api/group-devices.ts";
import { sampleRecords, getCardDevices, getOverviewDevices } from "../../../api/preview.ts";
import ButtonActions from "../../../components/button-actions/index.vue";
import DeviceGroupExample from "./device-group-example.vue";
import DeviceRecordDrawer from "../device-record-drawer.vue";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import StepsCard from "../../../components/card-block/steps-card.vue";
import TabbedDeviceTableCard from "../../../components/card-block/tabbed-device-table-card.vue";
import { addPieSeparators, addVerticalStackSpacing, chartExamples, createCircularChartExample, createWeeklyTaskBarExample } from "../../chart-options.ts";
import ChartBottomLegend from "../chart/chart-bottom-legend.vue";
import CircularChartRight from "../chart/circular-chart-right.vue";
import HotaDataTable from "../../../components/table/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";

export default {
  name: "GalleryCardBlockSample",
  components: { AdvancedFilter, ButtonActions, Chart, ChartBottomLegend, CircularChartRight, DeviceGroupExample, DeviceInfoCard, DeviceRecordDrawer, DeviceStatistic, DeviceTableCard, HotaDataTable, Icon, StepsCard, TabbedDeviceTableCard, TitledCard },
  props: { variant: String, example: String },
  setup() {
    const selectable = ref(true);
    const cardDevices = ref(getCardDevices());
    const deviceColumns = [
      { key: "name", title: "设备名称", minWidth: 110 },
      { key: "code", title: "设备代码", minWidth: 108, filterable: true },
      { key: "type", title: "设备类型", minWidth: 100, filterable: true },
      { key: "location", title: "区域", minWidth: 100, filterable: true },
      { key: "status", title: "状态", minWidth: 84, filterable: true },
      { key: "address", title: "管理地址", minWidth: 128 },
      { key: "remark", title: "备注", minWidth: 110 },
      { key: "group", title: "分组", minWidth: 100 },
    ] as const;
    const filterColumns = deviceColumns.filter(column => "filterable" in column);
    const deviceFilters = ref<Record<string, (string | number)[]>>({});
    const deviceFilterFields = computed(() => filterColumns.map(({ key, title }) => ({
      id: key, label: title,
      options: [...new Set(cardDevices.value.map(row => row[key]))].map(value => ({ label: value, value })),
    })));
    const deviceRowFilter = computed(() => {
      const activeFilters = filterColumns.filter(({ key }) => deviceFilters.value[key]?.length)
        .map(({ key }) => ({ key, value: deviceFilters.value[key] }));
      return (row: typeof cardDevices.value[number]) =>
        activeFilters.every(({ key, value }) => value.includes(row[key]));
    });

    const deviceBatchActions = [
      { id: "remark", label: "批量备注" },
      { id: "delete", label: "批量删除" },
      { id: "group", label: "批量加入分组" },
    ] as const;
    type BatchActionId = typeof deviceBatchActions[number]["id"];
    const deviceGroups = ["核心网络", "接入网络", "机房监控"];
    const deviceBatchOpen = ref(false);
    const deviceBatchAction = ref<BatchActionId>("remark");
    const deviceBatchIds = ref<number[]>([]);
    const deviceBatchValue = ref("");
    const deviceBatchTitle = computed(() => deviceBatchActions.find(action => action.id === deviceBatchAction.value)?.label);

    const deviceBatchConfirm = computed(() => deviceBatchAction.value === "delete"
      ? { id: "confirm", label: "删除", type: "danger" as const }
      : { id: "confirm", label: "确定", disabled: !deviceBatchValue.value.trim() });

    function handleDeviceBatchAction(action: string) {
      if (action === "cancel") deviceBatchOpen.value = false;
      else confirmDeviceBatch();
    }

    function openDeviceBatch({ action, ids }: { action: BatchActionId; ids: number[] }) {
      deviceBatchAction.value = action;
      deviceBatchIds.value = ids;
      deviceBatchValue.value = "";
      deviceBatchOpen.value = true;
    }

    function confirmDeviceBatch() {
      const action = deviceBatchAction.value;
      const value = deviceBatchValue.value.trim();
      if (action !== "delete" && !value) return;
      const selected = new Set(deviceBatchIds.value);
      if (action === "delete") {
        cardDevices.value = cardDevices.value.filter(row => !selected.has(row.id));
      } else {
        cardDevices.value = cardDevices.value.map(row => selected.has(row.id) ? { ...row, [action]: value } : row);
      }
      deviceBatchOpen.value = false;
    }

    function saveDeviceFilters(values: typeof deviceFilters.value) {
      try {
        localStorage.setItem("hota-card-table-saved-filters", JSON.stringify(values));
        ElMessage.success("筛选条件已保存到此浏览器");
      } catch {
        ElMessage.error("筛选条件保存失败");
      }
    }
    const activeDeviceTab = ref("all");
    const tabbedDrawerOpen = ref(false);
    const tabbedDevice = ref<typeof groupDeviceRecords[number]>();
    function openTabbedDevice(row: typeof groupDeviceRecords[number]) {
      tabbedDevice.value = row;
      tabbedDrawerOpen.value = true;
    }
    const deviceStatusTabs = [
      { id: "online", label: "在线设备", status: "在线" },
      { id: "maintenance", label: "维护中设备", status: "维护中" },
      { id: "offline", label: "离线设备", status: "离线" },
    ];
    const deviceTableTabs = [
      { id: "all", label: "全部设备", records: groupDeviceRecords },
      ...deviceStatusTabs.map(tab => ({
        id: tab.id,
        label: tab.label,
        records: groupDeviceRecords.filter(row => row.status === tab.status),
      })),
    ];
    const descriptionCollapsible = ref(true);
    const cardSteps = [
      { id: "create", title: "创建" },
      { id: "review", title: "审核" },
      { id: "complete", title: "完成" },
    ];
    function openDevicePage(action: string) {
      window.location.hash = action === "details"
        ? "#patterns/third-level-page?device=" + encodeURIComponent(descriptionDevice.id)
        : "#patterns/drawer-page";
    }
    const deviceTags = [{ id: "latest", label: "最新获得", color: "purple" }];
    const [overviewDevice, descriptionDevice] = getOverviewDevices();
    function overviewFields(device: typeof overviewDevice) {
      return [
        { id: "address", label: "管理地址", value: device.address },
        { id: "location", label: "区域", value: device.location },
        { id: "owner", label: "负责人", value: device.owner },
        { id: "version", label: "固件版本", value: device.version },
      ];
    }
    const deviceFields = overviewFields(overviewDevice);
    const upgradeResults = [
      { name: "成功", value: 92, color: "var(--color-success)" },
      { name: "失败", value: 8, color: "var(--color-error)" },
      { name: "待升级", value: 25, color: "var(--gray-10)" },
    ];
    const deviceDescriptionFields = [
      ...overviewFields(descriptionDevice),
      { id: "status", label: "状态", value: descriptionDevice.status },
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
      deviceBatchActions, deviceGroups, deviceBatchOpen, deviceBatchAction, deviceBatchIds,
      deviceBatchValue, deviceBatchTitle, deviceBatchConfirm, handleDeviceBatchAction, openDeviceBatch, confirmDeviceBatch,
      overviewDevice, descriptionDevice, tabbedDrawerOpen, tabbedDevice, openTabbedDevice,
      activeDeviceTab, deviceTableTabs, cardDevices, deviceColumns, deviceFilters, deviceFilterFields, deviceRowFilter, saveDeviceFilters,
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

.gallery-device-statistics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: var(--spacing-4);
}

.gallery-box[data-block="card"] {
  background: var(--gray-10);
}
</style>
