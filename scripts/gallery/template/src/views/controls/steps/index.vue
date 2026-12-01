<template>
  <section class="gallery-box gallery-stack" data-component="steps">
    <el-steps :active="step" finish-status="success"><el-step title="创建" /><el-step title="审核" /><el-step title="完成" /></el-steps><el-button @click="step = (step + 1) % 4">更新步骤</el-button>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryStepsSample",
  setup() {
    const step = ref(1);
    return { step };
  },
};
</script>
