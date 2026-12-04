<template>
  <el-tabs :model-value="modelValue" class="hota-card-tabs" stretch @update:model-value="$emit('update:modelValue', $event)">
    <el-tab-pane v-for="tab in tabs" :key="tab.id" :name="tab.id" :label="tab.label" lazy>
      <template #label>
        <slot name="tab" :tab="tab">
          <SectionCard class="hota-section--flat hota-card-tabs__label">{{ tab.label }}</SectionCard>
        </slot>
      </template>
      <slot :tab="tab" />
    </el-tab-pane>
  </el-tabs>
</template>

<script lang="ts">
import type { PropType } from "vue";
import SectionCard from "../section-card/index.vue";

type CardTab = { id: string; label: string };

export default {
  name: "CardGroup",
  components: { SectionCard },
  props: {
    modelValue: { type: String, required: true },
    tabs: { type: Array as PropType<readonly CardTab[]>, required: true },
  },
  emits: ["update:modelValue"],
};
</script>
