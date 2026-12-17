<template>
  <section class="gallery-box gallery-stack" data-component="notification">
    <HotaButton @click="showNotification">通知提示</HotaButton>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaNotification from "../../../components/notification/index.ts";

export default {
  components: { HotaButton },
  name: "GalleryNotificationSample",
  setup() {
    function showNotification() { HotaNotification({ title:"设备通知", message:"设备已完成本地状态同步。" }); }
    return { showNotification };
  },
};
</script>
