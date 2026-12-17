<template>
  <section class="gallery-box gallery-stack" data-component="anchor">
    <div class="official-anchor-layout">
      <nav class="official-anchor-nav" aria-label="页面锚点">
        <HotaAnchor container="#official-anchor-scroll" select-scroll-top
          @click="event => event.preventDefault()">
          <el-anchor-link href="#official-anchor-start" title="设备概况" />
          <el-anchor-link href="#official-anchor-end" title="运行记录" />
        </HotaAnchor>
      </nav>
      <div id="official-anchor-scroll" class="official-scroll-window" role="region" aria-label="设备详情内容" tabindex="0">
        <section class="official-anchor-section" aria-labelledby="official-anchor-start">
          <h2 id="official-anchor-start">设备概况</h2>
          <div v-for="i in 10" :key="i" class="official-demo-line">记录 {{ i }}</div>
        </section>
        <section class="official-anchor-section" aria-labelledby="official-anchor-end">
          <h2 id="official-anchor-end">运行记录</h2>
          <div v-for="i in 8" :key="i" class="official-demo-line">历史 {{ i }}</div>
        </section>
      </div>
    </div>
  </section>
</template>

<script lang="ts">

import HotaAnchor from "../../../components/anchor/index.ts";
export default {
  components: { HotaAnchor },
  name: "GalleryAnchorSample",
  setup() {
    return {  };
  },
};
</script>

<style>
.official-anchor-layout { display:grid; grid-template-columns:clamp(7rem,24%,12rem) minmax(0,1fr); min-width:0; }
.official-anchor-nav { border-inline-end:var(--border-width-thin) solid var(--divider); min-width:0; }
.official-scroll-window { height:20rem; min-width:0; padding-inline:var(--spacing-4); }
.official-anchor-section { min-height:100%; }
.official-anchor-section > h2 { margin:0 0 var(--spacing-2); }
.official-demo-line { padding:var(--spacing-1); }
</style>
