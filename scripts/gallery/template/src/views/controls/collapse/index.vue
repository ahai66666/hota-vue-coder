<template>
  <section class="gallery-box gallery-stack" data-component="collapse">
    <HotaCollapse><el-collapse-item title="服务信息" name="service">当前为离线演示。</el-collapse-item><el-collapse-item title="配置记录" name="config">暂无配置变更。</el-collapse-item></HotaCollapse>
  </section>
</template>

<script lang="ts">

import HotaCollapse from "../../../components/collapse/index.ts";
export default {
  components: { HotaCollapse }, name: "GalleryCollapseSample" };
</script>
