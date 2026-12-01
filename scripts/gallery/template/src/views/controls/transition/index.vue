<template>
  <section class="gallery-box gallery-stack" data-component="transition">
    <el-button @click="expanded = !expanded">切换过渡</el-button><el-collapse-transition><div v-show="expanded" class="official-cell">折叠过渡内容</div></el-collapse-transition>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryTransitionSample",
  setup() {
    const expanded = ref(true);
    return { expanded };
  },
};
</script>
