<template>
  <section class="gallery-box gallery-stack" data-component="scrollbar">
    <el-scrollbar height="140px"><p v-for="item in deviceOptions.slice(0,12)" :key="item.value">{{ item.label }}</p></el-scrollbar>
  </section>
</template>

<script lang="ts">


export default {
  name: "GalleryScrollbarSample",
  setup() {
    const deviceOptions = Array.from({length:100},(_,index) => ({value:"device-"+(index+1),label:"设备 "+(index+1)}));
    return { deviceOptions };
  },
};
</script>
