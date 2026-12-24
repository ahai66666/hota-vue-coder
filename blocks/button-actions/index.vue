<script setup lang="ts">
import { ElButton } from 'element-plus'

defineOptions({ name: 'ButtonActions' })

interface ButtonAction {
  id: string
  label: string
  disabled?: boolean
  loading?: boolean
}

interface PrimaryButtonAction extends ButtonAction {
  type?: 'primary' | 'danger'
}

interface Props {
  size?: 'large' | 'default' | 'small'
  primaryAction?: PrimaryButtonAction
  secondaryActions?: readonly ButtonAction[]
}

withDefaults(defineProps<Props>(), {
  secondaryActions: () => [],
})

const emit = defineEmits<{
  action: [id: string]
}>()
</script>

<template>
  <div class="hota-button-actions">
    <ElButton
      v-for="action in secondaryActions"
      :key="action.id"
      :size="size"
      :disabled="action.disabled"
      @click="emit('action', action.id)"
      >{{ action.label }}</ElButton
    >
    <ElButton
      v-if="primaryAction"
      :type="primaryAction.type ?? 'primary'"
      :size="size"
      :loading="primaryAction.loading"
      :disabled="primaryAction.disabled"
      @click="emit('action', primaryAction.id)"
    >
      {{ primaryAction.label }}
    </ElButton>
  </div>
</template>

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
