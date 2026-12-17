<template>
  <section class="gallery-box gallery-stack" data-component="empty">
    <HotaEmpty description="暂无设备记录" />
  </section>
</template>

<script lang="ts">

import HotaEmpty from "../../../components/empty/index.ts";
export default {
  components: { HotaEmpty }, name: "GalleryEmptySample" };
</script>
