<template>
  <section class="gallery-box gallery-stack" data-component="slider">
    <div class="gallery-field-control"><el-slider v-model="slider" aria-label="完成比例" /><p class="gallery-note">{{ slider }}%</p></div>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GallerySliderSample",
  setup() {
    const slider = ref(65);
    return { slider };
  },
};
</script>
