<template>
  <el-upload v-bind="$attrs" :auto-upload="autoUpload" :drag="drag" :class="{ 'hota-upload-dropzone': drag }">
    <template v-if="drag">
      <div class="hota-upload-illustration" aria-hidden="true">
        <Icon name="file-up" size="var(--size_level14)" />
      </div>
      <p class="hota-upload-title">{{ title }}</p>
      <p v-if="description" class="hota-upload-description">{{ description }}</p>
    </template>
    <HotaButton v-else size="large">{{ buttonLabel }}</HotaButton>
  </el-upload>
  <p v-if="error" class="hota-upload-error" role="alert">{{ error }}</p>
</template>

<script lang="ts">

import HotaButton from "../button/index.ts";
import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "HotaUpload",
  inheritAttrs: false,
  components: { HotaButton, Icon },
  props: {
    drag: Boolean,
    autoUpload: Boolean,
    title: { type: String, default: "将文件拖入此处或点击导入" },
    buttonLabel: { type: String, default: "选择本地文件" },
    description: String,
    error: String,
  },
};
</script>
