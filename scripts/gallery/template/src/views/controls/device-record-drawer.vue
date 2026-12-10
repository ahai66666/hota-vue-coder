<template>
  <DeviceDetailDrawer v-if="record" :key="record.id" :model-value="modelValue" :device-name="record.name"
    :serial-number="'HOTA-' + String(record.id).padStart(5, '0')" system-version="V2.1.0"
    :status-fields="statusFields" :fields="fields" :groups="groups" :remark="record.remark" :show-actions="false"
    @update:model-value="$emit('update:modelValue', $event)" />
</template>

<script lang="ts">
import { computed } from "vue";
import type { PropType } from "vue";
import DeviceDetailDrawer from "../../components/device-detail-drawer/index.vue";

type RecordDetails = {
  id: number;
  name: string;
  location: string;
  status: string;
  address?: string;
  upgradeStatus?: string;
  lastActiveAt?: string;
  remark?: string;
};
type GroupDetails = { name: string; type: "static" | "dynamic"; level: string; joinedAt: string };

export default {
  name: "GalleryDeviceRecordDrawer",
  components: { DeviceDetailDrawer },
  props: {
    modelValue: Boolean,
    record: Object as PropType<RecordDetails>,
    groups: { type: Array as PropType<readonly GroupDetails[]>, default: () => [] },
  },
  emits: ["update:modelValue"],
  setup(props) {
    const statusFields = computed(() => [
      { id: "status", label: "设备状态", value: props.record?.status },
      { id: "upgrade", label: "升级状态", value: props.record?.upgradeStatus },
      { id: "activity", label: "最新活跃日期", value: props.record?.lastActiveAt },
    ]);
    const fields = computed(() => [
      { id: "location", label: "区域", value: props.record?.location },
      { id: "address", label: "管理地址", value: props.record?.address },
    ]);
    return { statusFields, fields };
  },
};
</script>
