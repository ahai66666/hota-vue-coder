<template>
  <section class="gallery-box gallery-stack" data-component="checkbox">
    <HotaCheckbox v-model="checked">显示详情</HotaCheckbox>
    <HotaCheckbox disabled>禁用</HotaCheckbox>
    <HotaCheckbox :indeterminate="true">部分选中</HotaCheckbox>
    <el-checkbox-group v-model="checkedGroup" aria-label="设备类型">
      <HotaCheckbox value="网关">网关</HotaCheckbox>
      <HotaCheckbox value="交换机">交换机</HotaCheckbox>
    </el-checkbox-group>
  </section>
</template>

<script lang="ts">

import HotaCheckbox from "../../../components/checkbox/index.ts";
import { ref } from "vue";

export default {
  components: { HotaCheckbox },
  name: "GalleryCheckboxSample",
  setup() {
    const checked = ref(true);
    const checkedGroup = ref(["网关"]);
    return { checked, checkedGroup };
  },
};
</script>
