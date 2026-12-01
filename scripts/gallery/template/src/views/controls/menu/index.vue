<template>
  <section class="gallery-box gallery-stack" data-component="menu">
    <div class="gallery-row">
      <el-switch v-model="showPrimaryMenuIcons" :disabled="menuCollapsed"
        aria-label="显示一级菜单图标" />
      <span>显示一级菜单图标</span>
      <el-switch v-model="menuCollapsed" aria-label="折叠菜单" />
      <span>折叠菜单</span>
    </div>
    <el-menu :collapse="menuCollapsed" :collapse-transition="false" aria-label="设备菜单" :default-openeds="['devices', 'inventory']" @select="menu = $event">
      <el-sub-menu index="devices">
        <template #title>
          <Icon v-if="menuCollapsed || showPrimaryMenuIcons" class="hota-menu-leading-icon" name="server" size="1rem" />
          <span>设备管理</span>
        </template>
        <el-sub-menu index="inventory">
          <template #title>设备资源</template>
          <el-menu-item index="设备列表">设备列表</el-menu-item>
          <el-menu-item index="设备分组">设备分组</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="设备告警">设备告警</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="reports">
        <template #title>
          <Icon v-if="menuCollapsed || showPrimaryMenuIcons" class="hota-menu-leading-icon" name="file-chart-column" size="1rem" />
          <span>运维报表</span>
        </template>
        <el-menu-item index="运行报告">运行报告</el-menu-item>
      </el-sub-menu>
      <el-menu-item index="系统设置">
        <Icon v-if="menuCollapsed || showPrimaryMenuIcons" class="hota-menu-leading-icon" name="settings" size="1rem" />
        <template #title>系统设置</template>
      </el-menu-item>
    </el-menu>
    <p class="gallery-note" aria-live="polite">{{ menu }}</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryMenuSample",
  components: { Icon },
  setup() {
    const menu = ref("");
    const showPrimaryMenuIcons = ref(true);
    const menuCollapsed = ref(false);
    return { menu, showPrimaryMenuIcons, menuCollapsed };
  },
};
</script>
