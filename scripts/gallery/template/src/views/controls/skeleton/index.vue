<template>
  <section class="gallery-box gallery-stack" data-component="skeleton">
    <el-skeleton :loading="skeleton" animated><template #template><el-skeleton-item variant="h3" /><el-skeleton-item variant="text" /></template><p>设备信息已加载。</p></el-skeleton><el-button @click="skeleton = !skeleton">{{ skeleton ? '显示内容' : '显示骨架屏' }}</el-button>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GallerySkeletonSample",
  setup() {
    const skeleton = ref(true);
    return { skeleton };
  },
};
</script>
