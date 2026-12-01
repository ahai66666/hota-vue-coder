<template>
  <section class="gallery-box gallery-stack" data-component="tree">
    <div class="gallery-row">
      <el-radio-group v-model="treeSelectionMode" aria-label="树节点选择方式">
        <el-radio value="single">直接点击单选</el-radio>
        <el-radio value="radio">带单选框</el-radio>
        <el-radio value="multiple">多选</el-radio>
      </el-radio-group>
      <el-switch v-model="showTreeIcons" aria-label="显示节点图标" />
      <span>显示节点图标</span>
      <el-switch v-model="showTreeLines" aria-label="显示层级连线" />
      <span>显示层级连线</span>
    </div>
    <el-tree :data="tree" node-key="id" :default-expanded-keys="expandedTreeKeys" :indent="24"
      :show-checkbox="treeSelectionMode === 'multiple'" :highlight-current="treeSelectionMode === 'single'"
      :current-node-key="treeCurrentKey" @node-click="treeCurrentKey = $event.id"
      :expand-on-click-node="treeSelectionMode === 'multiple'"
      class="hota-selectable-tree" :class="{ 'hota-tree-with-lines': showTreeLines }">
      <template #default="{ node }">
        <span v-if="showTreeLines" class="hota-tree-node-lines" aria-hidden="true" :style="{ '--hota-tree-level': node.level }">
          <span v-if="node.level > 1" class="hota-tree-node-lines__branch"></span>
          <span v-if="node.expanded && !node.isLeaf" class="hota-tree-node-lines__stem"></span>
        </span>
        <el-radio
          v-if="treeSelectionMode === 'radio'"
          v-model="treeCurrentKey"
          class="hota-tree-node-radio"
          name="hota-gallery-tree-node"
          :value="node.key"
          :label="node.label"
          @click.stop
          @keydown.stop
        />
        <span class="hota-tree-node-label">
          <Icon v-if="showTreeIcons" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
          <span>{{ node.label }}</span>
        </span>
      </template>
    </el-tree>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryTreeSample",
  components: { Icon },
  setup() {
    const radio = ref("标准");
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
    const treeSelectionMode = ref("multiple");
    const treeCurrentKey = ref<string>();
    const showTreeIcons = ref(true);
    const showTreeLines = ref(true);
    const expandedTreeKeys = ["north", "north-1", "north-1-1", "north-1-2", "south"];
    return { radio, tree, treeSelectionMode, treeCurrentKey, showTreeIcons, showTreeLines, expandedTreeKeys };
  },
};
</script>
