<template>
  <section class="gallery-box gallery-stack" data-component="input-number">
    <div class="gallery-row"><el-input-number v-model="quantity" aria-label="设备数量" :min="1" :max="20" /><el-input-number :model-value="2" aria-label="禁用设备数量" disabled /></div>
  </section>
</template>

<script lang="ts">

import { ref } from "vue";

export default {
  name: "GalleryInputNumberSample",
  setup() {
    const quantity = ref(2);
    return { quantity };
  },
};
</script>
