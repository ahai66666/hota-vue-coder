<template>
  <section class="gallery-box gallery-stack" data-component="segmented">
    <section class="gallery-stack" aria-labelledby="segmented-basic">
      <h2 id="segmented-basic">常规</h2>
      <div class="gallery-row">
        <HotaSegmented v-model="segment" :options="['列表', '卡片', '详情']" aria-label="常规分段控件" />
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="segmented-disabled">
      <h2 id="segmented-disabled">整组禁用</h2>
      <div class="gallery-row">
        <HotaSegmented model-value="卡片" :options="['列表', '卡片', '详情']" disabled aria-label="整组禁用的分段控件" />
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="segmented-partial">
      <h2 id="segmented-partial">单项禁用</h2>
      <div class="gallery-row">
        <HotaSegmented
          v-model="partialSegment"
          :options="['列表', '卡片', { label: '详情', value: '详情', disabled: true }]"
          aria-label="部分选项禁用的分段控件"
        />
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaSegmented from "../../../components/segmented/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSegmented },
  name: "GallerySegmentedSample",
  setup() {
    const segment = ref("列表");
    const partialSegment = ref("列表");
    return { segment, partialSegment };
  },
};
</script>
