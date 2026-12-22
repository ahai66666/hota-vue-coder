<template>
  <section class="gallery-box gallery-stack" data-component="badge">
    <div class="gallery-row"><el-badge :value="3"><el-button @click="badgeCount++">通知</el-button></el-badge><el-badge :value="badgeCount" :max="9"><el-button @click="badgeCount = 0">未处理</el-button></el-badge><el-badge is-dot><span>在线状态</span></el-badge></div>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryBadgeSample",
  setup() {
    const badgeCount = ref(12);
    return { badgeCount };
  },
};
</script>
