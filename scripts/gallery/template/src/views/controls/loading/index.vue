<template>
  <section class="gallery-box gallery-stack" data-component="loading">
    <el-button @click="busy = !busy">{{ busy ? '停止加载' : '显示加载' }}</el-button><div v-loading="busy" class="official-watermark">设备连接状态</div>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryLoadingSample",
  setup() {
    const busy = ref(false);
    return { busy };
  },
};
</script>
