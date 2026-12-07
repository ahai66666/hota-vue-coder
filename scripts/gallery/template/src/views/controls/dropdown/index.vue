<template>
  <section class="gallery-box gallery-stack" data-component="dropdown">
    <el-dropdown placement="bottom-start" :popper-options="{ modifiers: [{ name: 'flip', options: { fallbackPlacements: ['bottom-end', 'top-start', 'top-end'] } }] }" @command="menu = $event"><el-button>下拉菜单</el-button><template #dropdown><el-dropdown-menu><el-dropdown-item command="导出">导出</el-dropdown-item><el-dropdown-item command="复制">复制</el-dropdown-item></el-dropdown-menu></template></el-dropdown><p class="gallery-note" aria-live="polite">{{ menu }}</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryDropdownSample",
  setup() {
    const menu = ref("");
    return { menu };
  },
};
</script>
