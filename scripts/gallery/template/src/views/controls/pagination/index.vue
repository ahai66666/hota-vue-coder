<template>
  <section class="gallery-box gallery-stack" data-component="pagination">
    <el-pagination v-model:current-page="page" v-model:page-size="pageSize" class="hota-pagination"
      :total="total" :page-sizes="[10, 20, 30]" layout="total, ->, prev, pager, next, jumper, sizes" />
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

export default {
  name: "GalleryPaginationSample",
  setup() {
    const page = ref(1);
    const pageSize = ref(10);
    const total = 128;
    return { page, pageSize, total };
  },
};
</script>
