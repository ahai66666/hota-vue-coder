<template>
  <section class="gallery-box gallery-stack" data-component="text">
    <HotaText tag="h2" class="hota-text-page-title">页面级标题</HotaText>
    <HotaText tag="h3" class="hota-text-heading">标题文本</HotaText>
    <HotaText>普通文本</HotaText>
    <HotaText type="info" class="hota-text-description">说明文字</HotaText>
    <HotaText type="danger">错误提示文字</HotaText>
  </section>
</template>

<script lang="ts">

import HotaText from "../../../components/text/index.ts";
export default {
  components: { HotaText }, name: "GalleryTextSample" };
</script>
