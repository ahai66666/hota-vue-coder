<template>
  <section class="gallery-box gallery-stack" data-component="date-panel">
    <div class="official-scroll"><HotaDatePickerPanel v-model="date" /></div>
  </section>
</template>

<script lang="ts">

import HotaDatePickerPanel from "../../../components/date-panel/index.ts";
import { ref } from "vue";

export default {
  components: { HotaDatePickerPanel },
  name: "GalleryDatePanelSample",
  setup() {
    const date = ref(new Date());
    return { date };
  },
};
</script>
