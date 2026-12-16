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
    <section class="gallery-stack" aria-labelledby="statistic-filter">
      <h2 id="statistic-filter">纵向统计（带图标和筛选）</h2>
      <el-statistic :value="peaks[period]" suffix="台">
        <template #prefix>
          <DecorativeIcon class="hota-statistic-icon" size="large" tone="blue">
            <Icon name="server-filled" size="100%" />
          </DecorativeIcon>
        </template>
        <template #title>
          <span class="hota-statistic-filter">
            <span>在线设备（</span>
            <el-select v-model="period" class="hota-select--borderless" aria-label="在线设备统计周期">
              <el-option v-for="(_, label) in peaks" :key="label" :label="label" :value="label" />
            </el-select>
            <span>峰值）</span>
          </span>
        </template>
      </el-statistic>
    </section>
    <section class="gallery-stack" aria-labelledby="statistic-horizontal">
      <h2 id="statistic-horizontal">横向统计</h2>
      <el-statistic class="hota-statistic-inline" title="在线设备" :value="128" />
    </section>
  </section>
</template>

<script lang="ts">
import { DecorativeIcon, Icon } from "../../../../assets/shared/icon.js";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";

export default {
  name: "GalleryStatisticSample",
  components: { DeviceStatistic, DecorativeIcon, Icon },
  data: () => ({ period: "近7天", peaks: { "近24小时": 128, "近7天": 156, "近30天": 203 } }),
};
</script>
