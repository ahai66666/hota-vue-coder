<template>
  <div data-component="chart" class="gallery-stack">
    <section class="gallery-box" data-chart="progress">
      <div class="gallery-row gallery-progress-heading">
        <h2>进度条</h2>
        <div class="gallery-row">
          <el-segmented v-model="progressThickness" :options="progressThicknessOptions" aria-label="进度条粗细" />
          <el-switch v-model="showProgressTitles" active-text="显示进度标题" aria-label="显示进度标题" />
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
          <el-segmented
            v-if="example.trendSettings"
            v-model="example.trendSettings.seriesCount"
            :options="trendSeriesCountOptions"
            :aria-label="example.title + '数据系列'"
          />
        </div>
        <div v-if="example.settings" class="gallery-stack gallery-circular-chart-settings">
          <div class="gallery-row">
            <el-segmented v-model="example.settings.layout" :options="circularChartLayouts" :aria-label="example.title + '布局'" />
            <el-segmented v-model="example.settings.scenario" :options="circularChartScenarioOptions" aria-label="示例数据" />
          </div>
          <div class="gallery-row">
            <el-switch v-if="example.centerSummary" v-model="showDoughnutUnit" active-text="显示单位" aria-label="显示单位" />
            <el-switch v-model="example.settings.showLegendValues" active-text="显示图例数值" aria-label="显示图例数值" />
          </div>
        </div>
        <p v-if="example.axisUnit" class="gallery-chart-axis-unit">单位：{{ example.axisUnit }}</p>
        <div class="gallery-chart-frame">
          <Chart
            :key="example.chartKey ?? example.id"
            class="gallery-chart"
            :style="example.bottomLegend?.plotHeight ? { height: example.bottomLegend.plotHeight + 'px' } : undefined"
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
        <ul
          v-if="example.bottomLegend"
          class="gallery-chart-bottom-legend"
          :class="{
            'gallery-chart-bottom-legend--bar': example.option.series[0].type === 'bar',
            'gallery-chart-legend-grid': example.bottomLegend.showValues && example.bottomLegend.items.length > 2,
            'gallery-chart-legend-grid--six-items': example.bottomLegend.showValues && example.bottomLegend.items.length === 6,
          }"
          aria-label="图例"
        >
          <li v-for="(item, index) in example.bottomLegend.items" :key="item.name">
            <component
              :is="example.bottomLegend.selectable ? 'button' : 'div'"
              class="gallery-chart-legend-item"
              :type="example.bottomLegend.selectable ? 'button' : undefined"
              :aria-pressed="example.bottomLegend.selectable ? legendSelection[example.id]?.[item.name] !== false : undefined"
              @click="example.bottomLegend.selectable && dispatchLegendAction(example.id, 'legendToggleSelect', item.name)"
              @pointerenter="dispatchLegendAction(example.id, 'highlight', item.name)"
              @pointerleave="dispatchLegendAction(example.id, 'downplay', item.name)"
            >
              <span class="gallery-chart-legend-dot" :style="{ backgroundColor: 'var(--color-chart-' + (index + 1) + ')' }" aria-hidden="true"></span>
              <span class="gallery-chart-legend-name" :title="item.name">{{ item.name }}</span>
              <span v-if="example.bottomLegend.showValues" class="gallery-chart-legend-value">{{ item.value }}</span>
            </component>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, reactive, ref } from "vue";
import Chart from "../../../../assets/shared/chart.js";
import { addHorizontalBarSpacing, addPieSeparators, chartExamples, circularChartScenarios, createCircularChartExample, createDeviceTrendExample, createProgressOption } from "../../chart-options.ts";

export default {
  name: "GalleryChartSample",
  components: { Chart },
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

.gallery-chart-frame {
  position: relative;
}

.gallery-chart-bottom-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-4);
  list-style: none;
  margin: var(--spacing-5) 0 0;
  padding: 0;
}

:is([data-chart="smooth-line"], [data-chart="line"]) > .gallery-chart-bottom-legend {
  margin-block-start: var(--spacing-3);
}

.gallery-chart-bottom-legend--bar {
  margin-block-start: var(--spacing-2);
}

.gallery-chart-bottom-legend > li {
  min-width: 0;
  max-width: 100%;
}

.gallery-chart-legend-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 6rem), 1fr));
}

.gallery-chart-legend-grid--six-items {
  grid-template-columns: repeat(2, minmax(0, max-content));
  inline-size: fit-content;
  max-inline-size: 100%;
  margin-inline: auto;
}

.gallery-chart-legend-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  font: var(--font-body-1);
}

button.gallery-chart-legend-item {
  cursor: pointer;
}

.gallery-chart-legend-item[aria-pressed="false"] {
  opacity: 0.5;
}

.gallery-chart-legend-dot {
  width: var(--size_level4);
  height: var(--size_level4);
  border-radius: var(--radius-full);
  margin-top: calc((1lh - var(--size_level4)) / 2);
}

.gallery-chart-legend-name {
  margin-inline-start: var(--spacing-1);
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gallery-chart-legend-value {
  margin-inline-start: var(--spacing-2);
  color: var(--color-text-primary);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.gallery-chart-center {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  white-space: nowrap;
  pointer-events: none;
}

.gallery-chart-center-metric {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-1);
}

.gallery-chart-center-value {
  font: var(--font-display-2);
  color: var(--color-text-primary);
}

.gallery-chart-center-unit {
  transform: translateY(calc(-1 * var(--spacing-0-5)));
  font: var(--font-body-2);
  color: var(--color-text-primary);
}

.gallery-chart-center-label {
  font: var(--font-body-2);
  color: var(--color-text-secondary);
}
</style>
