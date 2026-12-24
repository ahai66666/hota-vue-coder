<script setup lang="ts">
import { inject } from 'vue'
import { ElButton } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'ReadOnlyForm' })

interface ReadOnlyField {
  id: string
  label: string
  value?: string | number | null
  editable?: boolean
}

interface Props {
  fields: readonly ReadOnlyField[]
  labelPosition?: 'top' | 'left'
  labelWidth?: string
  emptyText?: string
}

withDefaults(defineProps<Props>(), {
  labelPosition: 'top',
  emptyText: '—',
})

const emit = defineEmits<{
  edit: [field: ReadOnlyField]
}>()

interface HotaLabels {
  edit?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
</script>

<template>
  <dl
    class="hota-read-only-form"
    :class="{ 'hota-read-only-form--left': labelPosition === 'left' }"
    :style="{ '--read-only-form-label-track': labelWidth ? `min(${labelWidth}, 45%)` : undefined }"
  >
    <div v-for="field in fields" :key="field.id" class="hota-read-only-form__field">
      <dt class="hota-read-only-form__label">{{ field.label }}</dt>
      <dd
        class="hota-read-only-form__value"
        :class="{ 'hota-read-only-form__value--editable': field.editable }"
      >
        <span>{{ field.value == null || field.value === '' ? emptyText : field.value }}</span>
        <ElButton
          v-if="field.editable"
          class="hota-icon-button hota-read-only-form__edit"
          size="small"
          text
          :aria-label="(hotaLabels.edit ?? '编辑') + field.label"
          @click="emit('edit', field)"
          ><Icon name="pencil" size="1rem" color="var(--color-text-secondary)" aria-hidden="true"
        /></ElButton>
      </dd>
    </div>
  </dl>
</template>

<style>
.hota-read-only-form {
  --read-only-form-label-track: fit-content(45%);
  display: grid;
  gap: var(--spacing-4);
  margin: 0;
  min-width: 0;
  font: var(--font-body-2);
}

.hota-read-only-form__field {
  display: grid;
  row-gap: var(--spacing-1);
  min-width: 0;
}

.hota-read-only-form--left .hota-read-only-form__field {
  grid-template-columns: var(--read-only-form-label-track) minmax(0, 1fr);
  align-items: start;
  column-gap: var(--spacing-4);
}

.hota-read-only-form__label {
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}

.hota-read-only-form__value {
  margin: 0;
  color: var(--color-text-primary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.hota-read-only-form__value--editable {
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.hota-read-only-form__value--editable > span {
  min-inline-size: 0;
}

.hota-read-only-form__edit.el-button {
  flex: none;
  font: inherit;
  block-size: 1lh;
}
</style>
