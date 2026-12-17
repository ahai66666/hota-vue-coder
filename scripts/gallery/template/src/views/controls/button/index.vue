<template>
  <section class="gallery-box gallery-stack gallery-button-preview" data-component="button">
    <section aria-labelledby="button-size-xl">
      <h2 id="button-size-xl">超大尺寸 · 40px</h2>
      <div class="gallery-row">
        <span class="gallery-button-preview__state gallery-button-preview__state--empty" aria-hidden="true">禁用状态</span>
        <HotaButton text class="hota-icon-button hota-icon-button--xl" aria-label="搜索（超大尺寸无描边图标按钮）">
          <Icon name="search" size="var(--size_level10)" aria-hidden="true" />
        </HotaButton>
      </div>
    </section>
    <section v-for="example in buttonSizes" :key="example.size" :aria-labelledby="'button-size-' + example.size">
      <h2 :id="'button-size-' + example.size">{{ example.label }}</h2>
      <div v-for="disabled in [false, true]" :key="String(disabled)" class="gallery-row"
        role="group" :aria-label="disabled ? '禁用状态' : '按钮示例'">
        <span class="gallery-button-preview__state" :class="{ 'gallery-button-preview__state--empty': !disabled }"
          :aria-hidden="!disabled">禁用状态</span>
        <HotaButton :size="example.size" :disabled="disabled" type="primary">主要按钮</HotaButton>
        <HotaButton :size="example.size" :disabled="disabled">次要按钮</HotaButton>
        <HotaButton :size="example.size" :disabled="disabled" class="hota-icon-button" text aria-label="搜索（无底图标按钮）">
          <Icon name="search" size="1rem" />
        </HotaButton>
        <HotaButton :size="example.size" :disabled="disabled" class="hota-icon-button" aria-label="搜索（有边框图标按钮）">
          <Icon name="search" size="1rem" />
        </HotaButton>
        <HotaButton :size="example.size" :disabled="disabled" class="hota-icon-text-button" text>
          <Icon name="image" size="1rem" aria-hidden="true" />
          <span>查看图片</span>
        </HotaButton>
        <HotaButton :size="example.size" :disabled="disabled" type="danger" plain>删除</HotaButton>
        <HotaButton v-if="!disabled" :size="example.size" loading>加载中</HotaButton>
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryButtonSample",
  components: { HotaButton, Icon },
  setup() {
    const buttonSizes = [
      { size: "large", label: "大尺寸 · 32px" },
      { size: "default", label: "中尺寸 · 28px" },
      { size: "small", label: "小尺寸 · 24px" },
    ];
    return { buttonSizes };
  },
};
</script>

<style>
.gallery-button-preview__state {
  flex: none;
}

.gallery-button-preview__state--empty {
  visibility: hidden;
}

.gallery-button-preview .gallery-row + .gallery-row {
  margin-block-start: var(--spacing-2);
}
</style>
