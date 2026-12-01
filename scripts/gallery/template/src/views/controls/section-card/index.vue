<template>
  <section class="gallery-section-card-preview" aria-labelledby="section-card-preview-title">
    <h2 id="section-card-preview-title">组件预览</h2>
    <div class="gallery-section-card-stage">
      <div class="gallery-section-card-example">
        <p class="gallery-note">带标题</p>
        <SectionCard data-component="section-card" title="设备概览">
          <template #actions>
            <el-link class="hota-link-with-arrow" href="#controls/table">
              <span>查看详情</span>
              <Icon name="chevron-right" size="1rem" aria-hidden="true" />
            </el-link>
          </template>
          <p>当前有 128 台在线设备。</p>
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
import { Icon } from "../../../../assets/shared/icon.js";
import SectionCard from "../../../components/section-card/index.vue";

export default {
  name: "GallerySectionCardSample",
  components: { Icon, SectionCard },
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

.dark .gallery-section-card-stage {
  background: var(--gray-80);
}
</style>
