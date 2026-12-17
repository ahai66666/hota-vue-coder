<template>
  <section class="gallery-box gallery-stack" data-component="date-picker">
    <div class="gallery-row"><HotaDatePicker v-model="date" type="date" placement="bottom-start" :fallback-placements="['top-start']" aria-label="日期" placeholder="选择日期" /><HotaDatePicker v-model="datesOnly" type="daterange" range-separator="~" placement="bottom-start" :fallback-placements="['top-start']" start-placeholder="开始日期" end-placeholder="结束日期" style="width:100%; min-width:0" /></div>
    <section>
      <h2>无边框日期选择器</h2>
      <HotaDatePicker
        v-model="borderlessDate"
        class="hota-date-picker--borderless"
        type="date"
        value-format="YYYY-MM-DD"
        placement="bottom-start"
        :fallback-placements="['top-start']"
        :editable="false"
        :clearable="false"
        :prefix-icon="DateChevron"
        aria-label="无边框日期"
        placeholder="选择日期"
      />
    </section>
    <section>
      <h2>无边框日期区间选择器</h2>
      <HotaDatePicker
        v-model="borderlessRange"
        class="hota-date-picker--borderless"
        type="daterange"
        range-separator="~"
        value-format="YYYY-MM-DD"
        placement="bottom-start"
        :fallback-placements="['top-start']"
        :editable="false"
        :clearable="false"
        :prefix-icon="DateChevron"
        aria-label="无边框日期区间"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
      />
    </section>
  </section>
</template>

<script lang="ts">

import HotaDatePicker from "../../../components/date-picker/index.ts";
import { h, ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  components: { HotaDatePicker },
  name: "GalleryDatePickerSample",
  setup() {
    const datesOnly = ref(null);
    const date = ref(null);
    const borderlessDate = ref("");
    const borderlessRange = ref<[string, string] | null>(null);
    const DateChevron = () => h(Icon, { name: "chevron-down", size: "14px", "aria-hidden": "true" });
    return { datesOnly, date, borderlessDate, borderlessRange, DateChevron };
  },
};
</script>
