<template>
  <div class="gallery-circular-chart-right">
    <div class="gallery-circular-chart-right__layout">
      <div class="gallery-chart-frame gallery-circular-chart-right__plot">
        <Chart :option="example.option" @rendered="onRendered" />
        <div v-if="example.centerSummary" class="gallery-chart-center"
          :style="{ left: example.centerSummary.left, top: example.centerSummary.top }">
          <div class="gallery-chart-center-metric">
            <span class="gallery-chart-center-value">{{ example.centerSummary.value }}</span>
            <span v-if="example.centerSummary.unit && showUnit" class="gallery-chart-center-unit">{{ example.centerSummary.unit }}</span>
          </div>
          <span class="gallery-chart-center-label">{{ example.centerSummary.label }}</span>
        </div>
      </div>

      <slot name="side">
        <div v-if="columns.length" class="gallery-circular-chart-right__legend"
          :class="{ 'gallery-circular-chart-right__legend--double': columns.length === 2 }" role="group" aria-label="图例">
          <ul v-for="(column, columnIndex) in columns" :key="columnIndex">
            <li v-for="item in column" :key="item.name">
              <component :is="selectable ? 'button' : 'div'" class="gallery-chart-legend-item"
                :type="selectable ? 'button' : undefined"
                :aria-label="selectable ? accessibleLabel(item.name, item.value) : undefined"
                :aria-pressed="selectable ? selection[item.name] !== false : undefined"
                @click="selectable && setLegendState('legendToggleSelect', item.name)"
                @pointerenter="setLegendState('highlight', item.name)"
                @pointerleave="setLegendState('downplay', item.name)">
                <span class="gallery-chart-legend-dot" :style="{ backgroundColor: colors[item.name] }" aria-hidden="true"></span>
                <span class="gallery-chart-legend-name" :title="item.name">{{ labels[item.name] }}</span>
                <span v-if="example.rightLegend?.showValues" class="gallery-chart-legend-value">{{ item.value }}</span>
              </component>
            </li>
          </ul>
        </div>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import type { PropType } from "vue";
import Chart from "../../../../assets/shared/chart.js";
import { addPieSeparators } from "../../chart-options.ts";
import type { createCircularChartExample } from "../../chart-options.ts";

type CircularChartExample = ReturnType<typeof createCircularChartExample>;
type ChartInstance = Parameters<typeof addPieSeparators>[0];

export default {
  name: "GalleryCircularChartRight",
  components: { Chart },
  props: {
    example: { type: Object as PropType<CircularChartExample>, required: true },
    showUnit: { type: Boolean, default: true },
  },
  setup(props: { example: CircularChartExample }) {
    const columns = computed(() => props.example.rightLegend?.columns ?? []);
    const selectable = computed(() => props.example.rightLegend?.selectable ?? false);
    const colors = computed(() => Object.fromEntries(
      (props.example.rightLegend?.items ?? []).map(({ name, color }, index) => [name, color ?? `var(--color-chart-${index + 1})`]),
    ));
    const segmenter = new Intl.Segmenter("zh-CN", { granularity: "grapheme" });
    const labels = computed(() => Object.fromEntries(
      (props.example.rightLegend?.items ?? []).map(({ name }) => {
        const characters = Array.from(segmenter.segment(name), ({ segment }) => segment);
        return [name, characters.length > 5 ? characters.slice(0, 5).join("") + "..." : name];
      }),
    ));
    function accessibleLabel(name: string, value: number) {
      return props.example.rightLegend?.showValues ? `${name} ${value}` : name;
    }
    const selection = ref<Record<string, boolean>>({});
    let chart: ChartInstance | undefined;
    function onRendered(instance: ChartInstance) {
      chart = instance;
      selection.value = {};
      addPieSeparators(instance, "pie");
      instance.on("legendselectchanged", (event: { selected: Record<string, boolean> }) => {
        selection.value = event.selected;
      });
    }
    function setLegendState(type: string, name: string) {
      chart?.dispatchAction({ type, name, seriesIndex: 0 });
    }
    return { columns, selectable, colors, labels, accessibleLabel, selection, onRendered, setLegendState };
  },
};
</script>

<style>
.gallery-circular-chart-right {
  --gallery-circular-chart-size: calc(2 * var(--size_level35));
  container-type: inline-size;
  min-inline-size: 0;
}

.gallery-circular-chart-right__layout {
  display: grid;
  grid-template-columns: var(--gallery-circular-chart-size) minmax(0, max-content);
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4) calc((100% + var(--gallery-chart-card-insets, 0px)) * 0.1);
  padding-block: var(--spacing-2);
}

.gallery-circular-chart-right__plot {
  inline-size: var(--gallery-circular-chart-size);
  block-size: var(--gallery-circular-chart-size);
}

.gallery-circular-chart-right__legend {
  display: grid;
  grid-template-columns: minmax(0, max-content);
  gap: var(--spacing-4);
  min-inline-size: 0;
}

.gallery-circular-chart-right__legend--double {
  grid-template-columns: repeat(2, minmax(0, max-content));
}

.gallery-circular-chart-right__legend > ul {
  display: grid;
  align-content: start;
  gap: var(--spacing-2);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.gallery-circular-chart-right__legend .gallery-chart-legend-name {
  min-inline-size: 0;
}

@container (width < 17.5rem) {
  .gallery-circular-chart-right__layout {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
  }

  .gallery-circular-chart-right__legend {
    max-inline-size: 100%;
  }
}
</style>
