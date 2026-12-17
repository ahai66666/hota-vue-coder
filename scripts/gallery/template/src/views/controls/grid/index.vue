<template>
  <section class="gallery-box gallery-stack hota-grid-content" data-component="grid">
    <HotaRow v-for="spans in gridExamples" :key="spans.join('-')" class="hota-grid-row">
      <el-col v-for="(span, index) in spans" :key="index" :span="span">
        <div class="official-cell">占 {{ span }} 份</div>
      </el-col>
    </HotaRow>
    <div class="gallery-stack">
      <h2>带左侧导航</h2>
      <p class="gallery-note">先留出固定导航宽度，右侧内容区再按 24 栅格分配。这里展示 12 + 12。</p>
      <div class="official-grid-shell">
        <HotaContainer class="official-layout">
          <el-aside>左侧导航</el-aside>
          <el-main class="hota-grid-content">
            <HotaRow class="hota-grid-row">
              <el-col :span="12"><div class="official-cell">占 12 份</div></el-col>
              <el-col :span="12"><div class="official-cell">占 12 份</div></el-col>
            </HotaRow>
          </el-main>
        </HotaContainer>
      </div>
    </div>
  </section>
</template>

<script lang="ts">

import HotaContainer from "../../../components/container/index.ts";
import HotaRow from "../../../components/grid/index.ts";

export default {
  components: { HotaContainer, HotaRow },
  name: "GalleryGridSample",
  setup() {
    const gridExamples = [
      [8, 16],
      [12, 12],
      [16, 8],
      [8, 8, 8],
      [6, 6, 6, 6],
    ];
    return { gridExamples };
  },
};
</script>
