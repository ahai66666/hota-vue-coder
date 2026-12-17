<template>
  <section class="gallery-box gallery-stack" data-component="scrollbar">
    <HotaScrollbar height="140px"><p v-for="item in deviceOptions.slice(0,12)" :key="item.value">{{ item.label }}</p></HotaScrollbar>
  </section>
</template>

<script lang="ts">

import HotaScrollbar from "../../../components/scrollbar/index.ts";

export default {
  components: { HotaScrollbar },
  name: "GalleryScrollbarSample",
  setup() {
    const deviceOptions = Array.from({length:100},(_,index) => ({value:"device-"+(index+1),label:"设备 "+(index+1)}));
    return { deviceOptions };
  },
};
</script>
