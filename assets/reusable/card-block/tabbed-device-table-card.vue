<template>
  <SectionCard class="hota-section--flat hota-tabbed-device-table-card" aria-label="带页签的设备表格">
    <HotaTabs :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <el-tab-pane v-for="tab in tabs" :key="tab.id" :name="tab.id" :label="tab.label" lazy>
        <DeviceTableCard class="hota-tabbed-device-table-card__table" :records="tab.records"
          :selectable="selectable" :single-select="!selectable" :link-names="linkNames"
          @name-click="$emit('name-click', $event, tab.id)"
          @current-change="$emit('current-change', tab.id, $event)"
          @status-change="$emit('status-change', $event)" />
      </el-tab-pane>
    </HotaTabs>
  </SectionCard>
</template>

<script lang="ts">

import HotaTabs from "../tabs/index.vue";
import type { PropType } from "vue";
import DeviceTableCard from "./device-table-card.vue";
import SectionCard from "../section-card/index.vue";

type DeviceRow = { id: string | number; name: string; location: string; status: string };
type DeviceTab = { id: string; label: string; records: readonly DeviceRow[] };

export default {
  name: "TabbedDeviceTableCard",
  components: { HotaTabs, DeviceTableCard, SectionCard },
  props: {
    modelValue: { type: String, required: true },
    tabs: { type: Array as PropType<readonly DeviceTab[]>, required: true },
    selectable: Boolean,
    linkNames: Boolean,
  },
  emits: ["update:modelValue", "status-change", "current-change", "name-click"],
};
</script>

<style>
.hota-tabbed-device-table-card .hota-tabbed-device-table-card__table {
  padding: 0;
  background: transparent;
}
</style>
