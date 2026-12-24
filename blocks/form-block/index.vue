<script setup lang="ts">
import { ElForm, ElFormItem, ElInput } from 'element-plus'
import ReadOnlyForm from '../read-only-form/index.vue'

defineOptions({ name: 'FormBlock' })

type FieldValue = string | number | null
interface Field {
  id: string
  label: string
  value?: FieldValue
  type?: string
  options?: readonly { label: string; value: string | number }[]
  required?: boolean
  error?: string
}
type FormValue = FieldValue | (string | number)[]
type FormValues = Record<string, FormValue>

interface Props {
  fields: readonly Field[]
  modelValue?: FormValues
  readonly?: boolean
  labelPosition?: 'top' | 'left'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => ({}),
  readonly: false,
  labelPosition: 'top',
})

const emit = defineEmits<{
  'update:modelValue': [values: FormValues]
}>()

const requiredRule = { required: true, trigger: 'submit' }

function fieldUpdater(id: string) {
  return (value: FormValue) => updateField(id, value)
}

function updateField(id: string, value: FormValue) {
  emit('update:modelValue', { ...props.modelValue, [id]: value })
}
</script>

<template>
  <div
    class="hota-form-block"
    :style="{
      '--form-block-columns': readonly
        ? 4
        : labelPosition === 'left'
          ? 1
          : Math.max(1, Math.min(fields.length, 4)),
    }"
  >
    <ReadOnlyForm
      v-if="readonly"
      class="hota-form-block__fields"
      :fields="fields"
      :label-position="labelPosition"
    />
    <ElForm
      v-else
      class="hota-form-block__fields"
      :model="modelValue"
      :label-position="labelPosition"
      :class="{ 'hota-form--wide-label-gap': labelPosition === 'left' }"
      :label-width="labelPosition === 'left' ? 'auto' : undefined"
      @submit.prevent
    >
      <ElFormItem
        v-for="field in fields"
        :key="field.id"
        :label="field.label"
        :prop="field.id"
        :rules="field.required ? requiredRule : undefined"
        :error="field.error"
      >
        <slot name="field" :field="field" :value="modelValue[field.id]" :update="fieldUpdater(field.id)">
          <ElInput
            :model-value="String(modelValue[field.id] ?? '')"
            @update:model-value="updateField(field.id, $event)"
          />
        </slot>
      </ElFormItem>
    </ElForm>
  </div>
</template>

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
