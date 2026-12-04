<template>
  <section class="gallery-box gallery-stack" data-component="search-input">
    <section aria-labelledby="search-input-simple">
      <h2 id="search-input-simple">搜索框</h2>
      <SearchInput v-model="keyword" class="gallery-field-control" label="搜索设备" placeholder="搜索设备"
        @search="result = searchDevices($event)" @clear="result = ''" />
      <p v-if="result" class="gallery-note" role="status">{{ result }}</p>
    </section>
    <section aria-labelledby="search-input-composite">
      <h2 id="search-input-composite">复合搜索框</h2>
      <SearchInput v-model="compositeKeyword" v-model:scope="scope" :scopes="scopes"
        class="gallery-search-input-composite" label="按范围搜索设备"
        @update:scope="compositeResult = ''" @search="submitComposite" @clear="compositeResult = ''" />
      <p v-if="compositeResult" class="gallery-note" role="status">{{ compositeResult }}</p>
    </section>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { sampleRecords } from "../../../api/preview.ts";
import SearchInput from "../../../components/search-input/index.vue";

export default {
  name: "GallerySearchInputSample",
  components: { SearchInput },
  setup() {
    const keyword = ref("");
    const compositeKeyword = ref("");
    const scopes = [
      { value: "all", label: "全部" },
      { value: "name", label: "设备名称" },
      { value: "location", label: "区域" },
    ];
    const scope = ref("all");
    const result = ref("");
    const compositeResult = ref("");
    function searchDevices(input: string, selectedScope = "all") {
      const query = input.trim().toLowerCase();
      if (!query) return "请输入搜索关键词";
      const matches = sampleRecords.filter(row => {
        const fields = selectedScope === "name" ? [row.name]
          : selectedScope === "location" ? [row.location] : [row.name, row.location];
        return fields.some(value => value.toLowerCase().includes(query));
      });
      return matches.length ? "找到 " + matches.length + " 台设备" : "未找到匹配设备";
    }
    function submitComposite(input: string, selectedScope: string) {
      compositeResult.value = searchDevices(input, selectedScope);
    }
    return { keyword, compositeKeyword, scopes, scope, result, compositeResult, searchDevices, submitComposite };
  },
};
</script>

<style>
.gallery-search-input-composite {
  inline-size: min(100%, 26rem);
}
</style>
