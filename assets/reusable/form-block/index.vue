<template>
  <div class="hota-form-block"
    :style="{ '--form-block-columns': readonly ? 4 : labelPosition === 'left' ? 1 : Math.max(1, Math.min(fields.length, 4)) }">
    <ReadOnlyForm v-if="readonly" class="hota-form-block__fields"
      :fields="fields" :label-position="labelPosition" />
    <HotaForm v-else class="hota-form-block__fields" :model="modelValue" :label-position="labelPosition"
      :class="{ 'hota-form--wide-label-gap': labelPosition === 'left' }"
      :label-width="labelPosition === 'left' ? 'auto' : undefined" @submit.prevent>
      <el-form-item v-for="field in fields" :key="field.id" :label="field.label" :prop="field.id"
        :rules="field.required ? requiredRule : undefined" :error="field.error">
        <slot name="field" :field="field" :value="modelValue[field.id]"
          :update="value => updateField(field.id, value)">
          <HotaInput :model-value="modelValue[field.id] ?? ''" @update:model-value="updateField(field.id, $event)" />
        </slot>
      </el-form-item>
    </HotaForm>
  </div>
</template>

<script lang="ts">

import HotaForm from "../form/index.ts";
import HotaInput from "../input/index.ts";
import type { PropType } from "vue";
import ReadOnlyForm from "../read-only-form/index.vue";

type FieldValue = string | number | null;
type Field = {
  id: string;
  label: string;
  value?: FieldValue;
  required?: boolean;
  error?: string;
};
type FormValue = FieldValue | (string | number)[];
type FormValues = Record<string, FormValue>;

export default {
  name: "FormBlock",
  components: { HotaForm, HotaInput, ReadOnlyForm },
  props: {
    fields: { type: Array as PropType<readonly Field[]>, required: true },
    modelValue: { type: Object as PropType<FormValues>, default: () => ({}) },
    readonly: Boolean,
    labelPosition: { type: String as PropType<"top" | "left">, default: "top" },
  },
  emits: ["update:modelValue"],
  setup(props: { modelValue: FormValues }, { emit }) {
    function updateField(id: string, value: FormValue) {
      emit("update:modelValue", { ...props.modelValue, [id]: value });
    }
    // The caller validates fields while editing and supplies its own error text.
    const requiredRule = { required: true, trigger: "submit" };
    return { updateField, requiredRule };
  },
};
</script>

<style>
.hota-form-block {
  --form-block-columns: 4;
  container: hota-form-block / inline-size;
  min-inline-size: 0;
}

.hota-form-block .hota-form-block__fields {
  --form-block-max-columns: 4;
  display: grid;
  grid-template-columns: repeat(min(var(--form-block-columns), var(--form-block-max-columns)), minmax(0, 1fr));
  align-items: start;
  gap: var(--spacing-gutter) var(--spacing-4);
}

.hota-form-block__fields > .el-form-item {
  min-inline-size: 0;
  margin-block-end: 0;
}

.hota-form-block__fields > .el-form-item--label-left > .el-form-item__content {
  flex: 0 1 14rem;
}

@container hota-form-block (width < 48rem) {
  .hota-form-block .hota-form-block__fields { --form-block-max-columns: 3; }
}

@container hota-form-block (width < 36rem) {
  .hota-form-block .hota-form-block__fields { --form-block-max-columns: 2; }
}

@container hota-form-block (width < 24rem) {
  .hota-form-block .hota-form-block__fields { --form-block-max-columns: 1; }
}
</style>
