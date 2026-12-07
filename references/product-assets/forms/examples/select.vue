<template>
  <!-- 单选 -->
  <el-select v-model="status" placeholder="请选择">
    <el-option label="在线" value="online" />
  </el-select>

  <!-- 无边框单选 -->
  <el-select v-model="borderlessStatus" class="hota-select--borderless" placeholder="请选择">
    <el-option label="在线" value="online" />
    <el-option label="维护中" value="maintenance" />
  </el-select>

  <!-- 多选 -->
  <el-select
    v-model="selectedDevices"
    multiple
    popper-class="hota-select-checklist"
    aria-label="多选设备分类"
    placeholder="请选择"
  >
    <template #tag="{ data, deleteTag, selectDisabled }">
      <div v-for="option in data" :key="option.value" class="el-select__selected-item">
        <ClosableTag :label="option.currentLabel" :disabled="selectDisabled || option.isDisabled"
          @close="deleteTag($event, option)" />
      </div>
    </template>
    <template #header>
      <el-checkbox
        :model-value="allDevicesSelected"
        :indeterminate="someDevicesSelected"
        @change="setAllDevices"
      >全部</el-checkbox>
    </template>
    <el-option
      v-for="option in multiSelectOptions"
      :key="option.value"
      :label="option.label"
      :value="option.value"
    >
      <span class="el-checkbox" aria-hidden="true">
        <span class="el-checkbox__input" :class="{ 'is-checked': selectedDevices.includes(option.value) }">
          <span class="el-checkbox__inner"></span>
        </span>
      </span>
      <span>{{ option.label }}</span>
    </el-option>
  </el-select>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import ClosableTag from "./src/components/tag/closable-tag.vue";

export default {
  components: { ClosableTag },
  setup() {
    const status = ref("");
    const borderlessStatus = ref("");
    const multiSelectOptions = [
      { value: "gateway", label: "网关" },
      { value: "switch", label: "交换机" },
      { value: "access-point", label: "接入点" },
    ];
    const selectedDevices = ref<string[]>([]);
    const allDevicesSelected = computed(() => selectedDevices.value.length === multiSelectOptions.length);
    const someDevicesSelected = computed(() => selectedDevices.value.length > 0 && !allDevicesSelected.value);
    function setAllDevices(checked: boolean) {
      selectedDevices.value = checked ? multiSelectOptions.map(option => option.value) : [];
    }
    return { status, borderlessStatus, multiSelectOptions, selectedDevices, allDevicesSelected, someDevicesSelected, setAllDevices };
  },
};
</script>
