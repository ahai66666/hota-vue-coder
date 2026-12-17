<template>
  <section class="gallery-box gallery-stack" data-component="loading">
    <HotaButton @click="busy = !busy">{{ busy ? '停止加载' : '显示加载' }}</HotaButton><HotaLoading :active="busy" class="official-cell">设备连接状态</HotaLoading>
  </section>
</template>

<script lang="ts">

import HotaLoading from "../../../components/loading/index.vue";
import HotaButton from "../../../components/button/index.ts";
import { ref } from "vue";

export default {
  components: { HotaLoading, HotaButton },
  name: "GalleryLoadingSample",
  setup() {
    const busy = ref(false);
    return { busy };
  },
};
</script>
