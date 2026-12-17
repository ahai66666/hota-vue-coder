<template>
  <section class="gallery-box gallery-stack" data-component="container">
    <div v-for="layout in layoutExamples" :key="layout.label" class="gallery-stack">
      <h2>{{ layout.label }}</h2>
      <HotaContainer class="official-layout">
        <el-header>页头 · Header</el-header>
        <HotaContainer class="official-layout__body">
          <el-aside v-if="layout.hasSidebar">侧栏 · Aside</el-aside>
          <HotaContainer direction="vertical">
            <el-main>内容区 · Main</el-main>
            <el-footer>页脚 · Footer</el-footer>
          </HotaContainer>
        </HotaContainer>
      </HotaContainer>
    </div>
  </section>
</template>

<script lang="ts">

import HotaContainer from "../../../components/container/index.ts";

export default {
  components: { HotaContainer },
  name: "GalleryContainerSample",
  setup() {
    const layoutExamples = [
      { label: "带侧栏（默认）", hasSidebar: true },
      { label: "无侧栏", hasSidebar: false },
    ];
    return { layoutExamples };
  },
};
</script>
