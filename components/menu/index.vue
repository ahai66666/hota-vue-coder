<template>
  <el-menu :collapse="collapsed" :collapse-transition="false" :default-active="modelValue"
    :default-openeds="opened" @select="$emit('update:modelValue', $event)">
    <slot><MenuNodes :items="items" :show-icon="showIcon || collapsed" /></slot>
  </el-menu>
</template>
<script lang="ts">
import MenuNodes from "./nodes.vue";

export default {
  name: "HotaMenu",
  components: { MenuNodes },
  props: {
    modelValue: String, collapsed: Boolean, items: { type: Array, default: () => [] },
    showIcon: { type: Boolean, default: true }, opened: { type: Array, default: () => [] },
  },
  emits: ["update:modelValue"],
};
</script>
