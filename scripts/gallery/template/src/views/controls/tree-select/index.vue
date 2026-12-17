<template>
  <section class="gallery-box gallery-stack" data-component="tree-select">
    <HotaTreeSelect v-model="team" :data="regions" placeholder="从树中选择机房" clearable />
  </section>
</template>

<script lang="ts">

import HotaTreeSelect from "../../../components/tree-select/index.ts";
import { ref } from "vue";

export default {
  components: { HotaTreeSelect },
  name: "GalleryTreeSelectSample",
  setup() {
    const treeSites = [
      { id: "north", label: "北区", rooms: ["台北机房", "新竹机房"] },
      { id: "central", label: "中区", rooms: ["台中机房", "彰化机房"] },
      { id: "south", label: "南区", rooms: ["台南机房", "高雄机房"] },
    ];
    const tree = treeSites.map(site => ({
      id: site.id,
      label: site.label,
      children: site.rooms.map((room, roomIndex) => {
        const roomId = site.id + "-" + (roomIndex + 1);
        return {
          id: roomId,
          label: room,
          children: ["核心网络", "接入网络", "环境监控"].map((group, groupIndex) => {
            const groupId = roomId + "-" + (groupIndex + 1);
            const deviceNames = [
              ["核心交换机 01", "边界网关 01", "防火墙 01"],
              ["接入交换机 01", "无线接入点 01"],
              ["温湿度传感器 01", "电源监控器 01"],
            ][groupIndex];
            return {
              id: groupId,
              label: group,
              children: deviceNames.map((label, deviceIndex) => ({
                id: groupId + "-" + (deviceIndex + 1),
                label,
              })),
            };
          }),
        };
      }),
    }));
    const team = ref("");
    const regions = [{value:"north",label:"北区",children:[{value:"taipei",label:"台北机房"},{value:"hsinchu",label:"新竹机房"}]},{value:"south",label:"南区",children:[{value:"kaohsiung",label:"高雄机房"}]}];
    return { tree, team, regions };
  },
};
</script>
