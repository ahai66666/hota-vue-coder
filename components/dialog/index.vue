<template>
  <el-dialog v-bind="$attrs" :model-value="modelValue" :title="title"
    :class="['hota-dialog--' + size, { 'hota-dialog-custom-content': !status }]"
    :close-on-click-modal="false" @update:model-value="$emit('update:modelValue', $event)">
    <template v-if="status" #header="{ titleId, titleClass }">
      <span :id="titleId" :class="[titleClass, 'hota-dialog-title']" role="heading" aria-level="2">
        <Icon :class="['hota-dialog-status', 'hota-dialog-status--' + status]"
          :name="icons[status]" size="var(--size_level12)" />
        <span>{{ title }}</span>
      </span>
    </template>
    <slot />
    <template #footer>
      <slot name="footer"><ButtonActions size="large" :primary-action="primaryAction || { id: 'close', label: closeLabel ?? hotaLabels.close ?? '关闭' }"
        :secondary-actions="primaryAction ? [{ id: 'cancel', label: cancelLabel ?? hotaLabels.cancel ?? '取消' }] : []"
        @action="primaryAction ? $emit('action', $event) : $emit('update:modelValue', false)" /></slot>
    </template>
  </el-dialog>
</template>

<script lang="ts">
import { Icon } from "../../../assets/shared/icon.js";
import ButtonActions from "../button-actions/index.vue";

export default {
  name: "HotaDialog",
  inject: { hotaLabels: { default: () => ({}) } },
  inheritAttrs: false,
  components: { Icon, ButtonActions },
  props: {
    modelValue: Boolean,
    title: String,
    size: { type: String, default: "small" },
    status: String,
    primaryAction: Object,
    cancelLabel: { type: String, default: undefined },
    closeLabel: { type: String, default: undefined },
  },
  emits: ["update:modelValue", "action"],
  setup() {
    return { icons: { info: "dialog-info", success: "dialog-success", warning: "dialog-warning", error: "dialog-error" } };
  },
};
</script>
