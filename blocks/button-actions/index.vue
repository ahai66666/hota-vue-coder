<template>
  <div class="hota-button-actions">
    <el-button
      v-for="action in secondaryActions"
      :key="action.id"
      :size="size"
      :disabled="action.disabled"
      @click="$emit('action', action.id)"
    >{{ action.label }}</el-button>
    <el-button v-if="primaryAction" :type="primaryAction.type ?? 'primary'" :size="size" :loading="primaryAction.loading" :disabled="primaryAction.disabled" @click="$emit('action', primaryAction.id)">
      {{ primaryAction.label }}
    </el-button>
  </div>
</template>

<script lang="ts">

import type { PropType } from "vue";

type PrimaryButtonAction = ButtonAction & { type?: "primary" | "danger" };

type ButtonAction = {
  id: string;
  label: string;
  disabled?: boolean;
  loading?: boolean;
};

export default {

  name: "ButtonActions",
  props: {
    size: String as PropType<"large" | "default" | "small">,
    primaryAction: Object as PropType<PrimaryButtonAction>,
    secondaryActions: {
      type: Array as PropType<readonly ButtonAction[]>,
      default: () => [],
      validator: (actions: readonly ButtonAction[], props: { primaryAction?: ButtonAction }) => {
        const total = actions.length + (props.primaryAction ? 1 : 0);
        return total >= 1 && total <= 4;
      },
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
