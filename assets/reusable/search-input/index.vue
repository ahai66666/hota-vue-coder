<template>
  <form class="hota-search-form" role="search" :aria-label="label" @submit.prevent="$emit('search', modelValue, scope)">
    <div :class="{ 'hota-composite-search': scopes.length }">
      <HotaSelect v-if="scopes.length" :model-value="scope" class="hota-search-scope" aria-label="搜索范围"
        popper-class="hota-search-scope-menu" @update:model-value="$emit('update:scope', $event)">
        <el-option v-for="option in scopes" :key="option.value" :label="option.label" :value="option.value" />
      </HotaSelect>
      <HotaInput :model-value="modelValue" class="hota-search-input" :aria-label="label"
        :placeholder="placeholder" clearable
        @update:model-value="$emit('update:modelValue', $event)" @clear="$emit('clear')">
        <template #suffix>
          <HotaButton size="small" text class="hota-icon-button" native-type="submit" aria-label="搜索">
            <Icon name="search" size="var(--size_level8)" :stroke-width="1.5" aria-hidden="true" />
          </HotaButton>
        </template>
      </HotaInput>
    </div>
  </form>
</template>

<script lang="ts">

import HotaSelect from "../select/index.vue";
import HotaButton from "../button/index.ts";
import HotaInput from "../input/index.ts";
import type { PropType } from "vue";
import { Icon } from "../../../assets/shared/icon.js";

type SearchScope = { label: string; value: string };

export default {
  name: "SearchInput",
  components: { HotaSelect, HotaButton, HotaInput, Icon },
  props: {
    modelValue: { type: String, default: "" },
    label: { type: String, default: "关键词搜索" },
    placeholder: { type: String, default: "请输入搜索关键词" },
    scope: { type: String, default: "" },
    scopes: { type: Array as PropType<readonly SearchScope[]>, default: () => [] },
  },
  emits: ["update:modelValue", "update:scope", "search", "clear"],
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
