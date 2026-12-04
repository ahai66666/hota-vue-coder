<template>
  <el-drawer class="hota-drawer" :model-value="modelValue" :title="title"
    direction="rtl" size="640px" append-to-body
    @update:model-value="$emit('update:modelValue', $event)">
    <slot />
    <template v-if="$slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </el-drawer>
</template>

<script lang="ts">
export default {
  name: "HotaDrawer",
  props: {
    modelValue: Boolean,
    title: String,
  },
  emits: ["update:modelValue"],
};
</script>

<style>
.el-drawer.hota-drawer {
  max-inline-size: 100%;
}
</style>
