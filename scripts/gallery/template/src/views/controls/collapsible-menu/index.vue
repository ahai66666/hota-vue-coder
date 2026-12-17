<template>
  <section class="gallery-box" data-component="collapsible-menu">
    <CollapsibleMenu label="设备管理">
      <ul class="gallery-stack gallery-collapsible-menu__links">
        <li><HotaLink href="#patterns/second-level-page">设备列表</HotaLink></li>
        <li><HotaLink href="#blocks/card-group">设备分组</HotaLink></li>
      </ul>
    </CollapsibleMenu>
  </section>
</template>

<script lang="ts">

import HotaLink from "../../../components/link/index.ts";
import CollapsibleMenu from "../../../components/collapsible-menu/index.vue";

export default {
  name: "GalleryCollapsibleMenuSample",
  components: { HotaLink, CollapsibleMenu },
};
</script>

<style>
.gallery-collapsible-menu__links {
  margin: 0;
  padding: 0;
  gap: var(--spacing-2);
  list-style: none;
}
</style>
