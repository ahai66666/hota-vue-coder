<template>
  <el-select ref="select" :model-value="modelValue" :multiple="multiple"
    :class="{ 'hota-select--borderless': borderless && !multiple }"
    :popper-class="checklist ? 'hota-select-checklist' : undefined" @update:model-value="$emit('update:modelValue', $event)">
    <template v-for="name in Object.keys($slots).filter(key => !['default','tag','header'].includes(key))" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
    <template v-if="$slots.tag || checklist" #tag="scope">
      <slot name="tag" v-bind="scope">
        <div v-for="option in scope.data" :key="option.value" class="el-select__selected-item">
          <ClosableTag :label="option.currentLabel" :disabled="scope.selectDisabled || option.isDisabled"
            @close="scope.deleteTag($event, option)" />
        </div>
      </slot>
    </template>
    <template v-if="$slots.header || checklist" #header>
      <slot name="header">
        <el-checkbox :model-value="all" :disabled="!enabled.length" :indeterminate="some && !all" @change="toggleAll">{{ allLabel ?? hotaLabels.all ?? '全部' }}</el-checkbox>
      </slot>
    </template>
    <slot>
      <el-option v-for="item in options" :key="item.value" :value="item.value" :disabled="item.disabled" :label="item.label">
        <span v-if="checklist" class="el-checkbox" aria-hidden="true">
          <span class="el-checkbox__input" :class="{ 'is-checked': selected.includes(item.value) }"><span class="el-checkbox__inner"></span></span>
        </span>
        <span>{{ item.label }}</span>
      </el-option>
    </slot>
  </el-select>
</template>
<script lang="ts">

import { computed, ref } from "vue";
import ClosableTag from "../tag/closable-tag.vue";
export default {
  name: "HotaSelect",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { ClosableTag },
  props: {
    modelValue: null, multiple: Boolean, borderless: Boolean, options: Array,
    allLabel: { type: String, default: undefined },
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const select = ref();
    const selected = computed(() => Array.isArray(props.modelValue) ? props.modelValue : []);
    const checklist = computed(() => props.multiple && !!props.options);
    const enabled = computed(() => (props.options || []).filter(item => !item.disabled).map(item => item.value));
    const some = computed(() => enabled.value.some(value => selected.value.includes(value)));
    const all = computed(() => !!enabled.value.length && enabled.value.every(value => selected.value.includes(value)));
    function toggleAll(checked) {
      const kept = selected.value.filter(value => !enabled.value.includes(value));
      emit("update:modelValue", checked ? [...kept, ...enabled.value] : kept);
    }
    return { select, selected, enabled, checklist, some, all, toggleAll,
      focus: () => select.value?.focus(), blur: () => select.value?.blur() };
  },
};
</script>
