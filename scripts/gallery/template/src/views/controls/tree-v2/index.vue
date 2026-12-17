<template>
  <section class="gallery-box gallery-stack" data-component="tree-v2">
    <div class="gallery-row">
      <el-radio-group v-model="virtualTreeSelectionMode" aria-label="树节点选择方式">
        <HotaRadio value="single">单选</HotaRadio>
        <HotaRadio value="multiple">多选</HotaRadio>
      </el-radio-group>
      <HotaSwitch v-model="showVirtualTreeIcons" aria-label="显示节点图标" />
      <span>显示节点图标</span>
      <HotaSwitch v-model="showVirtualTreeLines" aria-label="显示层级连线" />
      <span>显示层级连线</span>
    </div>
    <HotaTreeV2 :data="treeRows" :height="288" :item-size="36" :indent="24"
      :default-expanded-keys="defaultVirtualTreeKeys" :show-checkbox="virtualTreeSelectionMode === 'multiple'"
      :highlight-current="virtualTreeSelectionMode === 'single'" :expand-on-click-node="virtualTreeSelectionMode === 'multiple'"
      class="hota-selectable-tree hota-virtual-tree" :class="{ 'hota-tree-with-lines': showVirtualTreeLines }"
      @node-expand="expandedVirtualTreeKeys.add($event.id)" @node-collapse="expandedVirtualTreeKeys.delete($event.id)">
      <template #default="{ node }">
        <span v-if="showVirtualTreeLines" class="hota-tree-node-lines" aria-hidden="true" :style="{ '--hota-tree-level': node.level }">
          <span v-for="level in virtualTreeAncestorLines(node)" :key="level"
            class="hota-tree-node-lines__branch hota-tree-node-lines__continuation" :style="{ '--hota-tree-level': level }"></span>
          <span v-if="node.level > 1" class="hota-tree-node-lines__branch"
            :class="{ 'hota-tree-node-lines__branch--last': !hasFollowingVirtualSibling(node) }"></span>
          <span v-if="!node.isLeaf && expandedVirtualTreeKeys.has(node.key)" class="hota-tree-node-lines__stem"></span>
        </span>
        <span class="hota-tree-node-label">
          <Icon v-if="showVirtualTreeIcons" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
          <span>{{ node.label }}</span>
        </span>
      </template>
    </HotaTreeV2>
  </section>
</template>

<script lang="ts">

import HotaSwitch from "../../../components/switch/index.ts";
import HotaRadio from "../../../components/radio/index.ts";
import HotaTreeV2 from "../../../components/tree-v2/index.ts";
import { reactive, ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryTreeV2Sample",
  components: { HotaSwitch, HotaRadio, HotaTreeV2, Icon },
  setup() {
    const treeRows = Array.from({ length: 35 }, (_, index) => {
      const rack = "rack-" + (index + 1);
      return {
        id: rack,
        label: "机架 " + (index + 1),
        children: [
          {
            id: rack + "-core", label: "核心网络",
            children: [
              { id: rack + "-switch", label: "核心交换机" },
              { id: rack + "-gateway", label: "边界网关" },
            ],
          },
          { id: rack + "-monitoring", label: "环境监控" },
        ],
      };
    });
    const defaultVirtualTreeKeys = ["rack-1", "rack-1-core"];
    const expandedVirtualTreeKeys = reactive(new Set(defaultVirtualTreeKeys));
    const virtualTreeSelectionMode = ref("multiple");
    const showVirtualTreeIcons = ref(true);
    const showVirtualTreeLines = ref(true);
    type VirtualTreeNode = { key: string; level: number; parent?: VirtualTreeNode; children?: VirtualTreeNode[] };
    function hasFollowingVirtualSibling(node: VirtualTreeNode) {
      const siblings = node.parent?.children;
      return Boolean(siblings?.length && siblings.at(-1)?.key !== node.key);
    }
    function virtualTreeAncestorLines(node: VirtualTreeNode) {
      const levels: number[] = [];
      for (let ancestor = node.parent; ancestor && ancestor.level > 1; ancestor = ancestor.parent) {
        if (hasFollowingVirtualSibling(ancestor)) levels.push(ancestor.level);
      }
      return levels;
    }
    return { treeRows, defaultVirtualTreeKeys, expandedVirtualTreeKeys, virtualTreeSelectionMode, showVirtualTreeIcons, showVirtualTreeLines, hasFollowingVirtualSibling, virtualTreeAncestorLines };
  },
};
</script>
