<template>
  <el-statistic :title="title" :value="value" suffix="台">
    <template #prefix>
      <DecorativeIcon class="hota-statistic-icon" size="large" :tone="iconTone">
        <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
          <path fill-rule="evenodd" d="M5 3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm1 3h2v2H6V6Zm-1 7a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5Zm1 3h2v2H6v-2Z" />
        </svg>
      </DecorativeIcon>
    </template>
  </el-statistic>
</template>

<script lang="ts">
import { DecorativeIcon } from "../../../assets/shared/icon.js";

export default {
  name: "DeviceStatistic",
  components: { DecorativeIcon },
  props: {
    title: { type: String, default: "在线设备" },
    value: { type: Number, default: 128 },
    iconTone: { type: String, default: "blue" },
  },
};
</script>
