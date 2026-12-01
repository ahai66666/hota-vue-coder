<template>
  <section class="gallery-box gallery-stack" data-component="card">
    <el-card shadow="never"><template #header>设备概览</template><p>当前有 128 台在线设备。</p><template #footer><el-button @click="status = '已触发卡片操作'">查看详情</el-button></template></el-card><p class="gallery-note" aria-live="polite">{{ status }}</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryCardSample",
  setup() {
    const status = ref("");
    return { status };
  },
};
</script>
