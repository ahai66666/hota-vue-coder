<template>
  <section class="gallery-box gallery-stack" data-component="select-v2">
    <HotaSelectV2 v-model="virtual" class="gallery-field-control" :options="deviceOptions" placeholder="虚拟列表选择" filterable />
  </section>
</template>

<script lang="ts">

import HotaSelectV2 from "../../../components/select-v2/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSelectV2 },
  name: "GallerySelectV2Sample",
  setup() {
    const virtual = ref("");
    const deviceOptions = Array.from({length:100},(_,index) => ({value:"device-"+(index+1),label:"设备 "+(index+1)}));
    return { virtual, deviceOptions };
  },
};
</script>
