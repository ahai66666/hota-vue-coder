<template>
  <el-upload v-bind="$attrs" :auto-upload="autoUpload" :drag="drag" :class="{ 'hota-upload-dropzone': drag }">
    <template v-if="drag">
      <div class="hota-upload-illustration" aria-hidden="true">
        <Icon name="file-up" size="var(--size_level14)" />
      </div>
      <p class="hota-upload-title">{{ title ?? hotaLabels.uploadDropHint ?? '将文件拖入此处或点击导入' }}</p>
      <p v-if="description" class="hota-upload-description">{{ description }}</p>
    </template>
    <el-button v-else size="large">{{ buttonLabel ?? hotaLabels.uploadSelectHint ?? '选择本地文件' }}</el-button>
  </el-upload>
  <p v-if="error" class="hota-upload-error" role="alert">{{ error }}</p>
</template>

<script lang="ts">

import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "HotaUpload",
  inject: { hotaLabels: { default: () => ({}) } },
  inheritAttrs: false,
  components: { Icon },
  props: {
    drag: Boolean,
    autoUpload: Boolean,
    title: { type: String, default: undefined },
    buttonLabel: { type: String, default: undefined },
    description: String,
    error: String,
  },
};
</script>
