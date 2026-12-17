<template>
  <section class="gallery-box gallery-stack" data-component="popover">
    <section v-for="effect in popperEffects" :key="effect.value">
      <h2>{{ effect.label }}</h2>
      <div class="gallery-row">
        <HotaPopover
          v-for="placement in popperPlacements" :key="placement.value"
          trigger="click" :effect="effect.value" :placement="placement.value"
          width="max-content" content="已完成同步"
        >
          <template #reference><HotaButton>{{ placement.label }}</HotaButton></template>
        </HotaPopover>
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaPopover from "../../../components/popover/index.ts";

export default {
  components: { HotaButton, HotaPopover },
  name: "GalleryPopoverSample",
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
