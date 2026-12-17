<template>
  <section class="gallery-box gallery-stack" data-component="cascader-panel">
    <section class="gallery-stack" aria-labelledby="cascader-panel-single">
      <h2 id="cascader-panel-single">单选</h2>
      <div class="official-scroll">
        <HotaCascaderPanel v-model="region" :options="regions" />
      </div>
      <code v-if="region.length">{{ region.join(' / ') }}</code>
    </section>
    <section class="gallery-stack" aria-labelledby="cascader-panel-multiple">
      <h2 id="cascader-panel-multiple">多选</h2>
      <div class="official-scroll">
        <HotaCascaderPanel v-model="multipleRegions" :options="regions" :props="multipleCascaderProps" />
      </div>
      <code v-if="multipleRegions.length">{{ multipleRegions.map(path => path.join(' / ')).join('，') }}</code>
    </section>
  </section>
</template>

<script lang="ts">

import HotaCascaderPanel from "../../../components/cascader-panel/index.ts";
import { ref } from "vue";

export default {
  components: { HotaCascaderPanel },
  name: "GalleryCascaderPanelSample",
  setup() {
    const region = ref([]);
    const multipleRegions = ref([]);
    const multipleCascaderProps = { multiple: true };
    const regions = [{label:"北区",value:"north",children:[{label:"台北机房",value:"taipei"},{label:"新竹机房",value:"hsinchu"}]},{label:"南区",value:"south",children:[{label:"高雄机房",value:"kaohsiung"}]}];
    return { region, multipleRegions, multipleCascaderProps, regions };
  },
};
</script>
