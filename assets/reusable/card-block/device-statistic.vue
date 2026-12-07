<template>
  <el-statistic :title="title" :value="value" suffix="台">
    <template #prefix>
      <DecorativeIcon class="hota-statistic-icon" size="large" :tone="iconTone">
        <Icon name="server-filled" size="100%" />
      </DecorativeIcon>
    </template>
  </el-statistic>
</template>

<script lang="ts">
import { DecorativeIcon, Icon } from "../../../assets/shared/icon.js";

export default {
  name: "DeviceStatistic",
  components: { DecorativeIcon, Icon },
  props: {
    title: { type: String, default: "在线设备" },
    value: { type: Number, default: 128 },
    iconTone: { type: String, default: "blue" },
  },
};
</script>
