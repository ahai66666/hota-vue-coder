<template>
  <section class="gallery-box gallery-stack" data-component="statistic">
    <el-statistic title="在线设备" :value="128" suffix="台" />
    <el-statistic title="在线设备" :value="128" suffix="台">
      <template #prefix>
        <span class="hota-statistic-icon" aria-hidden="true">
          <Icon name="server" size="var(--size_level12)" />
        </span>
      </template>
    </el-statistic>
    <el-statistic class="hota-statistic-inline" title="在线设备" :value="128" />
    <el-countdown title="下一次刷新" :value="countdown" />
  </section>
</template>

<script lang="ts">
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryStatisticSample",
  components: { Icon },
  setup() {
    const countdown = Date.now() + 5 * 60 * 1000;
    return { countdown };
  },
};
</script>
