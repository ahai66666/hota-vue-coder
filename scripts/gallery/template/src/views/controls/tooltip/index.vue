<template>
  <section class="gallery-box gallery-stack" data-component="tooltip">
    <section v-for="effect in popperEffects" :key="effect.value">
      <h2>{{ effect.label }}</h2>
      <div class="gallery-row">
        <HotaTooltip
          v-for="placement in popperPlacements" :key="placement.value"
          :trigger="['hover', 'focus']" :effect="effect.value" :placement="placement.value"
          :offset="4" popper-class="hota-tooltip" content="复制设备名称"
        >
          <HotaButton>{{ placement.label }}</HotaButton>
        </HotaTooltip>
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaTooltip from "../../../components/tooltip/index.ts";

export default {
  components: { HotaButton, HotaTooltip },
  name: "GalleryTooltipSample",
  setup() {
    const popperEffects = [
      { value: "light", label: "白底黑字" },
      { value: "dark", label: "黑底白字" },
    ] as const;
    const popperPlacements = [
      { value: "top", label: "上" },
      { value: "bottom", label: "下" },
      { value: "left", label: "左" },
      { value: "right", label: "右" },
    ] as const;
    return { popperEffects, popperPlacements };
  },
};
</script>
