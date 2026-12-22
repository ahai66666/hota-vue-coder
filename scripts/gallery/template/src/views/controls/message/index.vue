<template>
  <section class="gallery-box gallery-stack" data-component="message">
    <el-button @click="showMessage">消息提示</el-button>
  </section>
</template>

<script lang="ts">
import { ElMessage } from "element-plus";


export default {
  name: "GalleryMessageSample",
  setup() {
    function showMessage() { ElMessage.success("已触发消息提示"); }
    return { showMessage };
  },
};
</script>
