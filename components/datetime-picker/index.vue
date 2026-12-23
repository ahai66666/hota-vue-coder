<template>
  <ElDatePicker :type="type" placement="bottom-start" :fallback-placements="['top-start']" />
</template>
<script setup lang="ts">
import { ElDatePicker } from "element-plus";

defineOptions({ name: "HotaDateTimePicker" });

interface Props {
  type?: "datetime" | "datetimerange";
}

withDefaults(defineProps<Props>(), {
  type: "datetime",
});
</script>
