<template>
  <section class="gallery-box gallery-stack" data-component="breadcrumb">
    <HotaBreadcrumb separator="/"><el-breadcrumb-item>设备管理</el-breadcrumb-item><el-breadcrumb-item>设备列表</el-breadcrumb-item></HotaBreadcrumb>
  </section>
</template>

<script lang="ts">

import HotaBreadcrumb from "../../../components/breadcrumb/index.ts";
export default {
  components: { HotaBreadcrumb }, name: "GalleryBreadcrumbSample" };
</script>
