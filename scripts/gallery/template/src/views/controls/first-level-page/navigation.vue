<template>
  <el-menu :key="collapsed ? 'rail' : 'full'" :collapse="collapsed" :collapse-transition="false" aria-label="主导航"
    :default-active="active" :default-openeds="opened" @open="rememberOpen" @close="rememberClose" @select="navigate">
    <el-menu-item index="设备概览">
      <Icon class="hota-menu-leading-icon" name="house" size="var(--size_level8)" />
      <template #title>设备概览</template>
    </el-menu-item>
    <el-sub-menu index="management">
      <template #title>
        <Icon class="hota-menu-leading-icon" name="server" size="var(--size_level8)" />
        <span>设备管理</span>
      </template>
      <el-menu-item index="设备列表">设备列表</el-menu-item>
      <el-menu-item index="设备详情">设备详情</el-menu-item>
      <el-sub-menu index="favorites">
        <template #title>常用设备</template>
        <el-menu-item v-for="device in devices" :key="device.id" :index="device.id">{{ device.name }}</el-menu-item>
      </el-sub-menu>
    </el-sub-menu>
    <el-menu-item index="运维报表">
      <Icon class="hota-menu-leading-icon" name="file-chart-column" size="var(--size_level8)" />
      <template #title>运维报表</template>
    </el-menu-item>
  </el-menu>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import { getOverviewDevices } from "../../../api/preview.ts";

export default {
  name: "GalleryPatternMenu",
  components: { Icon },
  props: { collapsed: Boolean, active: String },
  setup(props) {
    const opened = ref(["management", "favorites"]);
    function rememberOpen(id: string) {
      if (!props.collapsed && !opened.value.includes(id)) opened.value.push(id);
    }
    function rememberClose(id: string) {
      if (!props.collapsed) opened.value = opened.value.filter(key => key !== id);
    }
    const devices = getOverviewDevices();
    function navigate(id: string) {
      if (devices.some(device => device.id === id)) {
        window.location.hash = "#patterns/third-level-page?device=" + encodeURIComponent(id);
      } else if (id === "设备详情") {
        window.location.hash = "#patterns/second-level-page";
      } else {
        const query = id === "设备列表" ? "?view=list" : id === "运维报表" ? "?view=report" : "";
        window.location.hash = "#patterns/first-level-page" + query;
      }
    }
    return { devices, navigate, opened, rememberOpen, rememberClose };
  },
};
</script>
