<template>
  <section class="gallery-box gallery-stack gallery-aside-stage" data-block="aside">
    <AsideBlock v-slot="{ collapsed }" v-model:collapsed="asideCollapsed" class="gallery-layout-block gallery-aside-block"
      :class="{ 'gallery-aside-block--collapsed': asideCollapsed }">
      <HotaMenu :items="items" :collapsed="collapsed" :opened="['devices', 'inventory']" model-value="设备列表" aria-label="设备菜单" />
    </AsideBlock>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { items } from "../menu/items.ts";
import HotaMenu from "../../../components/menu/index.vue";
import AsideBlock from "../../../components/aside-block/index.vue";

export default {
  name: "GalleryAsideBlockSample",
  components: { AsideBlock, HotaMenu },
  setup() {
    const asideCollapsed = ref(false);
    return { items, asideCollapsed };
  },
};
</script>
