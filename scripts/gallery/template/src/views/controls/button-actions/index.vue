<template>
  <section class="gallery-box gallery-stack" data-block="button-actions">
    <div class="gallery-row">
      <el-segmented v-model="buttonActionSize" :options="buttonActionSizes" aria-label="按钮组尺寸" />
    </div>
    <section v-for="example in buttonActionExamples" :key="example.actions.length">
      <h3>{{ example.actions.length + 1 }} 个按钮</h3>
      <ButtonActions
        :size="buttonActionSize"
        :primary-action="confirmAction"
        :secondary-actions="example.actions"
        @action="buttonActionResult = $event"
      />
    </section>
    <p v-if="buttonActionResult" class="gallery-note" role="status">已点击「{{ buttonActionLabels[buttonActionResult] }}」</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import ButtonActions from "../../../components/button-actions/index.vue";

export default {
  name: "GalleryButtonActionsSample",
  components: { ButtonActions },
  setup() {
    const confirmAction = { id: "confirm", label: "确定" };
    const cancelAction = { id: "cancel", label: "取消" };
    const previewAction = { id: "preview", label: "预览" };
    const draftAction = { id: "draft", label: "存为草稿" };
    const buttonActionExamples = [
      { actions: [cancelAction] },
      { actions: [cancelAction, previewAction] },
      { actions: [cancelAction, draftAction, previewAction] },
    ];
    const buttonActionSizes = [
      { label: "大 · 32px", value: "large" },
      { label: "中 · 28px", value: "default" },
      { label: "小 · 24px", value: "small" },
    ];
    const buttonActionSize = ref<"large" | "default" | "small">("default");
    const buttonActionResult = ref("");
    const buttonActionLabels = Object.fromEntries(
      [confirmAction, cancelAction, previewAction, draftAction].map(action => [action.id, action.label]),
    );
    return { confirmAction, buttonActionExamples, buttonActionSizes, buttonActionSize, buttonActionResult, buttonActionLabels };
  },
};
</script>
