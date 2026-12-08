<template>
  <section class="gallery-box gallery-stack" data-component="tabs">
    <section aria-labelledby="tabs-standard-demo">
      <h2 id="tabs-standard-demo">基础标签页</h2>
      <el-tabs v-model="tab">
        <el-tab-pane label="概览" name="overview">设备运行概况</el-tab-pane>
        <el-tab-pane label="详情" name="detail">查看设备连接状态和设置。</el-tab-pane>
      </el-tabs>
    </section>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryTabsSample",
  setup() {
    const tab = ref("overview");
    return { tab };
  },
};
</script>
