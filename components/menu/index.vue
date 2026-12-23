<template>
  <ElMenu :collapse="collapsed" :collapse-transition="false" :default-active="modelValue"
    :default-openeds="opened" @select="emit('update:modelValue', $event)">
    <slot><MenuNodes :items="items" :show-icon="showIcon || collapsed" /></slot>
  </ElMenu>
</template>
<script setup lang="ts">
import { ElMenu } from "element-plus";
import MenuNodes from "./nodes.vue";

defineOptions({ name: "HotaMenu" });

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  children?: readonly MenuItem[];
}

interface Props {
  modelValue?: string;
  collapsed?: boolean;
  items?: readonly MenuItem[];
  showIcon?: boolean;
  opened?: readonly string[];
}

withDefaults(defineProps<Props>(), {
  collapsed: false,
  items: () => [],
  showIcon: true,
  opened: () => [],
});

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();
</script>
