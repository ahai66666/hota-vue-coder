<template>
  <section class="gallery-box gallery-stack" data-component="radio">
    <el-radio-group v-model="radio" aria-label="普通单选"><el-radio value="标准">标准</el-radio><el-radio value="紧凑">紧凑</el-radio><el-radio value="禁用" disabled>禁用</el-radio></el-radio-group>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryRadioSample",
  setup() {
    const radio = ref("标准");
    return { radio };
  },
};
</script>
