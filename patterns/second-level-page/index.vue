<script setup lang="ts">
import DeviceInfoCard from '../../components/card-block/device-info-card.vue'
import FirstLevelPage from '../first-level-page/index.vue'

defineOptions({ name: 'SecondLevelPage', inheritAttrs: false })

interface DeviceOverview {
  name: string
  description: string
  tags?: readonly { id: string; label: string; color: string }[]
  fields?: readonly { id: string; label: string; value?: string | number | null }[]
}

interface Props {
  title?: string
  deviceOverview?: DeviceOverview
}

withDefaults(defineProps<Props>(), { title: '' })
</script>

<template>
  <FirstLevelPage :title="title" v-bind="$attrs">
    <template
      v-for="name in Object.keys($slots).filter((name) => name !== 'default' && name !== 'device-actions')"
      :key="name"
      #[name]="scope"
    >
      <slot :name="name" v-bind="scope || {}" />
    </template>
    <template #default>
      <DeviceInfoCard
        v-if="deviceOverview"
        :name="deviceOverview.name"
        :description="deviceOverview.description"
        :tags="deviceOverview.tags"
        :fields="deviceOverview.fields"
      >
        <template v-if="$slots['device-actions']" #actions><slot name="device-actions" /></template>
      </DeviceInfoCard>
      <slot />
    </template>
  </FirstLevelPage>
</template>
