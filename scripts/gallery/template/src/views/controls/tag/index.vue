<template>
  <section class="gallery-box gallery-stack" data-component="tag">
    <section v-for="size in ['small', 'mini']" :key="size" class="gallery-stack">
      <h2>{{ size === 'small' ? 'Small · 24px' : 'Mini · 20px' }}</h2>
      <div class="gallery-row">
        <HotaTag v-for="tag in tags" :key="tag.color" class="hota-tag"
          :data-hota-tag-size="size" :data-hota-tag-color="tag.color">{{ tag.label }}</HotaTag>
      </div>
    </section>
    <section class="gallery-stack">
      <h2>可关闭标签</h2>
      <div class="gallery-row">
        <ClosableTag v-for="label in removableLabels" :key="label" :label="label"
          @close="removableLabels = removableLabels.filter(item => item !== label)" />
        <HotaButton size="default" @click="removableLabels = [...initialLabels]">恢复示例</HotaButton>
      </div>
    </section>
    <section class="gallery-stack">
      <h2>可选标签</h2>
      <div v-for="example in checkTagExamples" :key="example.size" class="gallery-row">
        <span>{{ example.label }}</span>
        <HotaCheckTag v-for="option in example.options" :key="option.label" class="hota-tag"
          :data-hota-tag-size="example.size" v-model:checked="option.checked"
          >
          {{ option.label }}
        </HotaCheckTag>
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaCheckTag from "../../../components/tag/check.vue";
import HotaTag from "../../../components/tag/index.vue";
import { reactive, ref } from "vue";
import ClosableTag from "../../../components/tag/closable-tag.vue";

export default {
  name: "GalleryTagSample",
  components: { HotaButton, HotaCheckTag, HotaTag, ClosableTag },
  setup() {
    const initialLabels = ["网关", "交换机"];
    const removableLabels = ref([...initialLabels]);
    const tags = [
      { color: "gray", label: "灰色" },
      { color: "red", label: "红色" },
      { color: "rose", label: "玫红" },
      { color: "orange", label: "橙色" },
      { color: "yellow", label: "黄色" },
      { color: "green", label: "绿色" },
      { color: "mint", label: "薄荷绿" },
      { color: "cyan", label: "青色" },
      { color: "blue", label: "蓝色" },
      { color: "indigo", label: "靛蓝" },
      { color: "purple", label: "紫色" },
      { color: "pink", label: "粉色" },
    ];
    const checkTagExamples = reactive([
      { size: "medium", label: "Medium · 32px" },
      { size: "small", label: "Small · 24px" },
      { size: "mini", label: "Mini · 20px" },
    ].map(example => ({
      ...example,
      options: [{ label: "仅在线设备", checked: false }, { label: "仅网关", checked: true }],
    })));
    return { tags, checkTagExamples, initialLabels, removableLabels };
  },
};
</script>
