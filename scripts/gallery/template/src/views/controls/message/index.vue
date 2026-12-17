<template>
  <section class="gallery-box gallery-stack" data-component="message">
    <HotaButton @click="showMessage">消息提示</HotaButton>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaMessage from "../../../components/message/index.ts";

export default {
  components: { HotaButton },
  name: "GalleryMessageSample",
  setup() {
    function showMessage() { HotaMessage.success("已触发消息提示"); }
    return { showMessage };
  },
};
</script>
