<template>
  <el-dropdown-item>
    <span class="hota-dropdown-item__content">
      <Icon v-if="icon" :name="icon" size="var(--size_level8)" aria-hidden="true" />
      <slot />
    </span>
  </el-dropdown-item>
</template>
<script lang="ts">
import { Icon } from "../../../assets/shared/icon.js";
export default { name: "HotaDropdownItem", components: { Icon }, props: { icon: String } };
</script>
<style>
.hota-dropdown-item__content {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
}
</style>
