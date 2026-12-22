<template>
  <section class="gallery-box gallery-stack" data-component="tour">
    <el-button id="official-tour-target" @click="tour = true">开始引导</el-button><el-tour v-model="tour"><el-tour-step target="#official-tour-target" title="开始引导" description="这是一个本地引导示例。" /></el-tour>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryTourSample",
  setup() {
    const tour = ref(false);
    return { tour };
  },
};
</script>
