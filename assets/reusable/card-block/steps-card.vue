<template>
  <SectionCard class="hota-section--flat hota-steps-card">
    <el-steps align-center :active="active" finish-status="success" :aria-label="label">
      <el-step v-for="step in steps" :key="step.id" :title="step.title" />
    </el-steps>
  </SectionCard>
</template>

<script lang="ts">
import type { PropType } from "vue";
import SectionCard from "../section-card/index.vue";

type CardStep = { id: string; title: string };

export default {
  name: "StepsCard",
  components: { SectionCard },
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
