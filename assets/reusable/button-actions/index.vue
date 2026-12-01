<template>
  <div class="hota-button-actions">
    <el-button
      v-for="action in secondaryActions"
      :key="action.id"
      :size="size"
      :disabled="action.disabled"
      @click="$emit('action', action.id)"
    >{{ action.label }}</el-button>
    <el-button type="primary" :size="size" :disabled="primaryAction.disabled" @click="$emit('action', primaryAction.id)">
      {{ primaryAction.label }}
    </el-button>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";

type ButtonAction = {
  id: string;
  label: string;
  disabled?: boolean;
};

export default {
  name: "ButtonActions",
  props: {
    size: String as PropType<"large" | "default" | "small">,
    primaryAction: { type: Object as PropType<ButtonAction>, required: true },
    secondaryActions: {
      type: Array as PropType<readonly ButtonAction[]>,
      required: true,
      validator: (actions: readonly ButtonAction[]) => actions.length >= 1 && actions.length <= 3,
    },
  },
  emits: ["action"],
};
</script>

<style>
.hota-button-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--spacing-2);
}

.hota-button-actions > .el-button + .el-button {
  margin-inline-start: 0;
}
</style>
