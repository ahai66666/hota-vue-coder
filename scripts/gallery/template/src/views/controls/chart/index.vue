<template>
  <div data-component="chart" class="gallery-stack">
    <section class="gallery-box" data-chart="progress">
      <div class="gallery-row gallery-progress-heading">
        <h2>进度条</h2>
        <div class="gallery-row">
          <HotaSegmented v-model="progressThickness" :options="progressThicknessOptions" aria-label="进度条粗细" />
          <HotaSwitch v-model="showProgressTitles" active-text="显示进度标题" aria-label="显示进度标题" />
        </div>
      </div>
      <Chart :option="chartProgressOption" style="height: 6rem" />
    </section>
    <div class="gallery-chart-grid">
      <section
        v-for="example in galleryChartExamples"
        :key="example.id"
        :data-chart="example.id"
        class="gallery-box"
      >
        <div class="gallery-row gallery-chart-heading">
          <h2>{{ example.title }}</h2>
          <HotaSegmented
            v-if="example.trendSettings"
            v-model="example.trendSettings.seriesCount"
            :options="trendSeriesCountOptions"
            :aria-label="example.title + '数据系列'"
          />
        </div>
        <div v-if="example.settings" class="gallery-stack gallery-circular-chart-settings">
          <div class="gallery-row">
            <HotaSegmented v-model="example.settings.layout" :options="circularChartLayouts" :aria-label="example.title + '布局'" />
            <HotaSegmented v-model="example.settings.scenario" :options="circularChartScenarioOptions" aria-label="示例数据" />
          </div>
          <div class="gallery-row">
            <HotaSwitch v-if="example.centerSummary" v-model="showDoughnutUnit" active-text="显示单位" aria-label="显示单位" />
            <HotaSwitch v-model="example.settings.showLegendValues" active-text="显示图例数值" aria-label="显示图例数值" />
          </div>
        </div>
        <p v-if="example.axisUnit" class="gallery-chart-axis-unit">单位：{{ example.axisUnit }}</p>
        <CircularChartRight v-if="'rightLegend' in example && example.rightLegend"
          :key="example.chartKey" :example="example" :show-unit="showDoughnutUnit" />
        <div v-else class="gallery-chart-frame">
          <Chart
            :key="example.chartKey ?? example.id"
            class="gallery-chart"
            :style="'plotHeight' in example ? { height: example.plotHeight } : undefined"
            :option="example.option"
            @rendered="onGalleryChartRendered($event, example)" />
          <div
            v-if="example.centerSummary"
            class="gallery-chart-center"
            :style="{ left: example.centerSummary.left, top: example.centerSummary.top }"
          >
            <div class="gallery-chart-center-metric">
              <span class="gallery-chart-center-value">{{ example.centerSummary.value }}</span>
              <span v-if="example.centerSummary.unit && showDoughnutUnit" class="gallery-chart-center-unit">{{ example.centerSummary.unit }}</span>
            </div>
            <span class="gallery-chart-center-label">{{ example.centerSummary.label }}</span>
          </div>
        </div>
        <ChartBottomLegend
          v-if="example.bottomLegend"
          :legend="example.bottomLegend"
          :layout="example.option.series[0].type === 'pie' ? 'circular'
            : ['horizontal-bar', 'stacked-horizontal-bar'].includes(example.id) ? 'horizontal-bar' : 'axis'"
          :selection="legendSelection[example.id]"
          @action="(type, name) => dispatchLegendAction(example.id, type, name)"
        />
      </section>
    </div>
  </div>
</template>

<script lang="ts">

import HotaSwitch from "../../../components/switch/index.ts";
import HotaSegmented from "../../../components/segmented/index.ts";
import { computed, reactive, ref } from "vue";
import Chart from "../../../../assets/shared/chart.js";
import ChartBottomLegend from "./chart-bottom-legend.vue";
import CircularChartRight from "./circular-chart-right.vue";
import { addHorizontalBarSpacing, addPieSeparators, addVerticalStackSpacing, chartExamples, circularChartScenarios, createCircularChartExample, createDeviceTrendExample, createProgressOption } from "../../chart-options.ts";

export default {
  name: "GalleryChartSample",
  components: { HotaSwitch, HotaSegmented, Chart, ChartBottomLegend, CircularChartRight },
  setup() {
    const showProgressTitles = ref(true);
    const progressThickness = ref<4 | 8>(8);
    const progressThicknessOptions = [
      { label: "4px", value: 4 },
      { label: "8px", value: 8 },
    ];
    const progressRows = [
      { title: "执行中", value: 65, color: "var(--color-action)" },
      { title: "已完成", value: 100, color: "var(--color-success)" },
      { title: "异常", value: 45, color: "var(--color-error)" },
    ];
    const chartProgressOption = computed(() => createProgressOption(progressRows, showProgressTitles.value, progressThickness.value));
    const circularChartKinds = ["pie", "doughnut"] as const;
    type CircularChartSettings = {
      layout: "bottom" | "right";
      scenario: keyof typeof circularChartScenarios;
      showLegendValues: boolean;
    };
    const circularChartSettings = reactive<Record<typeof circularChartKinds[number], CircularChartSettings>>({
      pie: { layout: "bottom", scenario: "devices", showLegendValues: true },
      doughnut: { layout: "bottom", scenario: "devices", showLegendValues: true },
    });
    const showDoughnutUnit = ref(true);
    const circularChartLayouts = [
      { label: "上图下图例", value: "bottom" },
      { label: "左图右图例", value: "right" },
    ];
    const circularChartScenarioOptions = [
      { label: "设备数量", value: "devices" },
      { label: "任务成功率", value: "success" },
    ];
    const circularChartExamples = circularChartKinds.map(kind => computed(() => {
      const settings = circularChartSettings[kind];
      const { layout, scenario, showLegendValues } = settings;
      return {
        ...createCircularChartExample(kind, {
          ...circularChartScenarios[scenario],
          legendPlacement: layout,
          showLegendValues,
        }),
        settings,
        chartKey: [kind, layout, scenario, showLegendValues].join("-"),
      };
    }));
    const trendSeriesCountOptions = [
      { label: "单系列", value: 1 },
      { label: "多系列", value: 2 },
    ];
    const trendChartExamples = [true, false].map(smooth => {
      const trendSettings = reactive<{ seriesCount: 1 | 2 }>({ seriesCount: 2 });
      return computed(() => {
        const example = createDeviceTrendExample(smooth, "台", trendSettings.seriesCount);
        return { ...example, trendSettings, chartKey: example.id + "-" + trendSettings.seriesCount };
      });
    });
    const galleryChartExamples = computed(() => [
      ...circularChartExamples.map(example => example.value),
      ...trendChartExamples.map(example => example.value),
      ...chartExamples,
    ]);
    type ChartInstance = Parameters<typeof addPieSeparators>[0];
    type GalleryChartExample = typeof galleryChartExamples.value[number];
    const chartsWithBottomLegend = new Map<string, ChartInstance>();
    const legendSelection = ref<Record<string, Record<string, boolean>>>({});
    function onGalleryChartRendered(chart: ChartInstance, example: GalleryChartExample) {
      addPieSeparators(chart, example.option.series[0].type);
      if (example.id === "horizontal-bar" || example.id === "stacked-horizontal-bar") {
        addHorizontalBarSpacing(chart, example.id === "stacked-horizontal-bar");
      }
      if (example.id === "stacked-bar") {
        addVerticalStackSpacing(chart);
      }
      if (!example.bottomLegend) return;

      chartsWithBottomLegend.set(example.id, chart);
      legendSelection.value[example.id] = {};
      chart.on("legendselectchanged", (event: { selected: Record<string, boolean> }) => {
        legendSelection.value[example.id] = event.selected;
      });
    }
    function dispatchLegendAction(chartId: string, type: string, name: string) {
      const chart = chartsWithBottomLegend.get(chartId);
      if (!chart || chart.isDisposed()) return;
      if (type === "legendToggleSelect") {
        chart.dispatchAction({ type, name });
        return;
      }
      const target = chart.getOption().series[0].type === "pie" ? { seriesIndex: 0, name } : { seriesName: name };
      chart.dispatchAction({ type, ...target });
    }
    return { showProgressTitles, progressThickness, progressThicknessOptions, chartProgressOption, showDoughnutUnit, circularChartLayouts, circularChartScenarioOptions, trendSeriesCountOptions, galleryChartExamples, legendSelection, onGalleryChartRendered, dispatchLegendAction };
  },
};
</script>

<style>
.gallery-box[data-chart] {
  --gallery-chart-card-insets: calc(2 * (var(--gallery-box-padding) + var(--border-width-thin)));
}

.gallery-progress-heading,
.gallery-chart-heading {
  justify-content: space-between;
}

.gallery-circular-chart-settings {
  gap: var(--spacing-2);
  margin-top: var(--spacing-2);
}

.gallery-chart-axis-unit {
  margin: 0;
  font: var(--font-body-1);
  color: var(--color-text-placeholder);
}
</style>
