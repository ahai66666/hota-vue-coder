<template>
  <template v-for="item in items" :key="item.id">
    <el-sub-menu v-if="item.children?.length" :index="item.id" :disabled="item.disabled">
      <template #title>
        <Icon v-if="showIcon && item.icon" class="hota-menu-leading-icon" :name="item.icon" size="var(--size_level8)" />
        <span class="hota-menu-motion__label">{{ item.label }}</span>
      </template>
      <MenuNodes :items="item.children" />
    </el-sub-menu>
    <el-menu-item v-else :index="item.id" :disabled="item.disabled">
      <Icon v-if="showIcon && item.icon" class="hota-menu-leading-icon" :name="item.icon" size="var(--size_level8)" />
      <template #title><span class="hota-menu-motion__label">{{ item.label }}</span></template>
    </el-menu-item>
  </template>
</template>
<script lang="ts">
import { Icon } from "../../../assets/shared/icon.js";
export default {
  name: "MenuNodes",
  components: { Icon },
  props: { items: Array, showIcon: Boolean },
};
</script>
