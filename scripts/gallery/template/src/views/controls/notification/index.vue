<template>
  <section class="gallery-box gallery-stack" data-component="notification">
    <el-button @click="showNotification">通知提示</el-button>
  </section>
</template>

<script lang="ts">
import { ElNotification } from "element-plus";


export default {
  name: "GalleryNotificationSample",
  setup() {
    function showNotification() { ElNotification({ title:"设备通知", message:"设备已完成本地状态同步。" }); }
    return { showNotification };
  },
};
</script>
