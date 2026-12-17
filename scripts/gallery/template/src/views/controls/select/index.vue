<template>
  <section class="gallery-box gallery-stack" data-component="select">
    <section>
      <h2>有边框单选</h2>
      <HotaSelect v-model="select" class="gallery-field-control" aria-label="设备分类" placeholder="请选择"><el-option-group :label="'设备'"><el-option label="网关" value="gateway" /><el-option label="交换机" value="switch" /><el-option label="已下线" value="offline" disabled /></el-option-group></HotaSelect>
    </section>
    <section>
      <h2>无边框单选</h2>
      <HotaSelect v-model="borderlessSelect" borderless aria-label="无边框设备分类" placeholder="请选择">
        <el-option v-for="option in multiSelectOptions" :key="option.value" :label="option.label" :value="option.value" />
      </HotaSelect>
    </section>
    <section>
      <h2>多选</h2>
      <HotaSelect v-model="selectedDevices" multiple :options="multiSelectOptions" class="gallery-field-control"
        aria-label="多选设备分类" placeholder="请选择" />
    </section>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import { ref } from "vue";

export default {
  components: { HotaSelect },
  name: "GallerySelectSample",
  setup() {
    const select = ref("");
    const borderlessSelect = ref("");
    const multiSelectOptions = [
      { value: "gateway", label: "网关" },
      { value: "switch", label: "交换机" },
      { value: "access-point", label: "接入点" },
    ];
    const selectedDevices = ref<string[]>([]);
    return { select, borderlessSelect, multiSelectOptions, selectedDevices };
  },
};
</script>
