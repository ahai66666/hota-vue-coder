<template>
  <section class="gallery-box gallery-stack gallery-aside-stage" data-block="aside">
    <AsideBlock v-model:collapsed="asideCollapsed" class="gallery-layout-block gallery-aside-block"
      :class="{ 'gallery-aside-block--collapsed': asideCollapsed }" :items="items"
      :opened="['devices','inventory']" active="设备列表" />
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { items } from "../menu/items.ts";
import AsideBlock from "../../../components/aside-block/index.vue";

export default {
  name: "GalleryAsideBlockSample",
  components: { AsideBlock },
  setup() {
    const asideCollapsed = ref(false);
    return { items, asideCollapsed };
  },
};
</script>
