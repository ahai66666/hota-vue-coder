<template>
  <div class="gallery-stack" data-pattern="query-table">
    <section class="gallery-stack"><QueryTable v-model:keyword="query" title="设备列表" search-label="搜索设备、区域或状态" :rows="results" :columns="columns" :total="total" :page="page" :page-size="pageSize" @search="search" @reset="reset" @page-change="changePage" @open="openRecord" /></section>
    <el-drawer v-model="recordOpen" title="设备详情" size="min(360px, 90vw)"><div v-if="selected" class="gallery-stack"><p>{{ selected.name }}</p><p>{{ selected.location }}</p><p>{{ selected.status }}</p></div></el-drawer>
  </div>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import QueryTable from "../../query-table/index.vue";
import { filterRecords } from "../../../api/preview.ts";

export default {
  name: "GalleryQueryTableSample",
  components: { QueryTable },
  setup() {
    const query = ref("");
    const applied = ref("");
    const page = ref(1);
    const pageSize = ref(10);
    const selected = ref(null);
    const recordOpen = ref(false);
    const columns = [{prop:"name",label:"设备名称"},{prop:"location",label:"区域"},{prop:"status",label:"状态"}];
    const matched = computed(() => filterRecords(applied.value));
    const total = computed(() => matched.value.length);
    const results = computed(() => matched.value.slice((page.value-1)*pageSize.value,page.value*pageSize.value));
    function search(value: string) { applied.value = value; page.value = 1; }
    function reset() { query.value = ""; search(""); }
    function changePage(value: {page:number,pageSize:number}) { page.value = value.page; pageSize.value = value.pageSize; }
    function openRecord(record: object) { selected.value = record; recordOpen.value = true; }
    return { query, page, pageSize, selected, recordOpen, columns, total, results, search, reset, changePage, openRecord };
  },
};
</script>
