<template>
  <section class="gallery-box gallery-stack" data-component="date-panel">
    <div class="official-scroll"><el-date-picker-panel v-model="date" /></div>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryDatePanelSample",
  setup() {
    const date = ref(new Date());
    return { date };
  },
};
</script>
