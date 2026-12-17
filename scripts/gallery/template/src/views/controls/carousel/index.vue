<template>
  <section class="gallery-box gallery-stack" data-component="carousel">
    <HotaCarousel class="gallery-motion" height="110px" :autoplay="false" arrow="hover"><el-carousel-item v-for="item in ['运行概览','设备信息','历史记录']" :key="item"><div class="gallery-carousel-slide">{{ item }}</div></el-carousel-item></HotaCarousel>
  </section>
</template>

<script lang="ts">

import HotaCarousel from "../../../components/carousel/index.ts";
export default {
  components: { HotaCarousel }, name: "GalleryCarouselSample" };
</script>
