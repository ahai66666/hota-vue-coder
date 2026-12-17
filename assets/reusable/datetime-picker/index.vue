<template>
  <HotaDatePicker :type="type" placement="bottom-start" :fallback-placements="['top-start']" />
</template>
<script lang="ts">

import HotaDatePicker from "../date-picker/index.ts";
export default {
  components: { HotaDatePicker }, name: "HotaDateTimePicker", props: {
  type: { type: String, default: "datetime", validator: value => ["datetime", "datetimerange"].includes(value) },
} };
</script>
