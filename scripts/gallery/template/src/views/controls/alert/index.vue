<template>
  <section class="gallery-box gallery-stack" data-component="alert">
    <div class="gallery-row">
      <HotaSwitch v-model="alertClosable" aria-label="显示关闭按钮" />
      <span>显示关闭按钮</span>
    </div>
    <HotaAlert title="配置已更新" type="success" show-icon :closable="alertClosable" />
    <HotaAlert title="检查连接状态" type="warning" show-icon :closable="alertClosable" />
    <HotaAlert title="同步失败" type="error" show-icon :closable="alertClosable" />
    <HotaAlert title="设备将在今晚维护" type="info" show-icon :closable="alertClosable" />
  </section>
</template>

<script lang="ts">

import HotaSwitch from "../../../components/switch/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSwitch, HotaAlert },
  name: "GalleryAlertSample",
  setup() {
    const alertClosable = ref(true);
    return { alertClosable };
  },
};
</script>
