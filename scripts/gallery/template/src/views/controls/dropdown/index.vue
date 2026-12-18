<template>
  <section class="gallery-box gallery-stack" data-component="dropdown">
    <section v-for="variant in variants" :key="variant.title" class="gallery-stack">
      <h3>{{ variant.title }}</h3>
      <div class="gallery-row">
        <HotaDropdown placement="bottom-start" :popper-options="options" @command="variant.selected = $event">
          <HotaButton>下拉菜单</HotaButton>
          <template #dropdown>
            <el-dropdown-menu>
              <HotaDropdownItem command="导出" :icon="variant.icons ? 'download' : undefined">导出</HotaDropdownItem>
              <HotaDropdownItem command="复制" :icon="variant.icons ? 'copy' : undefined">复制</HotaDropdownItem>
            </el-dropdown-menu>
          </template>
        </HotaDropdown>
        <span class="gallery-note" aria-live="polite">{{ variant.selected }}</span>
      </div>
    </section>
  </section>
</template>

<script lang="ts">
import HotaButton from "../../../components/button/index.ts";
import HotaDropdown from "../../../components/dropdown/index.ts";
import HotaDropdownItem from "../../../components/dropdown/item.vue";
import { ref } from "vue";

export default {
  components: { HotaButton, HotaDropdown, HotaDropdownItem },
  name: "GalleryDropdownSample",
  setup() {
    const variants = ref([
      { title: "下拉菜单（无图标）", icons: false, selected: "" },
      { title: "下拉菜单（带图标）", icons: true, selected: "" },
    ]);
    const options = { modifiers: [{ name: "flip", options: { fallbackPlacements: ["bottom-end", "top-start", "top-end"] } }] };
    return { variants, options };
  },
};
</script>
