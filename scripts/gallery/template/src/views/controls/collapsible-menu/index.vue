<template>
  <section class="gallery-box" data-component="collapsible-menu">
    <CollapsibleMenu label="设备管理">
      <ul class="gallery-stack gallery-collapsible-menu__links">
        <li><el-link href="#patterns/second-level-page">设备列表</el-link></li>
        <li><el-link href="#blocks/card-group">设备分组</el-link></li>
      </ul>
    </CollapsibleMenu>
  </section>
</template>

<script lang="ts">
import CollapsibleMenu from "../../../components/collapsible-menu/index.vue";

export default {
  name: "GalleryCollapsibleMenuSample",
  components: { CollapsibleMenu },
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
