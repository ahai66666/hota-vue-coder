<template>
  <section class="gallery-box gallery-stack" data-component="slider">
    <div class="gallery-field-control"><HotaSlider v-model="slider" aria-label="完成比例" /><p class="gallery-note">{{ slider }}%</p></div>
  </section>
</template>

<script lang="ts">

import HotaSlider from "../../../components/slider/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSlider },
  name: "GallerySliderSample",
  setup() {
    const slider = ref(65);
    return { slider };
  },
};
</script>
