<template>
  <section class="gallery-box gallery-stack" data-block="button-actions">
    <div class="gallery-row">
      <HotaSegmented v-model="buttonActionSize" :options="buttonActionSizes" aria-label="按钮组尺寸" />
      <HotaSegmented v-model="buttonActionMode" :options="buttonActionModes" aria-label="按钮组样式" />
    </div>
    <section v-for="example in buttonActionExamples" :key="example.count">
      <h3>{{ example.count }} 个按钮</h3>
      <ButtonActions
        :size="buttonActionSize"
        :primary-action="buttonActionMode === 'primary' ? confirmAction : undefined"
        :secondary-actions="buttonActionMode === 'primary' ? example.actions : example.secondaryOnly"
        @action="buttonActionResult = $event"
      />
    </section>
    <p v-if="buttonActionResult" class="gallery-note" role="status">已点击「{{ buttonActionLabels[buttonActionResult] }}」</p>
  </section>
</template>

<script lang="ts">

import HotaSegmented from "../../../components/segmented/index.ts";
import { ref } from "vue";
import ButtonActions from "../../../components/button-actions/index.vue";

export default {
  name: "GalleryButtonActionsSample",
  components: { HotaSegmented, ButtonActions },
  setup() {
    const confirmAction = { id: "confirm", label: "确定" };
    const cancelAction = { id: "cancel", label: "取消" };
    const previewAction = { id: "preview", label: "预览" };
    const draftAction = { id: "draft", label: "存为草稿" };
    const exportAction = { id: "export", label: "导出" };
    const buttonActionExamples = [
      { actions: [] },
      { actions: [cancelAction] },
      { actions: [cancelAction, previewAction] },
      { actions: [cancelAction, draftAction, previewAction] },
    ].map(({ actions }) => ({
      count: actions.length + 1,
      actions,
      secondaryOnly: [...actions, exportAction],
    }));
    const buttonActionModes = [
      { label: "有主要按钮", value: "primary" },
      { label: "全为次要按钮", value: "secondary" },
    ];
    const buttonActionMode = ref<"primary" | "secondary">("primary");
    const buttonActionSizes = [
      { label: "大 · 32px", value: "large" },
      { label: "中 · 28px", value: "default" },
      { label: "小 · 24px", value: "small" },
    ];
    const buttonActionSize = ref<"large" | "default" | "small">("default");
    const buttonActionResult = ref("");
    const buttonActionLabels = Object.fromEntries(
      [confirmAction, cancelAction, previewAction, draftAction, exportAction].map(action => [action.id, action.label]),
    );
    return { confirmAction, buttonActionExamples, buttonActionModes, buttonActionMode, buttonActionSizes, buttonActionSize, buttonActionResult, buttonActionLabels };
  },
};
</script>
