<template>
  <section class="gallery-box gallery-stack" data-component="datetime-picker">
    <HotaDateTimePicker v-model="dateTime" type="datetime" placement="bottom-start" :fallback-placements="['top-start']" placeholder="选择日期时间" /><HotaDateTimePicker v-model="dateRange" type="datetimerange" placement="bottom-start" :fallback-placements="['top-start']" start-placeholder="开始日期时间" end-placeholder="结束日期时间" style="width:100%; min-width:0" />
  </section>
</template>

<script lang="ts">

import HotaDateTimePicker from "../../../components/datetime-picker/index.vue";
import { ref } from "vue";

export default {
  components: { HotaDateTimePicker },
  name: "GalleryDatetimePickerSample",
  setup() {
    const dateTime = ref(null);
    const dateRange = ref(null);
    return { dateTime, dateRange };
  },
};
</script>
