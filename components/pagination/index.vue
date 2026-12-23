<template>
  <ElPagination class="hota-pagination" :total="total" :page-sizes="[10, 20, 30]"
    :layout="total < 10 ? 'total, slot' : 'total, slot, ->, prev, pager, next, jumper, sizes'">
    <span v-if="selectedCount > 0" class="hota-pagination-selection" role="status">
      <slot name="selection-summary" :count="selectedCount">{{ hotaLabels.selected ? hotaLabels.selected(selectedCount) : '，已选择 ' + selectedCount + ' 条' }}</slot>
    </span>
  </ElPagination>
</template>

<script setup lang="ts">
import { inject } from "vue";
import { ElPagination } from "element-plus";

defineOptions({ name: "HotaPagination" });

interface Props {
  total: number;
  selectedCount?: number;
}

withDefaults(defineProps<Props>(), {
  selectedCount: 0,
});

const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
</script>

<style>
.el-pagination.hota-pagination > .hota-pagination-selection {
  margin-inline-start: calc(-1 * var(--spacing-2));
}
</style>
