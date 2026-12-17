<template>
  <section class="gallery-box gallery-stack" data-component="skeleton">
    <HotaSkeleton :loading="skeleton" animated><template #template><el-skeleton-item variant="h3" /><el-skeleton-item variant="text" /></template><p>设备信息已加载。</p></HotaSkeleton><HotaButton @click="skeleton = !skeleton">{{ skeleton ? '显示内容' : '显示骨架屏' }}</HotaButton>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaSkeleton from "../../../components/skeleton/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaSkeleton },
  name: "GallerySkeletonSample",
  setup() {
    const skeleton = ref(true);
    return { skeleton };
  },
};
</script>
