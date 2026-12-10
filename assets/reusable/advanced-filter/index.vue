<template>
  <div class="hota-advanced-filter">
    <button ref="trigger" type="button" class="hota-advanced-filter__trigger"
      :aria-expanded="expanded" :aria-controls="panelId" @click="toggle" @keydown.esc="close">
      <span class="hota-advanced-filter__trigger-label">{{ label }}</span>
      <Icon class="hota-advanced-filter__arrow" name="chevron-down" size="1rem" aria-hidden="true" />
    </button>
    <div v-if="!expanded && selectedFields.length" class="hota-advanced-filter__summary"
      role="group" aria-label="已选筛选条件">
      <ClosableTag v-for="field in selectedFields" :key="field.key" :label="field.label"
        @close="removeSelection(field.id, field.value)" />
    </div>

    <div v-show="expanded" :id="panelId" role="group" :aria-label="label"
      class="hota-advanced-filter__panel" @keydown.esc="close">
      <FormBlock v-model="draft" :fields="fields" label-position="top">
        <template #field="{ field, value, update }">
          <slot name="field" :field="field" :value="value" :update="update">
            <el-date-picker v-if="field.type === 'date'" :model-value="value" type="date"
              value-format="YYYY-MM-DD" :editable="false" placeholder="请选择"
              placement="bottom-start" style="width: 100%" @update:model-value="update" />
            <el-time-picker v-else-if="field.type === 'time'" :model-value="value" format="HH:mm"
              value-format="HH:mm" :editable="false" placeholder="请选择"
              style="width: 100%" @update:model-value="update" />
            <el-select v-else :model-value="selectedOptions(value)" multiple clearable placeholder="请选择"
              popper-class="hota-select-checklist" @update:model-value="update">
              <template #tag="{ data, deleteTag, selectDisabled }">
                <div v-for="option in data" :key="option.value" class="el-select__selected-item">
                  <ClosableTag :label="option.currentLabel" :disabled="selectDisabled || option.isDisabled"
                    @close="deleteTag($event, option)" />
                </div>
              </template>
              <el-option v-for="option in field.options" :key="option.value"
                :label="option.label" :value="option.value">
                <span class="el-checkbox" aria-hidden="true">
                  <span class="el-checkbox__input" :class="{ 'is-checked': selectedOptions(value).includes(option.value) }">
                    <span class="el-checkbox__inner"></span>
                  </span>
                </span>
                <span>{{ option.label }}</span>
              </el-option>
            </el-select>
          </slot>
        </template>
      </FormBlock>
      <ButtonActions size="large" role="group" aria-label="筛选操作"
        :primary-action="primaryAction" :secondary-actions="secondaryActions" @action="handleAction" />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, ref, useId, watch } from "vue";
import type { PropType } from "vue";
import { Icon } from "../../../assets/shared/icon.js";
import ButtonActions from "../button-actions/index.vue";
import FormBlock from "../form-block/index.vue";
import ClosableTag from "../tag/closable-tag.vue";

type FilterOption = string | number;
type FilterValue = FilterOption | FilterOption[] | null;
type FilterValues = Record<string, FilterValue>;
type FilterField = {
  id: string;
  label: string;
  type?: "select" | "date" | "time";
  options?: readonly { label: string; value: string | number }[];
};

export default {
  name: "AdvancedFilter",
  components: { ButtonActions, ClosableTag, FormBlock, Icon },
  props: {
    label: { type: String, default: "高级筛选" },
    fields: { type: Array as PropType<readonly FilterField[]>, required: true },
    modelValue: { type: Object as PropType<FilterValues | null>, default: () => ({}) },
    defaults: { type: Object as PropType<FilterValues>, default: () => ({}) },
  },
  emits: ["update:modelValue", "apply", "save", "reset"],
  setup(props, { emit }) {
    const panelId = useId();
    const trigger = ref<HTMLButtonElement | null>(null);
    const expanded = ref(false);
    const draft = ref<FilterValues>({ ...props.modelValue });
    function selectedOptions(value: FilterValue | undefined) {
      if (Array.isArray(value)) return value;
      return value == null || value === "" ? [] : [value];
    }

    const selectedFields = computed(() => props.fields.flatMap(({ id, options }) =>
      selectedOptions(props.modelValue?.[id]).map(value => ({
        id, value, key: JSON.stringify([id, value]),
        label: String(options?.find(option => option.value === value)?.label ?? value),
      })),
    ));

    watch(() => props.modelValue, value => {
      draft.value = { ...value };
    }, { deep: true });
    const primaryAction = { id: "apply", label: "确定" };
    const secondaryActions = [
      { id: "save", label: "保存筛选条件" },
      { id: "reset", label: "重置" },
    ];

    function configuredValues(values: FilterValues | null) {
      return Object.fromEntries(props.fields.map(({ id, type }) => {
        const value = values?.[id] ?? null;
        return [id, type === "date" || type === "time" ? value : [...selectedOptions(value)]];
      }));
    }

    function toggle() {
      if (expanded.value) {
        close();
        return;
      }
      expanded.value = true;
    }

    function close() {
      if (!expanded.value) return;
      expanded.value = false;
      trigger.value?.focus();
    }

    function applyValues(values: FilterValues) {
      draft.value = values;
      emit("update:modelValue", values);
      emit("apply", { ...values });
    }

    function removeSelection(id: string, value: FilterOption) {
      const values = configuredValues(props.modelValue);
      const original = values[id];
      values[id] = Array.isArray(original) ? original.filter(item => item !== value) : null;
      applyValues(values);
      trigger.value?.focus();
    }

    function handleAction(action: string) {
      if (action === "reset") {
        draft.value = configuredValues(props.defaults);
        emit("reset", { ...draft.value });
        return;
      }
      const values = configuredValues(draft.value);
      if (action === "save") {
        emit("save", values);
        return;
      }
      if (action === "apply") {
        applyValues(values);
        close();
      }
    }

    return { panelId, trigger, expanded, draft, selectedFields, primaryAction, secondaryActions, toggle, close, selectedOptions, removeSelection, handleAction };
  },
};
</script>

<style>
.hota-advanced-filter {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}

.hota-advanced-filter__summary {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-block-start: var(--spacing-4);
}

.hota-advanced-filter__trigger {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: var(--spacing-1);
  min-block-size: var(--input-height-default);
  max-inline-size: 100%;
  padding: 0 var(--spacing-1);
  border: 0;
  border-radius: var(--radius-base);
  background-color: transparent;
  color: var(--color-text-primary);
  font: var(--font-body-2);
  cursor: pointer;
}

/* Center the visible Body-2 glyphs within the trigger. */
.hota-advanced-filter__trigger-label {
  transform: translateY(0.5px);
}

.hota-advanced-filter__trigger:focus-visible {
  background-color: var(--color-bg-1);
  outline: var(--outline-width-focus) solid var(--focus-ring);
  outline-offset: var(--outline-offset-gap);
}

.hota-advanced-filter__arrow {
  flex: none;
}

.hota-advanced-filter__trigger[aria-expanded="true"] {
  position: relative;
  margin-block-end: var(--spacing-4);
  border-end-start-radius: 0;
  border-end-end-radius: 0;
  background-color: var(--color-bg-1);
}

.hota-advanced-filter__trigger[aria-expanded="true"]::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-start: 100%;
  block-size: var(--spacing-4);
  background-color: inherit;
  pointer-events: none;
}

.hota-advanced-filter__trigger[aria-expanded="true"] .hota-advanced-filter__arrow {
  transform: rotate(180deg);
}

.hota-advanced-filter__panel {
  display: grid;
  box-sizing: border-box;
  padding: var(--spacing-4);
  background-color: var(--color-bg-1);
  border-radius: var(--radius-base) 0 var(--radius-base) var(--radius-base);
  gap: var(--spacing-6);
}
</style>
