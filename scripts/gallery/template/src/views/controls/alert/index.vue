<template>
  <section class="gallery-box gallery-stack" data-component="alert">
    <div class="gallery-row">
      <el-switch v-model="alertClosable" aria-label="显示关闭按钮" />
      <span>显示关闭按钮</span>
    </div>
    <el-alert title="配置已更新" type="success" show-icon :closable="alertClosable" />
    <el-alert title="检查连接状态" type="warning" show-icon :closable="alertClosable" />
    <el-alert title="同步失败" type="error" show-icon :closable="alertClosable" />
    <el-alert title="设备将在今晚维护" type="info" show-icon :closable="alertClosable" />
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryAlertSample",
  setup() {
    const alertClosable = ref(true);
    return { alertClosable };
  },
};
</script>
