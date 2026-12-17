<template>
  <section class="gallery-box gallery-stack" data-component="image">
    <div class="gallery-row"><HotaImage class="official-image" src="./assets/uploads/image.jpg" fit="cover" alt="组件示例图片" :preview-src-list="imageUrls" /><HotaButton @click="imageOpen = true">打开图片查看器</HotaButton></div><el-image-viewer v-if="imageOpen" :url-list="imageUrls" @close="imageOpen = false" />
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaImage from "../../../components/image/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaImage },
  name: "GalleryImageSample",
  setup() {
    const imageOpen = ref(false);
    const imageUrls = ["./assets/uploads/image.jpg"];
    return { imageOpen, imageUrls };
  },
};
</script>

<style>
.official-image { width:7.5rem; height:5rem; border-radius:var(--radius-container); }
</style>
