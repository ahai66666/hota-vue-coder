<template>
  <section class="gallery-box gallery-stack" data-component="page-header">
    <section>
      <h2>一级页面</h2>
      <el-text tag="h3" class="hota-text-page-title">设备管理</el-text>
    </section>
    <section>
      <h2>二级页面</h2>
      <el-page-header class="hota-page-header-icon-only" title="返回" @back="status = '已触发返回'">
        <template #icon>
          <Icon name="arrow-left" size="var(--size_level10)" :stroke-width="1.5" />
        </template>
        <template #content>
          <el-text tag="h3" class="hota-text-page-title">设备详情</el-text>
        </template>
      </el-page-header>
      <p class="gallery-note" aria-live="polite">{{ status }}</p>
    </section>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryPageHeaderSample",
  components: { Icon },
  setup() {
    const status = ref("");
    return { status };
  },
};
</script>
