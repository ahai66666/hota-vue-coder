<script setup lang="ts">
import { inject } from 'vue'
import { ElDialog } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'
import ButtonActions from '../button-actions/index.vue'

defineOptions({ name: 'HotaDialog', inheritAttrs: false })

interface DialogAction {
  id: string
  label: string
  type?: 'primary' | 'danger'
  disabled?: boolean
  loading?: boolean
}

interface Props {
  modelValue?: boolean
  title?: string
  size?: string
  status?: 'info' | 'success' | 'warning' | 'error'
  primaryAction?: DialogAction
  cancelLabel?: string
  closeLabel?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: false,
  size: 'small',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  action: [id: string]
}>()

interface HotaLabels {
  cancel?: string
  close?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const icons: Record<string, string> = {
  info: 'dialog-info',
  success: 'dialog-success',
  warning: 'dialog-warning',
  error: 'dialog-error',
}
</script>

<template>
  <ElDialog
    v-bind="$attrs"
    :model-value="modelValue"
    :title="title"
    :class="['hota-dialog--' + size, { 'hota-dialog-custom-content': !status }]"
    :close-on-click-modal="false"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template v-if="status" #header="{ titleId, titleClass }">
      <span :id="titleId" :class="[titleClass, 'hota-dialog-title']" role="heading" aria-level="2">
        <Icon
          :class="['hota-dialog-status', 'hota-dialog-status--' + status]"
          :name="icons[status]"
          size="var(--size_level12)"
        />
        <span>{{ title }}</span>
      </span>
    </template>
    <slot />
    <template #footer>
      <slot name="footer"
        ><ButtonActions
          size="large"
          :primary-action="primaryAction || { id: 'close', label: closeLabel ?? hotaLabels.close ?? '关闭' }"
          :secondary-actions="
            primaryAction ? [{ id: 'cancel', label: cancelLabel ?? hotaLabels.cancel ?? '取消' }] : []
          "
          @action="primaryAction ? emit('action', $event) : emit('update:modelValue', false)"
      /></slot>
    </template>
  </ElDialog>
</template>
