<script setup lang="ts">
import { inject } from 'vue'
import { ElButton, ElUpload } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'HotaUpload', inheritAttrs: false })

interface Props {
  drag?: boolean
  autoUpload?: boolean
  title?: string
  buttonLabel?: string
  description?: string
  error?: string
}

withDefaults(defineProps<Props>(), {
  drag: false,
  autoUpload: false,
})

interface HotaLabels {
  uploadDropHint?: string
  uploadSelectHint?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
</script>

<template>
  <ElUpload v-bind="$attrs" :auto-upload="autoUpload" :drag="drag" :class="{ 'hota-upload-dropzone': drag }">
    <template v-if="drag">
      <div class="hota-upload-illustration" aria-hidden="true">
        <Icon name="file-up" size="var(--size_level14)" />
      </div>
      <p class="hota-upload-title">{{ title ?? hotaLabels.uploadDropHint ?? '将文件拖入此处或点击导入' }}</p>
      <p v-if="description" class="hota-upload-description">{{ description }}</p>
    </template>
    <ElButton v-else size="large">{{
      buttonLabel ?? hotaLabels.uploadSelectHint ?? '选择本地文件'
    }}</ElButton>
  </ElUpload>
  <p v-if="error" class="hota-upload-error" role="alert">{{ error }}</p>
</template>
