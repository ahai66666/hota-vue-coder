<template>
  <section class="gallery-box gallery-stack" data-component="dropdown">
    <HotaDropdown placement="bottom-start" :popper-options="{ modifiers: [{ name: 'flip', options: { fallbackPlacements: ['bottom-end', 'top-start', 'top-end'] } }] }" @command="menu = $event"><HotaButton>下拉菜单</HotaButton><template #dropdown><el-dropdown-menu><el-dropdown-item command="导出">导出</el-dropdown-item><el-dropdown-item command="复制">复制</el-dropdown-item></el-dropdown-menu></template></HotaDropdown><p class="gallery-note" aria-live="polite">{{ menu }}</p>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaDropdown from "../../../components/dropdown/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaDropdown },
  name: "GalleryDropdownSample",
  setup() {
    const menu = ref("");
    return { menu };
  },
};
</script>
