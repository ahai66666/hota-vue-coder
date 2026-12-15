<template>
  <section class="gallery-box gallery-stack" data-component="statistic">
    <section class="gallery-stack" aria-labelledby="statistic-vertical">
      <h2 id="statistic-vertical">纵向统计（无图标）</h2>
      <el-statistic title="在线设备" :value="128" suffix="台" />
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-with-icon">
      <h2 id="statistic-with-icon">纵向统计（带图标）</h2>
      <DeviceStatistic />
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-horizontal">
      <h2 id="statistic-horizontal">横向统计</h2>
      <el-statistic class="hota-statistic-inline" title="在线设备" :value="128" />
    </section>
  </section>
</template>

<script lang="ts">
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryStatisticSample",
  components: { DeviceStatistic },
};
</script>
