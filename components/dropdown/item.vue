<template>
  <ElDropdownItem>
    <span class="hota-dropdown-item__content">
      <Icon v-if="icon" :name="icon" size="var(--size_level8)" aria-hidden="true" />
      <slot />
    </span>
  </ElDropdownItem>
</template>
<script setup lang="ts">
import { ElDropdownItem } from "element-plus";
import { Icon } from "../../../assets/shared/icon.js";

defineOptions({ name: "HotaDropdownItem" });

interface Props {
  icon?: string;
}

defineProps<Props>();
</script>
<style>
.hota-dropdown-item__content {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
}
</style>
