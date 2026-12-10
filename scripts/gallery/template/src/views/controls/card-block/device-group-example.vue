<template>
  <DeviceGroupCard :static-groups="staticGroups" :dynamic-groups="dynamicGroups"
    :selected-id="selectedId" @create="openGroupEditor" @select="$emit('select', $event)" />
  <el-dialog v-model="groupEditorOpen" :title="groupType === 'static' ? '新建静态分组' : '新建动态分组'"
    width="min(400px, 90vw)">
    <div class="gallery-stack">
      <el-input v-model="groupName" placeholder="请输入分组名称" aria-label="分组名称" />
      <el-select v-model="groupRegion" aria-label="所属区域">
        <el-option v-for="region in groupRegions" :key="region" :label="region" :value="region" />
      </el-select>
      <el-select v-if="groupType === 'dynamic'" v-model="groupRule" placeholder="请选择匹配规则" aria-label="动态分组规则">
        <el-option v-for="rule in groupRules" :key="rule.id" :label="rule.label" :value="rule.id" />
      </el-select>
    </div>
    <template #footer>
      <ButtonActions size="large"
        :primary-action="{ id: 'save', label: '创建', disabled: !canCreateGroup }"
        :secondary-actions="[{ id: 'cancel', label: '取消' }]"
        @action="handleGroupEditorAction" />
    </template>
  </el-dialog>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import { groupRules } from "../../../api/group-devices.ts";
import type { GroupRule } from "../../../api/group-devices.ts";
import ButtonActions from "../../../components/button-actions/index.vue";
import DeviceGroupCard from "../../../components/card-block/device-group-card.vue";

export default {
  name: "GalleryDeviceGroupExample",
  components: { ButtonActions, DeviceGroupCard },
  props: { selectedId: String },
  emits: ["select"],
  setup(_props, { emit }) {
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
    const dynamicGroups = ref(makeGroups("dynamic", [["在线交换机"], ["待升级设备"], ["最近 7 天活跃"]]));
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
      return !!name && !!parent && !parent.children.some(child => child.label === name) &&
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
        const parent = groupParent.value;
        if (!canCreateGroup.value || !parent) return;
        const group = {
          id: parent.id + "-" + parent.children.length,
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
      staticGroups, dynamicGroups, groupRegions, groupType, groupName, groupRegion, groupRule, groupRules,
      groupEditorOpen, canCreateGroup, openGroupEditor, handleGroupEditorAction,
    };
  },
};
</script>
