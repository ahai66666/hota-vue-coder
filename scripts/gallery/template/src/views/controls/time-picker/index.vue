<template>
  <section class="gallery-box gallery-stack" data-component="time-picker">
    <HotaTimePicker v-model="time" aria-label="时间" placeholder="选择时间" />
  </section>
</template>

<script lang="ts">

import HotaTimePicker from "../../../components/time-picker/index.ts";
import { ref } from "vue";

export default {
  components: { HotaTimePicker },
  name: "GalleryTimePickerSample",
  setup() {
    const time = ref(null);
    return { time };
  },
};
</script>
