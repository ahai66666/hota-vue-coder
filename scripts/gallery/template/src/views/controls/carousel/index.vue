<template>
  <section class="gallery-box gallery-stack" data-component="carousel">
    <el-carousel class="gallery-motion" height="110px" :autoplay="false" arrow="hover"><el-carousel-item v-for="item in ['运行概览','设备信息','历史记录']" :key="item"><div class="gallery-carousel-slide">{{ item }}</div></el-carousel-item></el-carousel>
  </section>
</template>

<script lang="ts">

export default {
  name: "GalleryCarouselSample" };
</script>
