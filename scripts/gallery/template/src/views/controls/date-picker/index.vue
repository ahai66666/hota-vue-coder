<template>
  <section class="gallery-box gallery-stack" data-component="date-picker">
    <div class="gallery-row"><el-date-picker v-model="date" type="date" placement="bottom-start" :fallback-placements="['top-start']" aria-label="日期" placeholder="选择日期" /><el-date-picker v-model="datesOnly" type="daterange" placement="bottom-start" :fallback-placements="['top-start']" start-placeholder="开始日期" end-placeholder="结束日期" style="width:100%; min-width:0" /></div>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryDatePickerSample",
  setup() {
    const datesOnly = ref(null);
    const date = ref(null);
    return { datesOnly, date };
  },
};
</script>
