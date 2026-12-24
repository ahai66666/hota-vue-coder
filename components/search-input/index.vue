<script setup lang="ts">
import { computed, inject } from 'vue'
import { ElButton, ElInput, ElOption } from 'element-plus'
import HotaSelect from '../select/index.vue'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'SearchInput' })

interface SearchScope {
  label: string
  value: string
}

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  scope?: string
  scopes?: readonly SearchScope[]
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  scope: '',
  scopes: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:scope': [value: string]
  search: [keyword: string, scope: string]
  clear: []
}>()

interface HotaLabels {
  keywordSearch?: string
  search?: string
  searchPlaceholder?: string
  searchScope?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const resolvedLabel = computed(() => props.label ?? hotaLabels.keywordSearch ?? '关键词搜索')
const resolvedPlaceholder = computed(
  () => props.placeholder ?? hotaLabels.searchPlaceholder ?? '请输入搜索关键词',
)
</script>

<template>
  <form
    class="hota-search-form"
    role="search"
    :aria-label="resolvedLabel"
    @submit.prevent="emit('search', modelValue, scope)"
  >
    <div :class="{ 'hota-composite-search': scopes.length }">
      <HotaSelect
        v-if="scopes.length"
        :model-value="scope"
        class="hota-search-scope"
        :aria-label="hotaLabels.searchScope ?? '搜索范围'"
        popper-class="hota-search-scope-menu"
        @update:model-value="emit('update:scope', String($event ?? ''))"
      >
        <ElOption v-for="option in scopes" :key="option.value" :label="option.label" :value="option.value" />
      </HotaSelect>
      <ElInput
        :model-value="modelValue"
        class="hota-search-input"
        :aria-label="resolvedLabel"
        :placeholder="resolvedPlaceholder"
        clearable
        @update:model-value="emit('update:modelValue', $event)"
        @clear="emit('clear')"
      >
        <template #suffix>
          <ElButton
            size="small"
            text
            class="hota-icon-button"
            native-type="submit"
            :aria-label="hotaLabels.search ?? '搜索'"
          >
            <Icon name="search" size="var(--size_level8)" :stroke-width="1.5" aria-hidden="true" />
          </ElButton>
        </template>
      </ElInput>
    </div>
  </form>
</template>

<style>
.hota-search-form {
  min-inline-size: 0;
}

.hota-search-form .hota-search-input {
  inline-size: 100%;
  min-inline-size: 0;
}
</style>
