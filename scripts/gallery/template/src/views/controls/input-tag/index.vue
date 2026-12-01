<template>
  <section class="gallery-box gallery-stack" data-component="input-tag">
    <el-input-tag v-model="inputTags" aria-label="标签输入" placeholder="输入标签后按 Enter" />
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryInputTagSample",
  setup() {
    const inputTags = ref(["运行中"]);
    return { inputTags };
  },
};
</script>
