<template>
  <section class="gallery-box gallery-stack" data-component="menu">
    <div class="gallery-row">
      <HotaSwitch v-model="showPrimaryMenuIcons" :disabled="menuCollapsed"
        aria-label="显示一级菜单图标" />
      <span>显示一级菜单图标</span>
      <HotaSwitch :model-value="menuCollapsed" aria-label="折叠菜单" @update:model-value="setMenuCollapsed" />
      <span>折叠菜单</span>
    </div>
    <HotaMenu v-model="menu" :items="items" :opened="['devices', 'inventory']" :show-icon="showPrimaryMenuIcons"
      class="hota-menu-motion" :class="{ 'hota-menu-motion--rail': menuCollapsed }" :collapsed="iconRail" aria-label="设备菜单" />
    <p class="gallery-note" aria-live="polite">{{ menu }}</p>
  </section>
</template>

<script lang="ts">

import HotaSwitch from "../../../components/switch/index.ts";
import { onUnmounted, ref } from "vue";
import { items } from "../menu/items.ts";
import HotaMenu from "../../../components/menu/index.vue";

export default {
  name: "GalleryMenuSample",
  components: { HotaSwitch, HotaMenu },
  setup() {
    const menu = ref("");
    const showPrimaryMenuIcons = ref(true);
    const menuCollapsed = ref(false);
    const iconRail = ref(false);
    let collapseTimer: ReturnType<typeof setTimeout> | undefined;

    function setMenuCollapsed(collapsed: boolean) {
      clearTimeout(collapseTimer);
      menuCollapsed.value = collapsed;
      if (!collapsed || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        iconRail.value = collapsed;
        return;
      }
      collapseTimer = setTimeout(() => { iconRail.value = true; }, 150);
    }

    onUnmounted(() => clearTimeout(collapseTimer));
    return { items, menu, showPrimaryMenuIcons, menuCollapsed, iconRail, setMenuCollapsed };
  },
};
</script>
