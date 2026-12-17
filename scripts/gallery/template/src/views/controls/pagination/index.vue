<template>
  <section class="gallery-box gallery-stack" data-component="pagination">
    <HotaPagination v-model:current-page="page" v-model:page-size="pageSize" :total="total" />
  </section>
</template>

<script lang="ts">
import { ref } from "vue";

import HotaPagination from "../../../components/pagination/index.vue";

export default {
  components: { HotaPagination },
  name: "GalleryPaginationSample",
  setup() {
    const page = ref(1);
    const pageSize = ref(10);
    const total = 128;
    return { page, pageSize, total };
  },
};
</script>
