import echarts from "echarts";

type ProgressRow = { title?: string; value: number; color: string };

export function createProgressOption(rows: ProgressRow[], showTitles = true, thickness: 4 | 8 = 8) {
  const style = getComputedStyle(document.documentElement);
  const sizeToken = thickness === 4 ? "--size_level2" : "--size_level4";
  const barWidth = Number.parseFloat(style.getPropertyValue(sizeToken)) || thickness;
  const borderRadius = Number.parseFloat(style.getPropertyValue("--radius-xs")) || 2;

  return {
    aria: { enabled: true },
    grid: { left: 0, right: 44, top: 0, bottom: 0, containLabel: true },
    xAxis: { type: "value", min: 0, max: 100, show: false },
    yAxis: {
      type: "category",
      inverse: true,
      data: rows.map((row, index) => row.title ?? String(index + 1)),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        show: showTitles,
        color: "var(--color-text-secondary)",
        formatter: (_name: string, index: number) => rows[index]?.title ?? "",
      },
    },
    series: [{
      type: "bar",
      barWidth,
      showBackground: true,
      backgroundStyle: { color: "var(--color-border-separator-sbutle)", borderRadius },
      itemStyle: { borderRadius },
      data: rows.map(row => ({ value: row.value, itemStyle: { color: row.color } })),
      markPoint: {
        silent: true,
        symbol: "circle",
        symbolSize: 1,
        itemStyle: { color: "transparent" },
        tooltip: { show: false },
        label: {
          show: true,
          position: "right",
          formatter: "{c}%",
          color: "var(--color-text-primary)",
        },
        data: rows.map((row, index) => ({ coord: [100, index], value: row.value })),
      },
    }],
  };
}

const deviceTypes = [
  { name: "交换机", value: 56 },
  { name: "网关", value: 34 },
  { name: "接入点", value: 24 },
  { name: "防火墙", value: 14 },
];

type ChartSlice = { name: string; value: number; color?: string };

const circularDeviceTypes = [
  ...deviceTypes,
  { name: "核心网络安全管理设备", value: 18 },
  { name: "负载均衡", value: 12 },
];

const deviceSummary = {
  value: circularDeviceTypes.reduce((sum, item) => sum + item.value, 0),
  unit: "台",
  label: "设备总数",
};

const jobResults = [
  { name: "成功", value: 184, color: "var(--color-success)" },
  { name: "失败", value: 16, color: "var(--color-error)" },
];
const successfulJobs = jobResults[0].value;
const totalJobs = jobResults.reduce((sum, item) => sum + item.value, 0);
const successRate = 100 * successfulJobs / totalJobs;
const percentFormatter = new Intl.NumberFormat("zh-CN", {
  style: "percent",
  maximumFractionDigits: 2,
});
const formatJobShare = (count: number) => percentFormatter.format(count / totalJobs);

function createDeviceShareOption(doughnut: boolean, center: string[], data: ChartSlice[]) {
  const ringWidth = 8;
  const pie = {
    type: "pie",
    radius: doughnut ? [deviceShareOuterRadius - ringWidth, deviceShareOuterRadius] : deviceShareOuterRadius,
    center,
    data: data.map(({ color, ...slice }) => color ? { ...slice, itemStyle: { color } } : slice),
    label: { show: false },
    stillShowZeroSum: false,
    showEmptyCircle: false,
    emphasis: { scale: false },
  };
  return {
    aria: { enabled: true },
    tooltip: { trigger: "item", formatter: "{b}：{c} 台（{d}%）" },
    legend: { bottom: 0 },
    series: [pie],
  };
}

export function addPieSeparators(chart: ReturnType<typeof echarts.init>, seriesType: string) {
  if (seriesType !== "pie") return;

  const separators = new echarts.graphic.Group({ silent: true });
  chart.getZr().add(separators);
  let previousGeometry = "";

  function syncSeparators() {
    const slices = chart.getModel().getSeriesByIndex(0).getData();
    const boundaries = [];
    for (let index = 0; index < slices.count(); index++) {
      const shape = slices.getItemGraphicEl(index)?.shape;
      if (!shape || shape.endAngle <= shape.startAngle || !Number.isFinite(shape.startAngle)) continue;

      const { cx, cy, r, r0, startAngle } = shape;
      const dx = Math.cos(startAngle);
      const dy = Math.sin(startAngle);
      boundaries.push({ x1: cx + r0 * dx, y1: cy + r0 * dy, x2: cx + r * dx, y2: cy + r * dy });
    }

    const visibleBoundaries = boundaries.length > 1 ? boundaries : [];
    // A ZRender update triggers another rendered event. Only redraw when geometry changes.
    const geometry = JSON.stringify(visibleBoundaries);
    if (geometry === previousGeometry) return;
    previousGeometry = geometry;

    separators.removeAll();
    for (const shape of visibleBoundaries) {
      separators.add(new echarts.graphic.Line({
        name: "pie-separator",
        shape,
        z: 3,
        style: { stroke: "var(--gray-0)", lineWidth: 2, lineCap: "butt" },
      }));
    }
  }

  chart.on("rendered", syncSeparators);
  syncSeparators();
}

const deviceTrends = [
  { name: "在线设备", values: [82, 91, 86, 106, 99, 118, 128] },
  { name: "离线设备", values: [41, 48, 36, 44, 31, 39, 26] },
];

const chartStyle = getComputedStyle(document.documentElement);
const deviceShareOuterRadius = Number.parseFloat(chartStyle.getPropertyValue("--size_level35")) || 70;
const chartSeparator = "var(--color-border-separator)";
const chartAxisLabel = { color: "var(--color-text-placeholder)" };
const chartGrid = { left: 1, right: 1, top: 16, bottom: 1, containLabel: true };
const horizontalChartAxis = {
  axisLabel: chartAxisLabel,
  axisTick: { show: true, lineStyle: { color: chartSeparator } },
  axisLine: {
    show: true,
    lineStyle: {
      color: chartSeparator,
      width: Number.parseFloat(chartStyle.getPropertyValue("--size_level1")) || 2,
    },
  },
  splitLine: { show: false },
};
const verticalChartAxis = {
  axisLabel: chartAxisLabel,
  axisLine: { show: false },
  axisTick: { show: false },
  splitLine: { show: true, lineStyle: { color: chartSeparator } },
};

export function createDeviceTrendExample(smooth: boolean, axisUnit: string, seriesCount: 1 | 2) {
  const trends = deviceTrends.slice(0, seriesCount);
  const weekdays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  const ticks = weekdays.map((_, index) => index);
  const formatWeekday = (value: number) => weekdays[Math.round(value)] ?? "";
  const horizontalExtent = (inset: number) => ({ min: -inset, max: weekdays.length - 1 + inset });
  const defaultExtent = horizontalExtent(0.2);

  const option = {
    aria: { enabled: true },
    tooltip: { trigger: "axis" },
    legend: { show: false },
    grid: chartGrid,
    xAxis: {
      ...horizontalChartAxis,
      ...defaultExtent,
      type: "value",
      axisTick: { ...horizontalChartAxis.axisTick, customValues: ticks },
      axisLabel: { ...chartAxisLabel, customValues: ticks, formatter: formatWeekday, align: "center", hideOverlap: true },
      axisPointer: { snap: true, label: { formatter: ({ value }: { value: number }) => formatWeekday(value) } },
    },
    yAxis: { ...verticalChartAxis, type: "value" },
    series: trends.map(({ name, values }) => ({
      name,
      type: "line",
      smooth,
      ...(smooth ? { symbol: "none" } : {}),
      encode: { x: 0, y: 1, tooltip: [1] },
      data: values.map((value, index) => ({ name: weekdays[index], value: [index, value] })),
    })),
    media: [
      { query: { maxWidth: 390 }, option: { xAxis: horizontalExtent(0.44) } },
      { option: { xAxis: defaultExtent } },
    ],
  };

  return {
    id: smooth ? "smooth-line" : "line",
    title: smooth ? "曲线图" : "折线图",
    axisUnit,
    option,
    bottomLegend: {
      items: trends.map(({ name }) => ({ name })),
      selectable: true,
      showValues: false,
    },
  };
}

export const circularChartScenarios = {
  devices: {},
  success: {
    data: jobResults,
    selectableLegend: false,
    summary: { value: successRate, unit: "%", label: "任务成功率" },
    formatTooltipValue: formatJobShare,
  },
};

export function createCircularChartExample(kind: "pie" | "doughnut", {
  legendPlacement = "bottom",
  showLegendValues = false,
  selectableLegend = true,
  data = circularDeviceTypes,
  summary = deviceSummary,
  formatTooltipValue,
}: {
  legendPlacement?: "right" | "bottom";
  showLegendValues?: boolean;
  selectableLegend?: boolean;
  data?: ChartSlice[];
  summary?: { value: number | string; label: string; unit?: string };
  formatTooltipValue?: (value: number) => string;
} = {}) {
  const legendBelowChart = legendPlacement === "bottom";
  const center = ["50%", "50%"];
  const isDoughnut = kind === "doughnut";
  const option = createDeviceShareOption(isDoughnut, center, data);
  const legend = { items: data, selectable: selectableLegend, showValues: showLegendValues };
  const legendRows = data.length > 5 ? Math.ceil(data.length / 2) : data.length;
  const legendColumns = data.length > 5 ? [data.slice(0, legendRows), data.slice(legendRows)] : [data];

  return {
    id: kind,
    title: isDoughnut ? "环形图" : "饼图",
    plotHeight: `${2 * deviceShareOuterRadius}px`,
    bottomLegend: legendBelowChart ? legend : undefined,
    rightLegend: legendBelowChart ? undefined : { ...legend, columns: legendColumns },
    option: {
      ...option,
      legend: { ...option.legend, show: false, selectedMode: selectableLegend },
      ...(formatTooltipValue ? {
        tooltip: { trigger: "item", formatter: (item: { name: string; value: number }) => item.name + "：" + formatTooltipValue(item.value) },
      } : {}),
    },
    centerSummary: isDoughnut ? {
      ...summary,
      left: center[0],
      top: center[1],
    } : undefined,
  };
}

const barThickness = Number.parseFloat(chartStyle.getPropertyValue("--size_level4")) || 8;
const barRadius = Number.parseFloat(chartStyle.getPropertyValue("--radius-xs")) || 2;
const barSpacing = Number.parseFloat(chartStyle.getPropertyValue("--size_level1")) || 2;

export function addHorizontalBarSpacing(chart: ReturnType<typeof echarts.init>, stacked: boolean) {
  const halfGap = barSpacing / 2;
  const zeroLineHalfWidth = horizontalChartAxis.axisLine.lineStyle.width / 2;

  function syncGaps() {
    const model = chart.getModel();
    const zero = chart.convertToPixel({ xAxisIndex: 0 }, 0);
    // The 2px axis stroke is drawn on a whole pixel.
    const leadingInset = zeroLineHalfWidth + Math.round(zero) - zero;
    const rows = model.getSeries()
      .filter(series => !model.isSeriesFiltered(series))
      .map(series => series.getData());

    for (let index = 0; index < (rows[0]?.count() ?? 0); index++) {
      const bars = rows.map(row => row.getItemGraphicEl(index))
        .filter(bar => bar?.shape.width > 0);

      for (const [position, bar] of bars.entries()) {
        const { x, y, width, height } = bar.shape;
        const inset = Math.min(halfGap, width / 2);
        const hasPrevious = stacked && position > 0;
        const hasNext = stacked && position < bars.length - 1;
        const end = hasNext ? inset : 0;
        const start = hasPrevious ? inset : Math.min(leadingInset, width - end);
        const rightRadius = hasNext ? 0 : barRadius;
        const shape = {
          x: x + start, y, width: width - start - end, height,
          r: [0, rightRadius, rightRadius, 0],
        };
        const clip = bar.getClipPath();

        if (!clip) {
          bar.setClipPath(new echarts.graphic.Rect({ shape }));
        } else if (clip.shape.x !== shape.x || clip.shape.y !== shape.y ||
          clip.shape.width !== shape.width || clip.shape.height !== shape.height ||
          clip.shape.r[1] !== rightRadius) {
          clip.setShape(shape);
        }
      }
    }
  }

  chart.on("rendered", syncGaps);
  syncGaps();
}

export function addVerticalStackSpacing(chart: ReturnType<typeof echarts.init>) {
  const halfGap = barSpacing / 2;

  function syncGaps() {
    const model = chart.getModel();
    const series = model.getSeries()
      .filter(item => !model.isSeriesFiltered(item))
      .map(item => item.getData());

    for (let index = 0; index < (series[0]?.count() ?? 0); index++) {
      const segments = series.map(data => data.getItemGraphicEl(index))
        .filter(segment => segment?.shape.height < 0);

      for (const [position, segment] of segments.entries()) {
        const { x, y, width, height } = segment.shape;
        const inset = Math.min(halfGap, -height / 2);
        const isTop = position === segments.length - 1;
        const topInset = isTop ? 0 : inset;
        const bottomInset = position === 0 ? 0 : inset;
        const radius = isTop ? barRadius : 0;
        const shape = {
          x, y: y + height + topInset, width,
          height: -height - topInset - bottomInset,
          r: [radius, radius, 0, 0],
        };
        const clip = segment.getClipPath();

        if (!clip) {
          segment.setClipPath(new echarts.graphic.Rect({ shape }));
        } else if (clip.shape.x !== shape.x || clip.shape.y !== shape.y ||
          clip.shape.width !== shape.width || clip.shape.height !== shape.height ||
          clip.shape.r[0] !== radius) {
          clip.setShape(shape);
        }
      }
    }
  }

  chart.on("rendered", syncGaps);
  syncGaps();
}

type BarChartSeries = {
  name: string;
  data: number[];
  barWidth?: number;
  stack?: string;
  itemStyle?: { borderRadius?: number | number[]; color?: string };
};

function createBarChartExample(id: string, title: string, categories: string[], series: BarChartSeries[], horizontal = false) {
  const categoryAxis = { type: "category", data: categories };
  return {
    id,
    title,
    axisUnit: horizontal ? undefined : "台",
    option: {
      aria: { enabled: true },
      tooltip: { trigger: "axis", ...(horizontal ? { axisPointer: { type: "shadow" } } : {}) },
      legend: { show: false },
      grid: horizontal ? { ...chartGrid, right: 8 } : chartGrid,
      xAxis: horizontal ? {
        ...horizontalChartAxis,
        type: "value",
        min: 0,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { ...chartAxisLabel, align: "center" },
        splitLine: { show: true, showMinLine: false, lineStyle: { color: chartSeparator } },
      } : {
        ...horizontalChartAxis,
        ...categoryAxis,
        axisTick: { ...horizontalChartAxis.axisTick, alignWithLabel: true },
      },
      yAxis: horizontal
        ? {
          ...verticalChartAxis,
          ...categoryAxis,
          inverse: true,
          axisLine: { ...horizontalChartAxis.axisLine, onZero: false },
          splitLine: { show: false },
        }
        : { ...verticalChartAxis, type: "value" },
      series: series.map(item => ({
        ...(horizontal ? {
          barWidth: barThickness,
          itemStyle: { borderRadius: item.stack ? 0 : [0, barRadius, barRadius, 0] },
        } : {}),
        ...(horizontal && !item.stack ? { barGap: (barSpacing / barThickness * 100) + "%" } : {}),
        ...item,
        type: "bar",
      })),
    },
    bottomLegend: {
      items: series.map(({ name }) => ({ name })),
      selectable: true,
      showValues: false,
    },
  };
}

const deviceCategories = deviceTypes.map(device => device.name);

const deviceStatusSeries = [
  { name: "在线", data: [42, 26, 18, 10] },
  { name: "维护中", data: [8, 5, 4, 3] },
  { name: "离线", data: [6, 3, 2, 1] },
].map(item => ({ ...item, stack: "设备状态" }));

function createStackedAreaExample() {
  const trends = [
    deviceTrends[0],
    { name: "维护中设备", values: [13, 18, 12, 20, 16, 11, 15] },
    deviceTrends[1],
  ];
  return {
    id: "stacked-area",
    title: "堆叠面积图",
    axisUnit: "台",
    option: {
      aria: { enabled: true },
      tooltip: { trigger: "axis" },
      legend: { show: false },
      grid: chartGrid,
      xAxis: {
        ...horizontalChartAxis,
        type: "category",
        boundaryGap: false,
        data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        axisLabel: { ...chartAxisLabel, hideOverlap: true },
      },
      yAxis: { ...verticalChartAxis, type: "value" },
      series: trends.map(({ name, values }, index) => {
        const color = chartStyle.getPropertyValue(`--color-chart-${index + 1}`).trim();
        return {
          name,
          type: "line",
          stack: "设备状态",
          showSymbol: false,
          itemStyle: { color },
          lineStyle: { color },
          areaStyle: {
            opacity: 1,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: echarts.color.modifyAlpha(color, 0.3) },
              { offset: 1, color: echarts.color.modifyAlpha(color, 0) },
            ]),
          },
          emphasis: { focus: "series", lineStyle: { color } },
          data: values,
        };
      }),
    },
    bottomLegend: {
      items: trends.map(({ name }) => ({ name })),
      selectable: true,
      showValues: false,
    },
  };
}

export function createWeeklyTaskBarExample(dates: string[]) {
  const statuses = [
    { name: "已完成", colorToken: "--color-success", data: [24, 28, 27, 31, 35, 39, 42] },
    { name: "运行中", colorToken: "--blue-50", data: [12, 15, 10, 14, 13, 17, 16] },
    { name: "待启动", colorToken: "--gray-30", data: [9, 11, 8, 10, 7, 6, 10] },
    { name: "暂停中", colorToken: "--color-warning", data: [4, 2, 5, 3, 4, 5, 3] },
    { name: "异常", colorToken: "--color-error", data: [2, 3, 1, 4, 2, 3, 1] },
  ].map(({ colorToken, ...status }) => ({
    ...status,
    // ECharts derives the hover color in JavaScript, where CSS var() cannot resolve.
    color: chartStyle.getPropertyValue(colorToken).trim(),
  }));
  const example = createBarChartExample("stacked-bar", "堆叠柱状图", dates, statuses.map(({ name, color, data }) => ({
    name,
    data,
    stack: "任务状态",
    barWidth: barThickness,
    itemStyle: { color },
  })));
  return {
    ...example,
    axisUnit: "个",
    option: {
      ...example.option,
      tooltip: { ...example.option.tooltip, valueFormatter: (value: number) => `${value} 个` },
    },
    bottomLegend: { ...example.bottomLegend, items: statuses.map(({ name, color }) => ({ name, color })) },
  };
}

export const chartExamples = [
  createStackedAreaExample(),
  createBarChartExample("bar", "柱状图", ["一", "二", "三", "四", "五"], [{
    name: "设备",
    barWidth: barThickness,
    itemStyle: { borderRadius: [barRadius, barRadius, 0, 0] },
    data: [12, 18, 15, 24, 21],
  }]),
  createBarChartExample("stacked-bar", "堆叠柱状图", deviceCategories, deviceStatusSeries.map(item => ({
    ...item,
    barWidth: barThickness,
  }))),
  createBarChartExample("horizontal-bar", "横向分组条形图", deviceCategories, [
    { name: "上周", data: [48, 30, 19, 12] },
    { name: "本周", data: deviceTypes.map(device => device.value) },
  ], true),
  createBarChartExample("stacked-horizontal-bar", "横向堆叠条形图", deviceCategories, deviceStatusSeries, true),
];
