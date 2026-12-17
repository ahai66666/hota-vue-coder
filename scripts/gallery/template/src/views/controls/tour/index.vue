<template>
  <section class="gallery-box gallery-stack" data-component="tour">
    <HotaButton id="official-tour-target" @click="tour = true">开始引导</HotaButton><HotaTour v-model="tour"><el-tour-step target="#official-tour-target" title="开始引导" description="这是一个本地引导示例。" /></HotaTour>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaTour from "../../../components/tour/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaTour },
  name: "GalleryTourSample",
  setup() {
    const tour = ref(false);
    return { tour };
  },
};
</script>
