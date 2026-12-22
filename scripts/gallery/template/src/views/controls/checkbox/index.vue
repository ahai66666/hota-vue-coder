<template>
  <section class="gallery-box gallery-stack" data-component="checkbox">
    <el-checkbox v-model="checked">显示详情</el-checkbox>
    <el-checkbox disabled>禁用</el-checkbox>
    <el-checkbox :indeterminate="true">部分选中</el-checkbox>
    <el-checkbox-group v-model="checkedGroup" aria-label="设备类型">
      <el-checkbox value="网关">网关</el-checkbox>
      <el-checkbox value="交换机">交换机</el-checkbox>
    </el-checkbox-group>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryCheckboxSample",
  setup() {
    const checked = ref(true);
    const checkedGroup = ref(["网关"]);
    return { checked, checkedGroup };
  },
};
</script>
