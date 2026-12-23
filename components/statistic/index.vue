<template>
  <el-statistic :title="title" :value="value" :suffix="unit" :class="{ 'hota-statistic-inline': variant === 'inline' }">
    <template v-if="variant === 'vertical-icon' || variant === 'vertical-filter'" #prefix>
      <DecorativeIcon class="hota-statistic-icon" size="large" :tone="iconTone">
        <Icon :name="icon" size="100%" />
      </DecorativeIcon>
    </template>
    <template v-if="variant === 'vertical-filter'" #title>
      <span class="hota-statistic-filter">
        <span>{{ title }}（</span>
        <HotaSelect :model-value="period" borderless :aria-label="title + (hotaLabels.periodSuffix ?? '统计周期')" @update:model-value="$emit('update:period', $event)">
          <el-option v-for="label in periodOptions" :key="label" :label="label" :value="label" />
        </HotaSelect>
        <span>{{ suffixText ?? hotaLabels.peak ?? '峰值' }}）</span>
      </span>
    </template>
    <template v-if="$slots.suffix" #suffix><slot name="suffix" /></template>
  </el-statistic>
</template>
<script lang="ts">
import { DecorativeIcon, Icon } from "../../../assets/shared/icon.js";
import HotaSelect from "../select/index.vue";
export default {
  name: "HotaStatistic",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { DecorativeIcon, Icon, HotaSelect },
  props: {
    title: String, value: Number, unit: String, period: String, periodOptions: Array,
    variant: { type: String, default: "vertical" }, suffixText: { type: String, default: undefined },
    icon: { type: String, default: "server-filled" }, iconTone: { type: String, default: "blue" },
  },
  emits: ["update:period"],
};
</script>
