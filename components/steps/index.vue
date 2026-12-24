<script setup lang="ts">
import { ElStep, ElSteps } from 'element-plus'

defineOptions({ name: 'HotaSteps' })

interface StepItem {
  id: string | number
  title: string
  description?: string
}

interface Props {
  items?: readonly StepItem[]
}

withDefaults(defineProps<Props>(), {
  items: () => [],
})
</script>

<template>
  <ElSteps align-center finish-status="success">
    <slot
      ><ElStep v-for="step in items" :key="step.id" :title="step.title" :description="step.description"
    /></slot>
  </ElSteps>
</template>
