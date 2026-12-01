<template>
  <section class="gallery-box gallery-stack" data-component="icon">
    <section aria-labelledby="gallery-action-icons">
      <h2 id="gallery-action-icons">操作图标</h2>
      <div class="gallery-row">
        <div v-for="example in actionIconSizes" :key="example.label" class="gallery-stack">
          <Icon name="search" :size="example.size" :stroke-width="1.5" />
          <span class="gallery-note">{{ example.label }}</span>
        </div>
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="gallery-decorative-icons">
      <h2 id="gallery-decorative-icons">装饰图标</h2>
      <section v-for="example in decorativeIconSizes" :key="example.size">
        <h3>{{ example.label }}</h3>
        <div class="gallery-row">
          <div v-for="tone in decorativeIconTones" :key="tone" class="gallery-stack">
            <DecorativeIcon :size="example.size" :tone="tone" />
            <span class="gallery-note">{{ tone }}</span>
          </div>
        </div>
      </section>
    </section>
  </section>
  <section class="gallery-box"><h2>HOTA 图标示例</h2><div class="gallery-row"><Icon name="search" /><Icon name="settings" /><Icon name="bell" /><Icon name="circle-check" /><Icon name="chevron-right" /><Icon name="plus" /></div></section>
</template>

<script lang="ts">
import { DecorativeIcon, Icon, decorativeIconTones } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryIconSample",
  components: { DecorativeIcon, Icon },
  setup() {
    const actionIconSizes = [
      { label: "12px", size: "var(--size_level6)" },
      { label: "16px", size: "var(--size_level8)" },
      { label: "20px", size: "var(--size_level10)" },
      { label: "24px", size: "var(--size_level12)" },
    ];
    const decorativeIconSizes = [
      { size: "small", label: "小尺寸 · 20 × 20px" },
      { size: "large", label: "大尺寸 · 48 × 48px 底框 / 24 × 24px 图形" },
    ] as const;
    return { actionIconSizes, decorativeIconSizes, decorativeIconTones };
  },
};
</script>
