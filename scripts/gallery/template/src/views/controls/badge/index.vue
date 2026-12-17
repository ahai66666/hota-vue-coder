<template>
  <section class="gallery-box gallery-stack" data-component="badge">
    <div class="gallery-row"><HotaBadge :value="3"><HotaButton @click="badgeCount++">通知</HotaButton></HotaBadge><HotaBadge :value="badgeCount" :max="9"><HotaButton @click="badgeCount = 0">未处理</HotaButton></HotaBadge><HotaBadge is-dot><span>在线状态</span></HotaBadge></div>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaBadge from "../../../components/badge/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaBadge },
  name: "GalleryBadgeSample",
  setup() {
    const badgeCount = ref(12);
    return { badgeCount };
  },
};
</script>
