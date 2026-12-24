<script setup lang="ts">
import { ElTabPane } from 'element-plus'
import HotaTabs from '../tabs/index.vue'
import DeviceTableCard from './device-table-card.vue'
import SectionCard from '../section-card/index.vue'

defineOptions({ name: 'TabbedDeviceTableCard' })

interface DeviceRow {
  id: string | number
  name: string
  location?: string
  status?: string
  [key: string]: unknown
}

interface DeviceTab {
  id: string
  label: string
  records: readonly DeviceRow[]
}

interface Props {
  modelValue: string
  tabs: readonly DeviceTab[]
  selectable?: boolean
  linkNames?: boolean
}

withDefaults(defineProps<Props>(), {
  selectable: false,
  linkNames: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'status-change': [payload: { ids: (string | number)[]; status: string }]
  'current-change': [tabId: string, row: DeviceRow | null]
  'name-click': [row: DeviceRow, tabId: string]
}>()
</script>

<template>
  <SectionCard class="hota-section--flat hota-tabbed-device-table-card" aria-label="带页签的设备表格">
    <HotaTabs :model-value="modelValue" @update:model-value="emit('update:modelValue', String($event))">
      <ElTabPane v-for="tab in tabs" :key="tab.id" :name="tab.id" :label="tab.label" lazy>
        <DeviceTableCard
          class="hota-tabbed-device-table-card__table"
          :records="tab.records"
          :selectable="selectable"
          :single-select="!selectable"
          :link-names="linkNames"
          @name-click="emit('name-click', $event, tab.id)"
          @current-change="emit('current-change', tab.id, $event)"
          @status-change="emit('status-change', $event)"
        />
      </ElTabPane>
    </HotaTabs>
  </SectionCard>
</template>

<style>
.hota-tabbed-device-table-card .hota-tabbed-device-table-card__table {
  padding: 0;
  background: transparent;
}
</style>
