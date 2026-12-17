<template>
  <section class="gallery-box gallery-stack" data-component="index">
    <div class="gallery-row">
      <span class="gallery-note">Vue {{ officialCatalog.vue }} · Element Plus {{ officialCatalog.elementPlus }} · {{ officialCatalog.inventory.length }} 个可注册导出</span>
      <HotaInput v-model="libraryQuery" class="gallery-field-control" aria-label="搜索官方组件" placeholder="搜索组件名，如 ElUpload" clearable />
    </div><div class="gallery-scroll"><table class="gallery-table"><thead><tr><th>官方导出</th><th>展台</th></tr></thead><tbody><tr v-for="item in matchingOfficial" :key="item.name"><td><code>{{ item.name }}</code></td><td>{{ item.status }}</td></tr></tbody></table></div>
    <p v-if="matchingOfficial.length === 0" class="gallery-note">没有匹配的组件。</p>
  </section>
</template>

<script lang="ts">

import HotaInput from "../../../components/input/index.ts";
import { computed, ref } from "vue";
import { officialCatalog } from "../../foundations/data.ts";

export default {
  components: { HotaInput },
  name: "GalleryIndexSample",
  setup() {
    const libraryQuery = ref("");
    const matchingOfficial = computed(() => officialCatalog.inventory.filter(item => item.name.toLowerCase().includes(libraryQuery.value.trim().toLowerCase())));
    return { libraryQuery, matchingOfficial, officialCatalog };
  },
};
</script>
