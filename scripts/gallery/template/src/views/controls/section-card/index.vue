<template>
  <section class="gallery-section-card-preview" aria-labelledby="section-card-preview-title">
    <h2 id="section-card-preview-title">组件预览</h2>
    <div class="gallery-section-card-stage">
      <div class="gallery-section-card-example">
        <p class="gallery-note">右上角使用链接</p>
        <SectionCard data-component="section-card" title="设备概览">
          <template #actions>
            <HotaLink class="hota-link-with-arrow" href="#controls/table">
              <span>查看详情</span>
              <Icon name="chevron-right" size="1rem" aria-hidden="true" />
            </HotaLink>
          </template>
          <p>当前有 128 台在线设备。</p>
        </SectionCard>
      </div>
      <div class="gallery-section-card-example">
        <p class="gallery-note">右上角使用文本</p>
        <SectionCard title="同步状态">
          <template #actions>
            <HotaText type="info" class="hota-text-description">每小时同步</HotaText>
          </template>
          <p>最近一次同步已完成。</p>
        </SectionCard>
      </div>
      <div class="gallery-section-card-example">
        <p class="gallery-note">右上角使用选择器</p>
        <SectionCard title="在线设备">
          <template #actions>
            <HotaSelect v-model="region" class="hota-select--borderless" aria-label="部署区域">
              <el-option v-for="(option, key) in regions" :key="key" :label="option.label" :value="key" />
            </HotaSelect>
          </template>
          <p>当前有 {{ regions[region].online }} 台在线设备。</p>
        </SectionCard>
      </div>
      <div class="gallery-section-card-example">
        <p class="gallery-note">不带标题</p>
        <SectionCard>
          <p>设备每小时自动同步一次运行状态。</p>
        </SectionCard>
      </div>
    </div>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import HotaLink from "../../../components/link/index.ts";
import HotaText from "../../../components/text/index.ts";
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import SectionCard from "../../../components/section-card/index.vue";

export default {
  name: "GallerySectionCardSample",
  components: { HotaSelect, HotaLink, HotaText, Icon, SectionCard },
  setup() {
    const regions = {
      all: { label: "全部区域", online: 128 },
      taipei: { label: "台北机房", online: 76 },
      hsinchu: { label: "新竹机房", online: 52 },
    };
    const region = ref<keyof typeof regions>("all");
    return { regions, region };
  },
};
</script>

<style>
.gallery-section-card-preview > h2 {
  margin-bottom: var(--spacing-2);
  font: var(--font-headline-3);
}

.gallery-section-card-stage {
  display: grid;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  background: var(--gray-10);
  border-radius: var(--radius-container);
}

.gallery-section-card-example > p {
  margin-bottom: var(--spacing-2);
}
</style>
