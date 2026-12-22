<template>
  <el-pagination class="hota-pagination" :total="total" :page-sizes="[10, 20, 30]"
    :layout="total < 10 ? 'total, slot' : 'total, slot, ->, prev, pager, next, jumper, sizes'">
    <span v-if="selectedCount > 0" class="hota-pagination-selection" role="status">
      <slot name="selection-summary" :count="selectedCount">{{ hotaLabels.selected ? hotaLabels.selected(selectedCount) : '，已选择 ' + selectedCount + ' 条' }}</slot>
    </span>
  </el-pagination>
</template>

<script lang="ts">
export default {
  name: "HotaPagination",
  inject: { hotaLabels: { default: () => ({}) } },
  props: {
    total: { type: Number, required: true },
    selectedCount: { type: Number, default: 0 },
  },
};
</script>

<style>
.el-pagination.hota-pagination > .hota-pagination-selection {
  margin-inline-start: calc(-1 * var(--spacing-2));
}
</style>
