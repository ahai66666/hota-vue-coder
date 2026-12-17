<template>
  <section class="gallery-box gallery-stack" data-component="splitter">
    <HotaSplitter style="height:144px"><el-splitter-panel size="40%"><div class="official-cell">左侧</div></el-splitter-panel><el-splitter-panel><div class="official-cell">右侧</div></el-splitter-panel></HotaSplitter>
  </section>
</template>

<script lang="ts">

import HotaSplitter from "../../../components/splitter/index.ts";
export default {
  components: { HotaSplitter }, name: "GallerySplitterSample" };
</script>
