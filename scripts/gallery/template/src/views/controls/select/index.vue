<template>
  <section class="gallery-box gallery-stack" data-component="select">
    <section>
      <h2>有边框单选</h2>
      <el-select v-model="select" class="gallery-field-control" aria-label="设备分类" placeholder="请选择"><el-option-group :label="'设备'"><el-option label="网关" value="gateway" /><el-option label="交换机" value="switch" /><el-option label="已下线" value="offline" disabled /></el-option-group></el-select>
    </section>
    <section>
      <h2>无边框单选</h2>
      <el-select v-model="borderlessSelect" class="hota-select--borderless" aria-label="无边框设备分类" placeholder="请选择">
        <el-option v-for="option in multiSelectOptions" :key="option.value" :label="option.label" :value="option.value" />
      </el-select>
    </section>
    <section>
      <h2>多选</h2>
      <el-select
        v-model="selectedDevices"
        class="gallery-field-control"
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
    </section>
  </section>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import ClosableTag from "../../../components/tag/closable-tag.vue";

export default {
  name: "GallerySelectSample",
  components: { ClosableTag },
  setup() {
    const select = ref("");
    const borderlessSelect = ref("");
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
    return { select, borderlessSelect, multiSelectOptions, selectedDevices, allDevicesSelected, someDevicesSelected, setAllDevices };
  },
};
</script>
