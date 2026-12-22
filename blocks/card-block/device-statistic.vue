<template>
  <HotaStatistic variant="vertical-icon" :title="title" :value="value" unit="台" :icon-tone="iconTone" />
</template>

<script lang="ts">

import HotaStatistic from "../statistic/index.vue";

export default {
  components: { HotaStatistic },
  name: "DeviceStatistic",
  props: {
    title: { type: String, required: true },
    value: { type: Number, required: true },
    iconTone: { type: String, default: "blue" },
  },
};
</script>
