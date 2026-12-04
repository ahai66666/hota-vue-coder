<template>
  <div class="gallery-chart-bottom-legend"
    :class="['gallery-chart-bottom-legend--' + layout, { 'gallery-chart-bottom-legend--two-columns': twoColumns }]"
    role="group" :aria-label="label">
    <ul v-for="(column, index) in columns" :key="index" class="gallery-chart-bottom-legend__list"
      :class="{ 'gallery-chart-bottom-legend__list--grid': legend.showValues && legend.items.length > 2 && !twoColumns }">
      <li v-for="item in column" :key="item.name">
        <component :is="legend.selectable ? 'button' : 'div'" class="gallery-chart-legend-item"
          :type="legend.selectable ? 'button' : undefined"
          :aria-pressed="legend.selectable ? selection[item.name] !== false : undefined"
          @click="legend.selectable && $emit('action', 'legendToggleSelect', item.name)"
          @pointerenter="$emit('action', 'highlight', item.name)"
          @pointerleave="$emit('action', 'downplay', item.name)">
          <span class="gallery-chart-legend-dot" :style="{ backgroundColor: item.color }" aria-hidden="true"></span>
          <span class="gallery-chart-legend-name" :title="item.name">{{ item.name }}</span>
          <span v-if="legend.showValues" class="gallery-chart-legend-value">{{ item.value }}</span>
        </component>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { computed } from "vue";
import type { PropType } from "vue";

type Legend = {
  items: readonly { name: string; value?: number; color?: string }[];
  showValues: boolean;
  selectable: boolean;
};

export default {
  name: "GalleryChartBottomLegend",
  props: {
    legend: { type: Object as PropType<Legend>, required: true },
    selection: { type: Object as PropType<Record<string, boolean>>, default: () => ({}) },
    label: { type: String, default: "图例" },
    layout: { type: String as PropType<"circular" | "axis" | "horizontal-bar">, default: "circular" },
  },
  emits: ["action"],
  setup(props) {
    const twoColumns = computed(() => props.legend.showValues && props.legend.items.length === 6);
    const columns = computed(() => {
      const items = props.legend.items.map((item, index) => ({
        ...item,
        color: item.color || `var(--color-chart-${index + 1})`,
      }));
      if (!twoColumns.value) return [items];
      return [items.filter((_, index) => index % 2 === 0), items.filter((_, index) => index % 2 === 1)];
    });
    return { columns, twoColumns };
  },
};
</script>

<style>
.gallery-chart-bottom-legend {
  margin-block-start: var(--spacing-5);
}

.gallery-chart-bottom-legend--axis {
  margin-block-start: var(--spacing-3);
}

.gallery-chart-bottom-legend--horizontal-bar {
  margin-block-start: var(--spacing-2);
}

.gallery-chart-bottom-legend__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-4);
  list-style: none;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}

.gallery-chart-bottom-legend__list > li {
  min-inline-size: 0;
  max-inline-size: 100%;
}

.gallery-chart-bottom-legend__list--grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 6rem), 1fr));
}

.gallery-chart-bottom-legend--two-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  justify-content: center;
  column-gap: var(--spacing-7);
}

.gallery-chart-bottom-legend--two-columns > .gallery-chart-bottom-legend__list {
  display: grid;
  grid-template-columns: max-content minmax(0, max-content) max-content;
  column-gap: 0;
}

.gallery-chart-bottom-legend--two-columns .gallery-chart-bottom-legend__list > li,
.gallery-chart-bottom-legend--two-columns .gallery-chart-legend-item {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
}
</style>
