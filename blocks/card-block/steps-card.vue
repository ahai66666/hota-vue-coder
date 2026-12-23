<template>
  <SectionCard class="hota-section--flat hota-steps-card">
    <HotaSteps :active="active" :items="steps" :aria-label="label" />
  </SectionCard>
</template>

<script setup lang="ts">
import HotaSteps from "../steps/index.vue";
import SectionCard from "../section-card/index.vue";

defineOptions({ name: "StepsCard" });

interface CardStep {
  id: string;
  title: string;
}

interface Props {
  steps: readonly CardStep[];
  active?: number;
  label?: string;
}

withDefaults(defineProps<Props>(), {
  active: 0,
  label: "流程进度",
});
</script>

<style>
.hota-section.hota-steps-card {
  padding-inline: 9%;
}
</style>
