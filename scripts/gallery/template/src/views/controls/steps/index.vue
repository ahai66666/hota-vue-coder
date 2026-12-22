<template>
  <section class="gallery-box gallery-stack" data-component="steps">
    <HotaSteps align-center :active="step" finish-status="success">
      <el-step v-for="title in steps" :key="title" :title="title" />
    </HotaSteps>
    <el-button @click="step = (step + 1) % (steps.length + 1)">更新步骤</el-button>
  </section>
</template>

<script lang="ts">

import HotaSteps from "../../../components/steps/index.vue";
import { ref } from "vue";

export default {
  components: {HotaSteps},
  name: "GalleryStepsSample",
  setup() {
    const steps = ["创建", "审核", "执行", "验证", "完成"];
    const step = ref(1);
    return { steps, step };
  },
};
</script>
