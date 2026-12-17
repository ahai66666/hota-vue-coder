<template>
  <section class="gallery-box gallery-stack" data-component="input-tag">
    <HotaInputTag v-model="inputTags" aria-label="标签输入" placeholder="输入标签后按 Enter">
      <template #tag="{ value, index }">
        <ClosableTag :label="value" @close="removeTag(index)" />
      </template>
    </HotaInputTag>
  </section>
</template>

<script lang="ts">

import HotaInputTag from "../../../components/input-tag/index.ts";
import { ref } from "vue";
import ClosableTag from "../../../components/tag/closable-tag.vue";

export default {
  name: "GalleryInputTagSample",
  components: { HotaInputTag, ClosableTag },
  setup() {
    const inputTags = ref(["运行中"]);
    function removeTag(index: number) {
      inputTags.value = inputTags.value.filter((_, itemIndex) => itemIndex !== index);
    }
    return { inputTags, removeTag };
  },
};
</script>
