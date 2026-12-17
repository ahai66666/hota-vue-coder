<template>
  <section class="gallery-box gallery-stack" data-component="link">
    <div class="gallery-row" role="group" aria-label="纯文字链接">
      <HotaLink href="#controls/link" @click.prevent="status = '已触发链接'">文字链接</HotaLink>
      <HotaLink disabled>文字链接（禁用）</HotaLink>
    </div>
    <div class="gallery-row" role="group" aria-label="带右箭头的链接">
      <HotaLink class="hota-link-with-arrow" href="#controls/link" @click.prevent="status = '已触发带图标的链接'">
        <span>带右箭头的链接</span>
        <Icon name="chevron-right" size="1rem" aria-hidden="true" />
      </HotaLink>
      <HotaLink class="hota-link-with-arrow" disabled>
        <span>带右箭头的链接（禁用）</span>
        <Icon name="chevron-right" size="1rem" aria-hidden="true" />
      </HotaLink>
    </div>
    <div class="gallery-row" role="group" aria-label="标题链接">
      <HotaLink class="hota-link-title" href="#controls/link" @click.prevent="status = '已触发标题链接'">标题链接</HotaLink>
      <HotaLink class="hota-link-title" disabled>标题链接（禁用）</HotaLink>
    </div>
    <p v-if="status" class="gallery-note" aria-live="polite">{{ status }}</p>
  </section>
</template>

<script lang="ts">

import HotaLink from "../../../components/link/index.ts";
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryLinkSample",
  components: { HotaLink, Icon },
  setup() {
    const status = ref("");
    return { status };
  },
};
</script>
