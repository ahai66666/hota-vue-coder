<template>
  <HotaMenu :key="collapsed ? 'rail' : 'full'" :collapsed="collapsed" aria-label="主导航"
    :model-value="active" :opened="opened" :items="items" @open="rememberOpen" @close="rememberClose" @select="navigate" />
</template>

<script lang="ts">

import HotaMenu from "../../../components/menu/index.vue";
import { ref } from "vue";
import { getOverviewDevices } from "../../../api/preview.ts";

export default {
  components: { HotaMenu },
  name: "GalleryPatternMenu",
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
    const items = [
      { id: "设备概览", label: "设备概览", icon: "house" },
      { id: "management", label: "设备管理", icon: "server", children: [
        { id: "设备列表", label: "设备列表" }, { id: "设备详情", label: "设备详情" },
        { id: "favorites", label: "常用设备", children: devices.map(device => ({ id: device.id, label: device.name })) },
      ] },
      { id: "运维报表", label: "运维报表", icon: "file-chart-column" },
    ];
    return { items, navigate, opened, rememberOpen, rememberClose };
  },
};
</script>
