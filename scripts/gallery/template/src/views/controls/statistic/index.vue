<template>
  <section class="gallery-box gallery-stack" data-component="statistic">
    <section class="gallery-stack" aria-labelledby="statistic-vertical">
      <h2 id="statistic-vertical">纵向统计（无图标）</h2>
      <HotaStatistic title="在线设备" :value="128" unit="台" />
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-with-icon">
      <h2 id="statistic-with-icon">纵向统计（带图标）</h2>
      <DeviceStatistic />
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-filter">
      <h2 id="statistic-filter">纵向统计（带图标和筛选）</h2>
      <HotaStatistic variant="vertical-filter" title="在线设备" :value="peaks[period]" unit="台"
        v-model:period="period" :period-options="Object.keys(peaks)" />
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-horizontal">
      <h2 id="statistic-horizontal">横向统计</h2>
      <HotaStatistic variant="inline" title="在线设备" :value="128" />
    </section>
  </section>
</template>

<script lang="ts">
import HotaStatistic from "../../../components/statistic/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryStatisticSample",
  components: { DeviceStatistic, HotaStatistic },
  data: () => ({ period: "近7天", peaks: { "近24小时": 128, "近7天": 156, "近30天": 203 } }),
};
</script>
