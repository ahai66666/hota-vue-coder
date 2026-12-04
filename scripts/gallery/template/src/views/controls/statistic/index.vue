<template>
  <section class="gallery-box gallery-stack" data-component="statistic">
    <el-statistic title="在线设备" :value="128" suffix="台" />
    <DeviceStatistic />
    <el-statistic class="hota-statistic-inline" title="在线设备" :value="128" />
  </section>
</template>

<script lang="ts">
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryStatisticSample",
  components: { DeviceStatistic },
};
</script>
