<template>
  <section class="gallery-box gallery-stack" data-component="space">
    <section>
      <h2>横排 · 工具栏操作</h2>
      <el-space wrap style="gap: var(--spacing-inline)">
        <el-button @click="status = '已点击编辑'">编辑</el-button>
        <el-button @click="status = '已点击复制'">复制</el-button>
        <el-button @click="status = '已点击导出'">导出</el-button>
      </el-space>
      <p v-if="status" class="gallery-note" aria-live="polite">{{ status }}</p>
    </section>
    <section>
      <h2>竖排 · 设备状态</h2>
      <el-space direction="vertical" alignment="flex-start" style="gap: var(--spacing-2)">
        <HotaTag type="success">网关运行正常</HotaTag>
        <HotaTag type="warning">交换机待检查</HotaTag>
      </el-space>
    </section>
  </section>
</template>

<script lang="ts">

import HotaTag from "../../../components/tag/index.vue";
import { ref } from "vue";

export default {
  components: {HotaTag},
  name: "GallerySpaceSample",
  setup() {
    const status = ref("");
    return { status };
  },
};
</script>
