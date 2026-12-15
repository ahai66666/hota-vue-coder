<template>
  <el-scrollbar class="hota-card-group-columns" view-class="hota-card-group-columns__layout"
    :class="{ 'hota-card-group-columns--fill': fillHeight }"
    :always="activeScrollbar === 'group'" :data-scrolling="activeScrollbar === 'group' || undefined"
    @scroll="showScrollbar('group')" @pointerleave="hideScrollbar('group')">
    <el-scrollbar class="hota-card-group-columns__column hota-card-group-columns__column--left"
      view-class="hota-card-group-columns__stack hota-card-group-columns__stack--left"
      :always="activeScrollbar === 'left'" :data-scrolling="activeScrollbar === 'left' || undefined"
      @scroll="showScrollbar('left')" @pointerleave="hideScrollbar('left')">
      <slot name="left" />
    </el-scrollbar>
    <el-scrollbar class="hota-card-group-columns__column" view-class="hota-card-group-columns__stack"
      :always="activeScrollbar === 'right'" :data-scrolling="activeScrollbar === 'right' || undefined"
      @scroll="showScrollbar('right')" @pointerleave="hideScrollbar('right')">
      <slot name="right-top" />
      <slot name="right-bottom" />
    </el-scrollbar>
  </el-scrollbar>
</template>

<script lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";

type ScrollRegion = "group" | "left" | "right";

export default {
  name: "CardGroupColumns",
  props: { fillHeight: Boolean },
  setup(props) {
    const activeScrollbar = ref<ScrollRegion | null>(null);
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    function hideScrollbar(region?: ScrollRegion) {
      if (region && activeScrollbar.value !== region) return;
      clearTimeout(hideTimer);
      activeScrollbar.value = null;
    }

    function showScrollbar(region: ScrollRegion) {
      if (!props.fillHeight) return;
      clearTimeout(hideTimer);
      activeScrollbar.value = region;
      hideTimer = setTimeout(() => hideScrollbar(region), 800);
    }

    watch(() => props.fillHeight, () => hideScrollbar());
    onBeforeUnmount(() => hideScrollbar());

    return { activeScrollbar, hideScrollbar, showScrollbar };
  },
};
</script>

<style>
/* A standalone group fills the page below its heading; embedded groups use their host. */
.hota-first-level-page__main:has(> .hota-first-level-page__content > .hota-card-group-columns:only-child) {
  display: flex;
  flex-direction: column;
}

.hota-first-level-page__content:has(> .hota-card-group-columns:only-child) {
  flex: 1 0 auto;
  grid-template-columns: minmax(0, 1fr);
}

.hota-first-level-page__content:has(> .hota-card-group-columns--fill:only-child) {
  flex: 1 1 0;
  min-block-size: 0;
  grid-template-rows: minmax(0, 1fr);
}

.hota-card-group-columns__layout {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: var(--spacing-gutter);
}

.hota-card-group-columns__column {
  flex: 1 1 26rem;
  block-size: auto;
  min-inline-size: 0;
}

.hota-card-group-columns__column--left {
  flex: 0 0 300px;
  max-inline-size: 100%;
}

.hota-card-group-columns__stack {
  display: flex;
  flex-direction: column;
  min-block-size: 100%;
  gap: var(--spacing-gutter);
}

.hota-card-group-columns__stack > * {
  flex: none;
  min-inline-size: 0;
}

/* Keep the overview at its natural height and give the remaining space to the table. */
.hota-card-group-columns__stack > :last-child {
  flex: 1 0 auto;
}

.hota-card-group-columns__stack .gallery-card-table {
  display: flex;
  flex-direction: column;
}

.hota-card-group-columns__stack--left > .hota-section {
  flex: 1 0 auto;
  align-content: start;
}

.hota-card-group-columns:not(.hota-card-group-columns--fill),
.hota-card-group-columns:not(.hota-card-group-columns--fill) > .el-scrollbar__wrap,
.hota-card-group-columns__column,
.hota-card-group-columns__column > .el-scrollbar__wrap {
  overflow: visible;
}

:is(.hota-card-group-columns, .hota-card-group-columns__column) > .el-scrollbar__bar {
  visibility: hidden;
}

.hota-card-group-columns:not(.hota-card-group-columns--fill),
.hota-card-group-columns:not(.hota-card-group-columns--fill) .hota-card-group-columns__column,
.hota-card-group-columns:not(.hota-card-group-columns--fill) > .el-scrollbar__wrap,
.hota-card-group-columns:not(.hota-card-group-columns--fill) .hota-card-group-columns__column > .el-scrollbar__wrap {
  display: flex;
  flex-direction: column;
  block-size: auto;
}

.hota-card-group-columns:not(.hota-card-group-columns--fill) > .el-scrollbar__wrap,
.hota-card-group-columns:not(.hota-card-group-columns--fill) .hota-card-group-columns__column > .el-scrollbar__wrap,
.hota-card-group-columns:not(.hota-card-group-columns--fill) .hota-card-group-columns__layout,
.hota-card-group-columns:not(.hota-card-group-columns--fill) .hota-card-group-columns__stack {
  flex: 1 0 auto;
  min-block-size: 0;
}

.hota-card-group-columns--fill {
  container: hota-card-group-columns / inline-size;
  block-size: 100%;
  min-block-size: 0;
}

.hota-card-group-columns--fill .hota-card-group-columns__column {
  flex-basis: 100%;
}

.hota-card-group-columns--fill[data-scrolling] > .el-scrollbar__bar {
  visibility: visible;
}

@container hota-card-group-columns (width >= calc(300px + 27rem)) {
  .hota-card-group-columns--fill .hota-card-group-columns__layout {
    block-size: 100%;
  }

  .hota-card-group-columns--fill .hota-card-group-columns__column {
    flex-basis: 0;
    block-size: 100%;
    min-block-size: 0;
    overflow: hidden;
  }

  .hota-card-group-columns--fill .hota-card-group-columns__column--left {
    flex-basis: 300px;
  }

  .hota-card-group-columns--fill .hota-card-group-columns__column > .el-scrollbar__wrap {
    overflow: auto;
  }

  .hota-card-group-columns--fill .hota-card-group-columns__column[data-scrolling] > .el-scrollbar__bar {
    visibility: visible;
  }
}
</style>
