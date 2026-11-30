<template>
  <section v-if="section === 'section-card'" class="gallery-section-card-preview" aria-labelledby="section-card-preview-title">
    <h2 id="section-card-preview-title">组件预览</h2>
    <div class="gallery-section-card-stage">
      <div class="gallery-section-card-example">
        <p class="gallery-note">带标题</p>
        <SectionCard data-component="section-card" title="设备概览">
          <template #actions>
            <el-link class="hota-link-with-arrow" href="#controls/table">
              <span>查看详情</span>
              <Icon name="chevron-right" size="1rem" aria-hidden="true" />
            </el-link>
          </template>
          <p>当前有 128 台在线设备。</p>
        </SectionCard>
      </div>
      <div class="gallery-section-card-example">
        <p class="gallery-note">不带标题</p>
        <SectionCard>
          <p>设备每小时自动同步一次运行状态。</p>
        </SectionCard>
      </div>
    </div>
  </section>
  <section v-if="section === 'status-tag'" data-component="status-tag" class="gallery-box"><div class="gallery-row"><StatusTag v-for="item in statuses" :key="item.tone" :text="item.label" :tone="item.tone" /></div></section>
  <section v-if="section === 'read-only-form'" data-component="read-only-form" class="gallery-box gallery-stack">
    <section>
      <h2>上下布局（默认）</h2>
      <ReadOnlyForm :fields="readOnlyFields" />
    </section>
    <section>
      <h2>左右布局</h2>
      <ReadOnlyForm :fields="readOnlyFields" label-position="left" />
    </section>
  </section>
  <section v-if="section === 'form-field'" data-component="form-field" class="gallery-box"><form class="gallery-stack" @submit.prevent="validateField"><FormField for-id="gallery-name" label="设备名称" required :error="fieldError" help="输入名称后提交"><template #default="{inputId,errorId,invalid}"><el-input :id="inputId" v-model="field" :aria-describedby="errorId" :aria-invalid="invalid" /></template></FormField><div class="gallery-row"><el-button native-type="submit">验证字段</el-button><span aria-live="polite">{{ fieldStatus }}</span></div></form></section>
  <section v-if="section === 'content-state'" data-component="content-state" class="gallery-box"><el-select v-model="state" aria-label="内容状态"><el-option v-for="item in states" :key="item.id" :label="item.label" :value="item.id" /></el-select><ContentState :state="state" :action-label="state === 'error' ? '重试' : ''" @action="state = 'empty'" /></section>
  <section v-if="section === 'icon'" class="gallery-box"><h2>HOTA 图标示例</h2><div class="gallery-row"><Icon name="search" /><Icon name="settings" /><Icon name="bell" /><Icon name="circle-check" /><Icon name="chevron-right" /><Icon name="plus" /></div></section>
  <section v-if="section === 'ip-input'" data-component="ip-input" class="gallery-box"><el-segmented v-model="addressType" :options="addresses" /><div class="gallery-scroll"><IpInput v-model="address" :type="addressType" /></div></section>
  <div v-if="section === 'chart'" data-component="chart" class="gallery-stack">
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
  <div v-if="section === 'blocks'" class="gallery-stack">
    <section class="gallery-box gallery-stack" data-block="button-actions">
      <h2>按钮组<span lang="en"> · Button Actions</span></h2>
      <section v-for="example in buttonActionExamples" :key="example.actions.length">
        <h3>{{ example.actions.length + 1 }} 个按钮</h3>
        <ButtonActions
          :primary-action="confirmAction"
          :secondary-actions="example.actions"
          @action="buttonActionResult = $event"
        />
      </section>
      <p v-if="buttonActionResult" class="gallery-note" role="status">已点击「{{ buttonActionLabels[buttonActionResult] }}」</p>
    </section>
  </div>
  <div v-else-if="section === 'patterns'" class="gallery-stack">
    <section class="gallery-box"><h2>左右分栏<span lang="en"> · Split Panel</span></h2><SplitPanel aside-label="模拟设备筛选"><template #aside><SectionCard title="筛选"><el-radio-group v-model="filter"><el-radio value="全部">全部</el-radio><el-radio value="在线">在线</el-radio></el-radio-group></SectionCard></template><SectionCard title="内容"><p>当前视图：{{ filter }}设备</p><p class="gallery-note">缩窄浏览器窗口可查看双栏向单列的重排。</p></SectionCard></SplitPanel></section>
    <section class="gallery-stack"><h2>查询表格<span lang="en"> · Query Table</span></h2><QueryTable v-model:keyword="query" title="设备列表" search-label="搜索设备、区域或状态" :rows="results" :columns="columns" :total="total" :page="page" :page-size="pageSize" @search="search" @reset="reset" @page-change="changePage" @open="openRecord" /></section>
    <el-drawer v-model="recordOpen" title="设备详情" size="min(360px, 90vw)"><div v-if="selected" class="gallery-stack"><p>{{ selected.name }}</p><p>{{ selected.location }}</p><p>{{ selected.status }}</p></div></el-drawer>
  </div>
</template>
<script lang="ts">
import { computed, nextTick, reactive, ref, watch } from "vue";
import { Icon } from "../../../assets/shared/icon.js";
import Chart from "../../../assets/shared/chart.js";
import { addHorizontalBarSpacing, addPieSeparators, chartExamples, circularChartScenarios, createCircularChartExample, createDeviceTrendExample, createProgressOption } from "../chart-options.ts";
import IpInput from "../../../assets/shared/ip-input.js";
import SectionCard from "../../components/section-card/index.vue";
import StatusTag from "../../components/status-tag/index.vue";
import ReadOnlyForm from "../../components/read-only-form/index.vue";
import FormField from "../../components/form-field/index.vue";
import ContentState from "../../components/content-state/index.vue";
import ButtonActions from "../../components/button-actions/index.vue";
import SplitPanel from "../split-panel/index.vue";
import QueryTable from "../query-table/index.vue";
import { filterRecords } from "../../api/preview.ts";
export default {
  props: { section:String },
  components: { Icon, Chart, IpInput, SectionCard, StatusTag, ReadOnlyForm, FormField, ContentState, ButtonActions, SplitPanel, QueryTable },
  setup() {
    const confirmAction = { id: "confirm", label: "确定" };
    const cancelAction = { id: "cancel", label: "取消" };
    const previewAction = { id: "preview", label: "预览" };
    const draftAction = { id: "draft", label: "存为草稿" };
    const buttonActionExamples = [
      { actions: [cancelAction] },
      { actions: [cancelAction, previewAction] },
      { actions: [cancelAction, draftAction, previewAction] },
    ];
    const buttonActionResult = ref("");
    const buttonActionLabels = Object.fromEntries(
      [confirmAction, cancelAction, previewAction, draftAction].map(action => [action.id, action.label]),
    );
    const readOnlyFields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "address", label: "设备地址", value: "192.168.1.10" },
      { id: "warnings", label: "告警数量", value: 0 },
      { id: "remark", label: "备注", value: null },
    ];
    const field = ref(""), fieldError = ref(""), fieldStatus = ref("");
    const state = ref("empty"), addressType = ref("ipv4"), address = ref("192.168.1.1");
    const addresses = [{label:"IPv4",value:"ipv4"},{label:"IPv6",value:"ipv6"},{label:"MAC",value:"mac"}];
    const states = [{id:"initial",label:"首次使用"},{id:"loading",label:"加载中"},{id:"empty",label:"无数据"},{id:"filtered",label:"筛选无结果"},{id:"error",label:"失败"},{id:"forbidden",label:"无权限"}];
    const statuses = [{tone:"success",label:"在线"},{tone:"warning",label:"待处理"},{tone:"error",label:"异常"},{tone:"info",label:"同步中"},{tone:"neutral",label:"未知"}];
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

    watch(addressType, type => { address.value = {ipv4:"192.168.1.1",ipv6:"2001:db8::1",mac:"00-1A-2B-3C-4D-5E"}[type]; });
    async function validateField() {
      fieldError.value = field.value.trim() ? "" : "请输入设备名称";
      fieldStatus.value = fieldError.value ? "" : "字段验证通过";
      if (fieldError.value) { await nextTick(); document.getElementById("gallery-name")?.focus(); }
    }
    const filter = ref("全部"), query = ref(""), applied = ref(""), page = ref(1), pageSize = ref(10);
    const selected = ref(null), recordOpen = ref(false);
    const columns = [{prop:"name",label:"设备名称"},{prop:"location",label:"区域"},{prop:"status",label:"状态"}];
    const matched = computed(() => filterRecords(applied.value));
    const total = computed(() => matched.value.length);
    const results = computed(() => matched.value.slice((page.value-1)*pageSize.value,page.value*pageSize.value));
    function search(value: string) { applied.value = value; page.value = 1; }
    function reset() { query.value = ""; search(""); }
    function changePage(value: {page:number,pageSize:number}) { page.value = value.page; pageSize.value = value.pageSize; }
    function openRecord(record: object) { selected.value = record; recordOpen.value = true; }
    return { buttonActionExamples, confirmAction, buttonActionResult, buttonActionLabels, readOnlyFields, field, fieldError, fieldStatus, validateField, state, states, statuses, address, addressType, addresses, onGalleryChartRendered, dispatchLegendAction, legendSelection, galleryChartExamples, chartProgressOption, showProgressTitles, progressThickness, progressThicknessOptions,
      circularChartLayouts, circularChartScenarioOptions, showDoughnutUnit, trendSeriesCountOptions, filter, query, page, pageSize, recordOpen, selected, columns, total, results, search, reset, changePage, openRecord };
  }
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

.gallery-section-card-preview > h2 {
  margin-bottom: var(--spacing-2);
  font: var(--font-headline-3);
}

.gallery-section-card-stage {
  display: grid;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  background: var(--gray-10);
  border-radius: var(--radius-container);
}

.gallery-section-card-example > p {
  margin-bottom: var(--spacing-2);
}

.dark .gallery-section-card-stage {
  background: var(--gray-80);
}
</style>
