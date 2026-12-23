<template>
  <ElTabs :class="{ 'hota-card-tabs': variant === 'card' }" :stretch="variant === 'card'">
    <slot />
  </ElTabs>
</template>
<script setup lang="ts">
import { ElTabs } from "element-plus";

defineOptions({ name: "HotaTabs" });

interface Props {
  variant?: "text" | "card";
}

withDefaults(defineProps<Props>(), {
  variant: "text",
});
</script>
