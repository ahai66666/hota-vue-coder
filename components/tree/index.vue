<template>
  <el-tree ref="treeView" :data="data" :node-key="nodeKey" :indent="24"
      :show-checkbox="selectionMode === 'multiple'" :highlight-current="selectionMode === 'single'"
      :current-node-key="current" @node-click="current = $event[nodeKey]"
      :expand-on-click-node="selectionMode === 'multiple'"
      class="hota-selectable-tree" :class="{ 'hota-tree-with-lines': showLine }">
      <template #default="{ node }">
        <span v-if="showLine" class="hota-tree-node-lines" aria-hidden="true" :style="{ '--hota-tree-level': node.level }">
          <span v-if="node.level > 1" class="hota-tree-node-lines__branch"></span>
          <span v-if="node.expanded && !node.isLeaf" class="hota-tree-node-lines__stem"></span>
        </span>
        <el-radio
          v-if="selectionMode === 'radio'"
          v-model="current"
          class="hota-tree-node-radio"
          :name="radioName"
          :value="node.key"
          :label="node.label"
          @click.stop
          @keydown.stop
        />
        <span class="hota-tree-node-label">
          <Icon v-if="showIcon" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
          <span class="hota-tree-node-name" :title="node.data.description || node.label">{{ node.label }}</span>
        </span>
        <span v-if="editable && selectionMode === 'single'" class="hota-tree-more" @click.stop @keydown.stop>
          <el-dropdown trigger="click" placement="bottom-end" @command="$emit($event, node.data)">
            <el-button text size="small" class="hota-icon-button" :aria-label="node.label + (hotaLabels.moreActions ?? '更多操作')" :title="hotaLabels.moreActions ?? '更多操作'">
              <Icon name="ellipsis" size="1rem" />
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="edit">{{ hotaLabels.edit ?? '编辑' }}</el-dropdown-item>
                <el-dropdown-item command="delete">{{ hotaLabels.delete ?? '删除' }}</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </span>
      </template>
    </el-tree>
</template>
<script lang="ts">

import { ref, computed, useId } from "vue";
import { Icon } from "../../../assets/shared/icon.js";
export default {
  name: "HotaTree",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { Icon },
  props: {
    data: Array, nodeKey: { type: String, default: "id" }, modelValue: [String, Number],
    selectionMode: { type: String, default: "single" }, editable: Boolean,
    showIcon: { type: Boolean, default: true }, showLine: Boolean,
  },
  emits: ["update:modelValue", "edit", "delete"],
  setup(props, { emit }) {
    const treeView = ref();
    const current = computed({
      get: () => props.modelValue,
      set: value => emit("update:modelValue", value),
    });
    return { current, treeView, radioName: useId(),
      remove: row => treeView.value?.remove(row), setCurrentKey: key => treeView.value?.setCurrentKey(key),
      getCheckedKeys: () => treeView.value?.getCheckedKeys(), setCheckedKeys: keys => treeView.value?.setCheckedKeys(keys) };
  },
};
</script>
