<template>
  <form class="hota-search-form" role="search" :aria-label="resolvedLabel" @submit.prevent="$emit('search', modelValue, scope)">
    <div :class="{ 'hota-composite-search': scopes.length }">
      <HotaSelect v-if="scopes.length" :model-value="scope" class="hota-search-scope" :aria-label="hotaLabels.searchScope ?? '搜索范围'"
        popper-class="hota-search-scope-menu" @update:model-value="$emit('update:scope', $event)">
        <el-option v-for="option in scopes" :key="option.value" :label="option.label" :value="option.value" />
      </HotaSelect>
      <el-input :model-value="modelValue" class="hota-search-input" :aria-label="resolvedLabel"
        :placeholder="resolvedPlaceholder" clearable
        @update:model-value="$emit('update:modelValue', $event)" @clear="$emit('clear')">
        <template #suffix>
          <el-button size="small" text class="hota-icon-button" native-type="submit" :aria-label="hotaLabels.search ?? '搜索'">
            <Icon name="search" size="var(--size_level8)" :stroke-width="1.5" aria-hidden="true" />
          </el-button>
        </template>
      </el-input>
    </div>
  </form>
</template>

<script lang="ts">

import HotaSelect from "../select/index.vue";
import type { PropType } from "vue";
import { Icon } from "../../../assets/shared/icon.js";

type SearchScope = { label: string; value: string };

export default {
  name: "SearchInput",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { HotaSelect, Icon },
  props: {
    modelValue: { type: String, default: "" },
    label: { type: String, default: undefined },
    placeholder: { type: String, default: undefined },
    scope: { type: String, default: "" },
    scopes: { type: Array as PropType<readonly SearchScope[]>, default: () => [] },
  },
  emits: ["update:modelValue", "update:scope", "search", "clear"],
  computed: {
    resolvedLabel() {
      return this.label ?? this.hotaLabels.keywordSearch ?? "关键词搜索";
    },
    resolvedPlaceholder() {
      return this.placeholder ?? this.hotaLabels.searchPlaceholder ?? "请输入搜索关键词";
    },
  },
};
</script>

<style>
.hota-search-form {
  min-inline-size: 0;
}

.hota-search-form .hota-search-input {
  inline-size: 100%;
  min-inline-size: 0;
}
</style>
