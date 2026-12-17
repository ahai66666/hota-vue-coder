<template>
  <DeviceGroupCard editable @edit="editGroup" @delete="deleteGroup" :static-groups="staticGroups" :dynamic-groups="dynamicGroups"
    :selected-id="selectedId" @create="openGroupEditor" @select="$emit('select', $event)" />
  <HotaDialog v-model="actionOpen" :title="deleting ? '删除分组' : '编辑分组'"
    :status="deleting ? 'error' : undefined"
    :primary-action="deleting ? { id: 'delete', label: '删除', type: 'danger' } : { id: 'save', label: '保存', disabled: !!nameError }"
    @action="$event === 'cancel' ? (actionOpen = false) : saveAction()">
    <p v-if="deleting">确定删除「{{ draftName }}」{{ childCount ? '及其下属的 ' + childCount + ' 个子分组' : '' }}？设备将保留，分组删除后无法恢复。</p>
    <HotaForm v-else label-position="top" @submit.prevent="saveAction">
      <el-form-item label="分组名称" required :error="nameError">
        <HotaInput v-model="draftName" maxlength="64" placeholder="请输入分组名称" />
      </el-form-item>
      <el-form-item label="描述">
        <HotaInput v-model="draftDescription" type="textarea" :rows="3" maxlength="200" show-word-limit placeholder="请输入描述" />
      </el-form-item>
    </HotaForm>
  </HotaDialog>
  <HotaDialog v-model="groupEditorOpen" :title="groupType === 'static' ? '新建静态分组' : '新建动态分组'"
    :primary-action="{ id: 'save', label: '创建', disabled: !canCreateGroup }"
    @action="handleGroupEditorAction">
    <div class="gallery-stack">
      <HotaInput v-model="groupName" placeholder="请输入分组名称" aria-label="分组名称" />
      <HotaSelect v-model="groupRegion" aria-label="所属区域">
        <el-option v-for="region in groupRegions" :key="region" :label="region" :value="region" />
      </HotaSelect>
      <HotaSelect v-if="groupType === 'dynamic'" v-model="groupRule" placeholder="请选择匹配规则" aria-label="动态分组规则">
        <el-option v-for="rule in groupRules" :key="rule.id" :label="rule.label" :value="rule.id" />
      </HotaSelect>
    </div>
  </HotaDialog>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaSelect from "../../../components/select/index.vue";
import HotaInput from "../../../components/input/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { computed, onMounted, ref } from "vue";
import { groupRules } from "../../../api/group-devices.ts";
import type { GroupRule } from "../../../api/group-devices.ts";
import DeviceGroupCard from "../../../components/card-block/device-group-card.vue";

export default {
  name: "GalleryDeviceGroupExample",
  components: { HotaForm, HotaSelect, HotaInput, HotaDialog, DeviceGroupCard },
  props: { selectedId: String },
  emits: ["select", "static-groups"],
  setup(props, { emit }) {
    const groupRegions = ["台北机房", "新竹机房", "高雄机房"];
    type GroupType = "static" | "dynamic";
    function makeGroups(type: GroupType, names: string[][]) {
      return groupRegions.map((region, index) => ({
        id: type + "-" + index,
        label: region,
        region,
        children: names[index].map((label, childIndex) => ({
          id: type + "-" + index + "-" + childIndex,
          label,
          region,
          rule: type === "dynamic" ? groupRules[index].id : undefined,
        })),
      }));
    }
    const staticGroups = ref(makeGroups("static", [["核心网络", "接入网络"], ["办公网络"], ["机房监控"]]));
    onMounted(() => emit("static-groups", staticGroups.value));
    const dynamicGroups = ref(makeGroups("dynamic", [["在线交换机"], ["待升级设备"], ["最近 7 天活跃"]]));
    let nextId = 0;
    type Group = { id: string; label: string; region: string; description?: string; children?: Group[]; rule?: GroupRule };
    const actionOpen = ref(false);
    const deleting = ref(false);
    const draftName = ref("");
    const draftDescription = ref("");
    const childCount = ref(0);
    const target = ref<Group>();
    const siblings = ref<Group[]>([]);
    let parentGroup: Group | undefined;
    const nameError = computed(() => {
      const name = draftName.value.trim();
      if (!name) return "请输入分组名称";
      return siblings.value.some(item => item.id !== target.value?.id && item.label === name) ? "同级分组名称已存在" : "";
    });
    function openAction(id: string, type: GroupType, remove: boolean) {
      // Resolve the full branch by ID, even when search shows only some children.
      const roots = type === "static" ? staticGroups.value : dynamicGroups.value;
      parentGroup = roots.find(root => root.children.some(item => item.id === id));
      siblings.value = parentGroup?.children ?? roots;
      const item = siblings.value.find(group => group.id === id);
      if (!item) return;
      target.value = item;
      draftName.value = item.label;
      draftDescription.value = item.description ?? "";
      childCount.value = item.children?.length ?? 0;
      deleting.value = remove;
      actionOpen.value = true;
    }
    function saveAction() {
      const item = target.value;
      if (!item || !actionOpen.value) return;
      if (deleting.value) {
        const index = siblings.value.findIndex(group => group.id === item.id);
        if (index < 0) return;
        siblings.value.splice(index, 1);
        if (props.selectedId === item.id || item.children?.some(child => child.id === props.selectedId)) {
          emit("select", parentGroup ?? siblings.value[0] ?? { id: "", label: "暂无分组", region: "" });
        }
      } else {
        if (nameError.value) return;
        item.label = draftName.value.trim();
        item.description = draftDescription.value.trim();
        if (props.selectedId === item.id) emit("select", item);
      }
      actionOpen.value = false;
    }
    const groupEditorOpen = ref(false);
    const groupType = ref<GroupType>("static");
    const groupName = ref("");
    const groupRule = ref<GroupRule>();
    const groupRegion = ref(groupRegions[0]);
    const groupParent = computed(() => {
      const groups = groupType.value === "static" ? staticGroups.value : dynamicGroups.value;
      return groups.find(group => group.region === groupRegion.value);
    });
    const canCreateGroup = computed(() => {
      const name = groupName.value.trim();
      const parent = groupParent.value;
      return !!name && !parent?.children.some(child => child.label === name) &&
        (groupType.value === "static" || !!groupRule.value);
    });
    function openGroupEditor(type: GroupType) {
      groupType.value = type;
      groupName.value = "";
      groupRule.value = undefined;
      groupRegion.value = groupRegions[0];
      groupEditorOpen.value = true;
    }
    function handleGroupEditorAction(action: string) {
      if (action === "save") {
        if (!canCreateGroup.value) return;
        const groups = groupType.value === "static" ? staticGroups.value : dynamicGroups.value;
        if (!groupParent.value) {
          groups.push({ id: groupType.value + "-region-" + nextId++, label: groupRegion.value, region: groupRegion.value, children: [] });
        }
        const parent = groupParent.value!;
        const group = {
          id: parent.id + "-new-" + nextId++,
          label: groupName.value.trim(),
          region: parent.region,
          rule: groupType.value === "dynamic" ? groupRule.value : undefined,
        };
        parent.children.push(group);
        emit("select", group);
      }
      groupEditorOpen.value = false;
    }
    return {
      actionOpen, deleting, draftName, draftDescription, nameError, childCount, saveAction,
      editGroup: (id: string, type: GroupType) => openAction(id, type, false),
      deleteGroup: (id: string, type: GroupType) => openAction(id, type, true),
      staticGroups, dynamicGroups, groupRegions, groupType, groupName, groupRegion, groupRule, groupRules,
      groupEditorOpen, canCreateGroup, openGroupEditor, handleGroupEditorAction,
    };
  },
};
</script>
