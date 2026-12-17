<template>
  <section class="gallery-box gallery-stack" data-component="drawer">
    <HotaButton @click="drawer = true">打开抽屉</HotaButton>
    <HotaDrawer v-model="drawer" title="通知详情">
      <p>设备已完成状态同步。</p>
      <template #footer>
        <ButtonActions
          :primary-action="{ id: 'confirm', label: '确认' }"
          :secondary-actions="[{ id: 'cancel', label: '取消' }]"
          @action="drawer = false"
        />
      </template>
    </HotaDrawer>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import { ref } from "vue";
import ButtonActions from "../../../components/button-actions/index.vue";
import HotaDrawer from "../../../components/drawer/index.vue";

export default {
  name: "GalleryDrawerSample",
  components: { HotaButton, ButtonActions, HotaDrawer },
  setup() {
    const drawer = ref(false);
    return { drawer };
  },
};
</script>
