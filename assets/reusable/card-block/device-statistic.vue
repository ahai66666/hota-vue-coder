<template>
  <HotaStatistic variant="vertical-icon" :title="title" :value="value" unit="台" :icon-tone="iconTone" />
</template>

<script lang="ts">

import HotaStatistic from "../statistic/index.vue";

export default {
  components: { HotaStatistic },
  name: "DeviceStatistic",
  props: {
    title: { type: String, default: "在线设备" },
    value: { type: Number, default: 128 },
    iconTone: { type: String, default: "blue" },
  },
};
</script>
