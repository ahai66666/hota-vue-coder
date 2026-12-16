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
    <el-tree ref="treeView" :data="tree" node-key="id" :default-expanded-keys="expandedTreeKeys" :indent="24"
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
          <span class="hota-tree-node-name" :title="node.data.description || node.label">{{ node.label }}</span>
        </span>
        <span v-if="treeSelectionMode === 'single'" class="hota-tree-more" @click.stop @keydown.stop>
          <el-dropdown trigger="click" placement="bottom-end" @command="openAction(node.data, $event)">
            <el-button text size="small" class="hota-icon-button" :aria-label="node.label + '更多操作'" title="更多操作">
              <Icon name="ellipsis" size="1rem" />
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="edit">编辑</el-dropdown-item>
                <el-dropdown-item command="delete">删除</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </span>
      </template>
    </el-tree>
    <AssetDialog v-model="visible" :title="deleting ? '删除节点' : '编辑节点'" :status="deleting ? 'error' : undefined"
      :primary-action="deleting ? { id: 'delete', label: '删除', type: 'danger' } : { id: 'save', label: '保存', disabled: !name.trim() }"
      @action="$event === 'cancel' ? (visible = false) : confirm()">
      <p v-if="deleting">确定删除「{{ name }}」{{ descendants ? '及其下属的 ' + descendants + ' 个节点' : '' }}？删除后无法恢复。</p>
      <el-form v-else label-position="top" @submit.prevent="confirm">
        <el-form-item label="名称" required :error="name.trim() ? '' : '请输入节点名称'">
          <el-input v-model="name" maxlength="64" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="description" type="textarea" :rows="3" maxlength="200" show-word-limit placeholder="请输入描述" />
        </el-form-item>
      </el-form>
    </AssetDialog>
  </section>
</template>

<script lang="ts">
import AssetDialog from "../dialog/asset-dialog.vue";
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

type TreeRow = { id: string; label: string; description?: string; children?: TreeRow[] };

export default {
  name: "GalleryTreeSample",
  components: { AssetDialog, Icon },
  setup() {
    const radio = ref("标准");
    const treeSites = [
      { id: "north", label: "北区", rooms: ["台北机房", "新竹机房"] },
      { id: "central", label: "中区", rooms: ["台中机房", "彰化机房"] },
      { id: "south", label: "南区", rooms: ["台南机房", "高雄机房"] },
    ];
    const tree = ref<TreeRow[]>(treeSites.map(site => ({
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
    })));
    const treeSelectionMode = ref("single");
    const treeCurrentKey = ref<string>();
    const showTreeIcons = ref(true);
    const showTreeLines = ref(true);
    const expandedTreeKeys = ["north", "north-1", "north-1-1", "north-1-2", "south"];
    const treeView = ref<{ remove: (row: TreeRow) => void; setCurrentKey: (key: null) => void }>();
    const visible = ref(false);
    const deleting = ref(false);
    const name = ref("");
    const description = ref("");
    const descendants = ref(0);
    let target: TreeRow;
    function subtree(row: TreeRow): string[] {
      return [row.id, ...(row.children ?? []).flatMap(subtree)];
    }
    function openAction(row: TreeRow, command: string) {
      target = row;
      name.value = row.label;
      description.value = row.description ?? "";
      deleting.value = command === "delete";
      descendants.value = deleting.value ? subtree(row).length - 1 : 0;
      visible.value = true;
    }
    function confirm() {
      if (!visible.value || !name.value.trim()) return;
      if (deleting.value) {
        if (treeCurrentKey.value && subtree(target).includes(treeCurrentKey.value)) {
          treeCurrentKey.value = undefined;
          treeView.value?.setCurrentKey(null);
        }
        treeView.value?.remove(target);
      } else {
        target.label = name.value.trim();
        target.description = description.value.trim();
      }
      visible.value = false;
    }
    return { treeView, visible, deleting, name, description, descendants, openAction, confirm, radio, tree, treeSelectionMode, treeCurrentKey, showTreeIcons, showTreeLines, expandedTreeKeys };
  },
};
</script>
