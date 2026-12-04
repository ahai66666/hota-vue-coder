<template>
  <SectionCard class="hota-section--flat" :title="title">
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <slot />
  </SectionCard>
</template>

<script lang="ts">
import SectionCard from "../section-card/index.vue";

export default {
  name: "TitledCard",
  components: { SectionCard },
  props: { title: { type: String, required: true } },
};
</script>
