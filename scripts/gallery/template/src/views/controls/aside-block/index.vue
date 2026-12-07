<template>
  <section class="gallery-box gallery-stack gallery-aside-stage" data-block="aside">
    <AsideBlock v-slot="{ collapsed }" v-model:collapsed="asideCollapsed" class="gallery-layout-block gallery-aside-block"
      :class="{ 'gallery-aside-block--collapsed': asideCollapsed }">
      <el-menu :collapse="collapsed" :collapse-transition="false" aria-label="设备菜单" :default-openeds="['devices', 'inventory']" default-active="设备列表">
        <el-sub-menu index="devices">
          <template #title>
            <Icon class="hota-menu-leading-icon" name="server" size="1rem" />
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
            <Icon class="hota-menu-leading-icon" name="file-chart-column" size="1rem" />
            <span>运维报表</span>
          </template>
          <el-menu-item index="运行报告">运行报告</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="系统设置">
          <Icon class="hota-menu-leading-icon" name="settings" size="1rem" />
          <template #title>系统设置</template>
        </el-menu-item>
      </el-menu>
    </AsideBlock>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import AsideBlock from "../../../components/aside-block/index.vue";

export default {
  name: "GalleryAsideBlockSample",
  components: { AsideBlock, Icon },
  setup() {
    const asideCollapsed = ref(false);
    return { asideCollapsed };
  },
};
</script>
