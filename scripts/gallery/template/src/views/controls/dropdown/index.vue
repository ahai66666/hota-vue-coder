<template>
  <section class="gallery-box gallery-stack" data-component="dropdown">
    <section v-for="variant in variants" :key="variant.title" class="gallery-stack">
      <h3>{{ variant.title }}</h3>
      <div class="gallery-row">
        <el-dropdown placement="bottom-start" :popper-options="options" @command="variant.selected = $event">
          <el-button>下拉菜单</el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <HotaDropdownItem command="导出" :icon="variant.icons ? 'download' : undefined">导出</HotaDropdownItem>
              <HotaDropdownItem command="复制" :icon="variant.icons ? 'copy' : undefined">复制</HotaDropdownItem>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <span class="gallery-note" aria-live="polite">{{ variant.selected }}</span>
      </div>
    </section>
  </section>
</template>

<script lang="ts">
import HotaDropdownItem from "../../../components/dropdown/item.vue";
import { ref } from "vue";

export default {
  components: {HotaDropdownItem},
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
