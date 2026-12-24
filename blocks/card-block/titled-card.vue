<script setup lang="ts">
import SectionCard from '../section-card/index.vue'

defineOptions({ name: 'TitledCard' })

interface Props {
  statistics?: boolean
  title: string
}

withDefaults(defineProps<Props>(), {
  statistics: false,
})
</script>

<template>
  <SectionCard
    class="hota-section--flat"
    :class="{ 'hota-titled-card--statistics': statistics }"
    :title="title"
  >
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <div v-if="statistics" class="hota-titled-card__statistics"><slot /></div>
    <slot v-else />
  </SectionCard>
</template>

<style>
.hota-titled-card--statistics > .hota-section__body {
  container: hota-statistics / inline-size;
}

.hota-titled-card__statistics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  gap: var(--spacing-4);
}

/* Keep a four-metric summary balanced when only three columns would fit. */
@container hota-statistics (35rem <= width < 47rem) {
  .hota-titled-card__statistics:has(> :nth-child(4):last-child) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
