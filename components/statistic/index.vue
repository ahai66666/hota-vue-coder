<template>
  <ElStatistic :title="title" :value="value" :suffix="unit" :class="{ 'hota-statistic-inline': variant === 'inline' }">
    <template v-if="variant === 'vertical-icon' || variant === 'vertical-filter'" #prefix>
      <DecorativeIcon class="hota-statistic-icon" size="large" :tone="iconTone">
        <Icon :name="icon" size="100%" />
      </DecorativeIcon>
    </template>
    <template v-if="variant === 'vertical-filter'" #title>
      <span class="hota-statistic-filter">
        <span>{{ title }}（</span>
        <HotaSelect :model-value="period" borderless :aria-label="(title ?? '') + (hotaLabels.periodSuffix ?? '统计周期')" @update:model-value="emit('update:period', String($event ?? ''))">
          <ElOption v-for="label in periodOptions" :key="label" :label="label" :value="label" />
        </HotaSelect>
        <span>{{ suffixText ?? hotaLabels.peak ?? '峰值' }}）</span>
      </span>
    </template>
    <template v-if="$slots.suffix" #suffix><slot name="suffix" /></template>
  </ElStatistic>
</template>
<script setup lang="ts">
import { inject } from "vue";
import { ElOption, ElStatistic } from "element-plus";
import { DecorativeIcon, Icon } from "../../../assets/shared/icon.js";
import HotaSelect from "../select/index.vue";

defineOptions({ name: "HotaStatistic" });

interface Props {
  title?: string;
  value?: number;
  unit?: string;
  period?: string;
  periodOptions?: readonly string[];
  variant?: "vertical" | "inline" | "vertical-icon" | "vertical-filter";
  suffixText?: string;
  icon?: string;
  iconTone?: string;
}

withDefaults(defineProps<Props>(), {
  variant: "vertical",
  icon: "server-filled",
  iconTone: "blue",
});

const emit = defineEmits<{
  "update:period": [value: string];
}>();

const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
</script>
