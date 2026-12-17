<template>
  <section class="gallery-box gallery-stack" data-component="tree">
    <div class="gallery-row">
      <el-radio-group v-model="treeSelectionMode" aria-label="树节点选择方式">
        <HotaRadio value="single">直接点击单选</HotaRadio>
        <HotaRadio value="radio">带单选框</HotaRadio>
        <HotaRadio value="multiple">多选</HotaRadio>
      </el-radio-group>
      <HotaSwitch v-model="showTreeIcons" aria-label="显示节点图标" />
      <span>显示节点图标</span>
      <HotaSwitch v-model="showTreeLines" aria-label="显示层级连线" />
      <span>显示层级连线</span>
    </div>
    <HotaTree ref="treeView" v-model="treeCurrentKey" :data="tree" :default-expanded-keys="expandedTreeKeys"
      :selection-mode="treeSelectionMode" :show-icon="showTreeIcons" :show-line="showTreeLines" editable
      @edit="openAction($event, 'edit')" @delete="openAction($event, 'delete')" />
    <HotaDialog v-model="visible" :title="deleting ? '删除节点' : '编辑节点'" :status="deleting ? 'error' : undefined"
      :primary-action="deleting ? { id: 'delete', label: '删除', type: 'danger' } : { id: 'save', label: '保存', disabled: !name.trim() }"
      @action="$event === 'cancel' ? (visible = false) : confirm()">
      <p v-if="deleting">确定删除「{{ name }}」{{ descendants ? '及其下属的 ' + descendants + ' 个节点' : '' }}？删除后无法恢复。</p>
      <HotaForm v-else label-position="top" @submit.prevent="confirm">
        <el-form-item label="名称" required :error="name.trim() ? '' : '请输入节点名称'">
          <HotaInput v-model="name" maxlength="64" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="描述">
          <HotaInput v-model="description" type="textarea" :rows="3" maxlength="200" show-word-limit placeholder="请输入描述" />
        </el-form-item>
      </HotaForm>
    </HotaDialog>
  </section>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaSwitch from "../../../components/switch/index.ts";
import HotaInput from "../../../components/input/index.ts";
import HotaRadio from "../../../components/radio/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { ref } from "vue";
import HotaTree from "../../../components/tree/index.vue";

type TreeRow = { id: string; label: string; description?: string; children?: TreeRow[] };

export default {
  name: "GalleryTreeSample",
  components: { HotaForm, HotaSwitch, HotaInput, HotaRadio, HotaDialog, HotaTree },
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
