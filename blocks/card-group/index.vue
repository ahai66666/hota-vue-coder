<script setup lang="ts">
import { ElTabPane } from 'element-plus'
import HotaTabs from '../tabs/index.vue'
import SectionCard from '../section-card/index.vue'

defineOptions({ name: 'CardGroup' })

interface CardTab {
  id: string
  label: string
  [key: string]: unknown
}

interface Props {
  modelValue: string
  tabs: readonly CardTab[]
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <HotaTabs
    :model-value="modelValue"
    variant="card"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <ElTabPane v-for="tab in tabs" :key="tab.id" :name="tab.id" :label="tab.label" lazy>
      <template #label>
        <slot name="tab" :tab="tab">
          <SectionCard class="hota-section--flat hota-card-tabs__label">{{ tab.label }}</SectionCard>
        </slot>
      </template>
      <slot :tab="tab" />
    </ElTabPane>
  </HotaTabs>
</template>
