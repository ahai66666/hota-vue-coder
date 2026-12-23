<template>
  <HotaStatistic variant="vertical-icon" :title="title" :value="value" unit="台" :icon-tone="iconTone" />
</template>

<script setup lang="ts">
import HotaStatistic from "../statistic/index.vue";

defineOptions({ name: "DeviceStatistic" });

interface Props {
  title: string;
  value: number;
  iconTone?: string;
}

withDefaults(defineProps<Props>(), {
  iconTone: "blue",
});
</script>
