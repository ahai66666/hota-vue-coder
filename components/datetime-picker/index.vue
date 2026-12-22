<template>
  <el-date-picker :type="type" placement="bottom-start" :fallback-placements="['top-start']" />
</template>
<script lang="ts">

export default {
name: "HotaDateTimePicker", props: {
  type: { type: String, default: "datetime", validator: value => ["datetime", "datetimerange"].includes(value) },
} };
</script>
