<template>
  <SectionCard class="hota-section--flat hota-steps-card">
    <HotaSteps :active="active" :items="steps" :aria-label="label" />
  </SectionCard>
</template>

<script lang="ts">

import HotaSteps from "../steps/index.vue";
import type { PropType } from "vue";
import SectionCard from "../section-card/index.vue";

type CardStep = { id: string; title: string };

export default {
  name: "StepsCard",
  components: { HotaSteps, SectionCard },
  props: {
    steps: { type: Array as PropType<readonly CardStep[]>, required: true },
    active: { type: Number, default: 0 },
    label: { type: String, default: "流程进度" },
  },
};
</script>

<style>
.hota-section.hota-steps-card {
  padding-inline: 9%;
}
</style>
