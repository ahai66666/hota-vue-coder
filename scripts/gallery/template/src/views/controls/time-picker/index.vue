<template>
  <section class="gallery-box gallery-stack" data-component="time-picker">
    <el-time-picker v-model="time" aria-label="时间" placeholder="选择时间" />
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryTimePickerSample",
  setup() {
    const time = ref(null);
    return { time };
  },
};
</script>
