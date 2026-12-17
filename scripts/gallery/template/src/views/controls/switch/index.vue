<template>
  <section class="gallery-box gallery-stack" data-component="switch">
    <div class="gallery-stack">
      <div class="gallery-switch-row"><strong>基础用法</strong><HotaSwitch v-model="enabled" aria-label="显示在线设备" /><span class="gallery-note" aria-live="polite">{{ enabled ? '已开启' : '已关闭' }}</span></div>
      <div class="gallery-switch-row"><strong>文字描述</strong><HotaSwitch v-model="switchText" active-text="开启" inactive-text="关闭" aria-label="带文字的开关" /></div>
      <div class="gallery-switch-row"><strong>禁用</strong><HotaSwitch :model-value="true" disabled aria-label="禁用且开启" /><HotaSwitch :model-value="false" disabled aria-label="禁用且关闭" /></div>
      <div class="gallery-switch-row"><strong>加载中</strong><HotaSwitch :model-value="true" loading aria-label="加载中的开关" /></div>
    </div>
  </section>
</template>

<script lang="ts">

import HotaSwitch from "../../../components/switch/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSwitch },
  name: "GallerySwitchSample",
  setup() {
    const switchText = ref(false);
    const enabled = ref(true);
    return { switchText, enabled };
  },
};
</script>
