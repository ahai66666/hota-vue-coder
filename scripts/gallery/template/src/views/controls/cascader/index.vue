<template>
  <section class="gallery-box gallery-stack" data-component="cascader">
    <HotaCascader v-model="region" :options="regions" placeholder="选择区域和机房" clearable /><code>{{ (region || []).join(' / ') }}</code>
  </section>
</template>

<script lang="ts">

import HotaCascader from "../../../components/cascader/index.ts";
import { ref } from "vue";

export default {
  components: { HotaCascader },
  name: "GalleryCascaderSample",
  setup() {
    const region = ref([]);
    const regions = [{value:"north",label:"北区",children:[{value:"taipei",label:"台北机房"},{value:"hsinchu",label:"新竹机房"}]},{value:"south",label:"南区",children:[{value:"kaohsiung",label:"高雄机房"}]}];
    return { region, regions };
  },
};
</script>
