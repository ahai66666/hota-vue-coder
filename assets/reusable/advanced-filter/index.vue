<template>
  <div class="hota-advanced-filter">
    <button ref="trigger" type="button" class="hota-advanced-filter__trigger"
      :aria-expanded="expanded" :aria-controls="panelId" @click="toggle" @keydown.esc="close">
      <span class="hota-advanced-filter__trigger-label">{{ label }}</span>
      <Icon class="hota-advanced-filter__arrow" name="chevron-down" size="1rem" aria-hidden="true" />
    </button>
    <div v-if="!expanded && selectedFields.length" class="hota-advanced-filter__summary"
      role="group" aria-label="已选筛选条件">
      <ClosableTag v-for="field in selectedFields" :key="field.id" :label="field.label"
        @close="clearField(field.id)" />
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
            <el-select v-else :model-value="value" clearable placeholder="请选择"
              @update:model-value="update">
              <el-option v-for="option in field.options" :key="option.value"
                :label="option.label" :value="option.value" />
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

type FilterValue = string | number | null;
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
    const selectedFields = computed(() => props.fields
      .filter(({ id }) => draft.value[id] != null && draft.value[id] !== "")
      .map(({ id, options }) => {
        const value = draft.value[id];
        return { id, label: String(options?.find(option => option.value === value)?.label ?? value) };
      }));

    watch(() => props.modelValue, value => {
      draft.value = { ...value };
    }, { deep: true });
    const primaryAction = { id: "apply", label: "确定" };
    const secondaryActions = [
      { id: "save", label: "保存筛选条件" },
      { id: "reset", label: "重置" },
    ];

    function configuredValues(values: FilterValues | null) {
      return Object.fromEntries(props.fields.map(field => [field.id, values?.[field.id] ?? null]));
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

    function clearField(id: string) {
      draft.value = { ...draft.value, [id]: null };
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
        draft.value = values;
        emit("update:modelValue", values);
        emit("apply", { ...values });
        close();
      }
    }

    return { panelId, trigger, expanded, draft, selectedFields, primaryAction, secondaryActions, toggle, close, clearField, handleAction };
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
  background-color: var(--surface-variant);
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
  background-color: var(--surface-variant);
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
  background-color: var(--surface-variant);
  gap: var(--spacing-6);
}
</style>
