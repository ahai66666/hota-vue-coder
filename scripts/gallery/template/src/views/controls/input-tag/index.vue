<template>
  <section class="gallery-box gallery-stack" data-component="input-tag">
    <el-input-tag v-model="inputTags" aria-label="标签输入" placeholder="输入标签后按 Enter">
      <template #tag="{ value, index }">
        <ClosableTag :label="value" @close="removeTag(index)" />
      </template>
    </el-input-tag>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import ClosableTag from "../../../components/tag/closable-tag.vue";

export default {
  name: "GalleryInputTagSample",
  components: { ClosableTag },
  setup() {
    const inputTags = ref(["运行中"]);
    function removeTag(index: number) {
      inputTags.value = inputTags.value.filter((_, itemIndex) => itemIndex !== index);
    }
    return { inputTags, removeTag };
  },
};
</script>
