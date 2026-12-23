<template>
  <span class="hota-column-resize" :class="{ 'hota-column-resize--start': previous, 'hota-column-resize--dragging': start }"
    role="separator" aria-orientation="vertical" :aria-label="resizeLabel"
    :title="resizeLabel" tabindex="0"
    @click.stop @pointerdown.stop.prevent="startResize" @pointermove="resize" @lostpointercapture="start = null"
    @keydown.left.stop.prevent="resizeKey(-8, $event)" @keydown.right.stop.prevent="resizeKey(8, $event)" />
</template>

<script lang="ts">
export default {
  inject: { hotaLabels: { default: () => ({}) } },
  props: { title: { type: String, required: true }, previous: Boolean, startWidth: Number, minWidth: { type: Number, default: 64 } },
  emits: ["resize"],
  computed: {
    resizeLabel() {
      return this.hotaLabels.resizeColumn ? this.hotaLabels.resizeColumn(this.title) : `调整「${this.title}」列宽`;
    },
  },
  data: () => ({ start: null as null | { x: number; width: number } }),
  methods: {
    headerWidth(element: HTMLElement) {
      if (this.startWidth != null) return this.startWidth;
      const cell = element.closest("th, .el-table-v2__header-cell");
      return (this.previous ? cell.previousElementSibling : cell).getBoundingClientRect().width;
    },
    startResize(event: PointerEvent) {
      if (event.button !== 0) return;
      const handle = event.currentTarget as HTMLElement;
      this.start = { x: event.clientX, width: this.headerWidth(handle) };
      handle.setPointerCapture(event.pointerId);
    },
    resize(event: PointerEvent) {
      if (this.start) this.$emit("resize", Math.max(this.minWidth, Math.round(this.start.width + event.clientX - this.start.x)));
    },
    resizeKey(delta: number, event: KeyboardEvent) {
      this.$emit("resize", Math.max(this.minWidth, Math.round(this.headerWidth(event.currentTarget as HTMLElement) + delta)));
    },
  },
};
</script>
