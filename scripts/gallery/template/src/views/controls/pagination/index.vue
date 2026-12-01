<template>
  <section class="gallery-box gallery-stack" data-component="pagination">
    <el-pagination v-model:current-page="page" :page-size="3" :total="rows.length" layout="prev, pager, next" /><p class="gallery-note" aria-live="polite">当前第 {{ page }} 页</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { sampleRecords } from "../../../api/preview.ts";

export default {
  name: "GalleryPaginationSample",
  setup() {
    const page = ref(1);
    const rows = sampleRecords.slice(0,9);
    return { page, rows };
  },
};
</script>
