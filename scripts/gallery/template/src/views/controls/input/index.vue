<template>
  <section class="gallery-box gallery-stack" data-component="input">
    <section aria-labelledby="input-single-line">
      <h2 id="input-single-line">单行文本输入框</h2>
      <div class="gallery-input-examples">
        <el-input v-model="keyword" class="gallery-field-control" aria-label="单行输入" placeholder="输入关键词" clearable />
        <el-input class="gallery-field-control" model-value="设备编号" aria-label="单行输入（禁用）" disabled />
      </div>
    </section>
    <section aria-labelledby="input-multi-line">
      <h2 id="input-multi-line">多行文本输入框</h2>
      <div class="gallery-input-examples">
        <el-input v-model="memo" aria-label="多行输入" type="textarea" :rows="3" placeholder="填写备注" />
        <el-input aria-label="多行输入（禁用）" type="textarea" :rows="3" model-value="这条备注暂不可编辑。" disabled />
      </div>
    </section>
    <section aria-labelledby="input-password">
      <h2 id="input-password">密码框</h2>
      <el-input v-model="password" class="gallery-field-control" type="password" show-password
        aria-label="密码" placeholder="请输入密码" autocomplete="new-password" />
    </section>
    <section aria-labelledby="input-search">
      <h2 id="input-search">搜索框</h2>
      <form class="gallery-stack gallery-search-form" role="search" aria-label="关键词搜索"
        @submit.prevent="searchResult = searchDevices(searchKeyword)">
        <el-input v-model="searchKeyword" class="gallery-field-control hota-search-input" aria-label="搜索设备"
          placeholder="搜索设备" clearable @clear="searchResult = ''">
          <template #suffix>
            <el-button size="small" text class="hota-icon-button" native-type="submit" aria-label="搜索">
              <Icon name="search" size="var(--size_level8)" :stroke-width="1.5" />
            </el-button>
          </template>
        </el-input>
        <p v-if="searchResult" class="gallery-note" role="status">{{ searchResult }}</p>
      </form>
    </section>
    <section aria-labelledby="input-composite-search">
      <h2 id="input-composite-search">复合搜索框</h2>
      <form class="gallery-stack gallery-search-form gallery-composite-search" role="search" aria-label="按范围搜索"
        @submit.prevent="compositeResult = searchDevices(compositeKeyword, searchScope)">
        <div class="hota-composite-search">
          <el-select v-model="searchScope" aria-label="搜索范围" class="hota-search-scope"
            popper-class="hota-search-scope-menu" @change="compositeResult = ''">
            <el-option v-for="(label, scope) in searchScopes" :key="scope" :label="label" :value="scope" />
          </el-select>
          <el-input v-model="compositeKeyword" class="hota-search-input" aria-label="输入搜索关键词" placeholder="输入搜索关键词"
            clearable @clear="compositeResult = ''">
            <template #suffix>
              <el-button size="small" text class="hota-icon-button" native-type="submit" aria-label="搜索">
                <Icon name="search" size="var(--size_level8)" :stroke-width="1.5" />
              </el-button>
            </template>
          </el-input>
        </div>
        <p v-if="compositeResult" class="gallery-note" role="status">{{ compositeResult }}</p>
      </form>
    </section>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import { sampleRecords } from "../../../api/preview.ts";

export default {
  name: "GalleryInputSample",
  components: { Icon },
  setup() {
    const keyword = ref("");
    const memo = ref("");
    const password = ref("");
    const searchKeyword = ref("");
    const compositeKeyword = ref("");
    const searchScopes = { all: "全部", name: "设备名称", location: "区域" };
    type SearchScope = keyof typeof searchScopes;
    const searchScope = ref<SearchScope>("all");
    const searchResult = ref("");
    const compositeResult = ref("");

    function searchDevices(input: string, scope: SearchScope = "all") {
      const query = input.trim().toLowerCase();
      if (!query) return "请输入搜索关键词";

      const matches = sampleRecords.filter(record => {
        const fields = scope === "all" ? [record.name, record.location] : [record[scope]];
        return fields.some(field => field.toLowerCase().includes(query));
      });
      return matches.length ? `找到 ${matches.length} 台设备` : "未找到匹配设备";
    }

    return { keyword, memo, password, searchKeyword, compositeKeyword, searchScope, searchScopes, searchResult, compositeResult, searchDevices };
  },
};
</script>

<style>
.gallery-composite-search {
  width: min(100%, 26rem);
}

.gallery-search-form > .gallery-note {
  font: var(--font-body-2);
}
</style>
