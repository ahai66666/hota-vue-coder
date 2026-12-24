<script setup lang="ts">
import { ElCheckTag } from 'element-plus'

defineOptions({ name: 'HotaCheckTag' })

interface Props {
  checked?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  checked: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:checked': [value: boolean]
}>()

function toggle() {
  if (!props.disabled) emit('update:checked', !props.checked)
}
</script>

<template>
  <ElCheckTag
    class="hota-tag"
    role="button"
    tabindex="0"
    :checked="checked"
    :aria-pressed="checked"
    :disabled="disabled"
    @update:checked="emit('update:checked', $event)"
    @keydown.enter.prevent="toggle"
    @keydown.space.prevent="toggle"
    ><slot
  /></ElCheckTag>
</template>
