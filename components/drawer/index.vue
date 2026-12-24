<script setup lang="ts">
import { ElDrawer } from 'element-plus'

defineOptions({ name: 'HotaDrawer' })

interface Props {
  modelValue?: boolean
  title?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<template>
  <ElDrawer
    class="hota-drawer"
    :model-value="modelValue"
    :title="title"
    direction="rtl"
    size="640px"
    append-to-body
    @update:model-value="emit('update:modelValue', $event)"
  >
    <slot />
    <template v-if="$slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </ElDrawer>
</template>

<style>
.el-drawer.hota-drawer {
  max-inline-size: 100%;
}
</style>
