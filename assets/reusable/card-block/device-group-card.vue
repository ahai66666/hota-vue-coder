<template>
  <TitledCard title="所有分组">
    <template #actions>
      <HotaButton size="large" class="hota-icon-button" text aria-label="新建" title="新建"
        @click="$emit('create', activeType)">
        <Icon name="plus" size="1rem" aria-hidden="true" />
      </HotaButton>
    </template>
    <div class="hota-device-group-card">
      <div class="hota-device-group-card__filters">
        <SearchInput v-model="keyword" placeholder="搜索分组" label="搜索分组"
          @search="appliedKeyword = $event" @clear="appliedKeyword = ''" />
        <HotaDropdown trigger="click" placement="bottom-end" @command="region = $event">
          <HotaButton size="large" class="hota-icon-button" aria-label="按区域筛选分组"
            :title="region ? '当前区域：' + region : '按区域筛选分组'">
            <Icon name="funnel" size="1rem" aria-hidden="true" />
          </HotaButton>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item v-for="option in regionOptions" :key="option.value" :command="option.value"
                :aria-current="region === option.value ? 'true' : undefined">
                <span>{{ option.label }}</span>
                <Icon v-if="region === option.value" class="hota-device-group-card__filter-check"
                  name="check" size="1rem" aria-hidden="true" />
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </HotaDropdown>
      </div>
      <HotaTabs v-model="activeType" tab-position="top">
        <el-tab-pane v-for="tab in groupTypes" :key="tab.id" :label="tab.label" :name="tab.id" lazy>
          <HotaTree v-if="activeType === tab.id" :key="treeKey" :data="visibleGroups"
            :model-value="selectedId" default-expand-all :editable="editable"
            :aria-label="tab.label" empty-text="未找到匹配分组" @node-click="$emit('select', $event)"
            @edit="$emit('edit', $event.id, activeType)" @delete="$emit('delete', $event.id, activeType)" />
        </el-tab-pane>
      </HotaTabs>
    </div>
  </TitledCard>
</template>

<script lang="ts">

import HotaButton from "../button/index.ts";
import HotaDropdown from "../dropdown/index.ts";
import HotaTabs from "../tabs/index.vue";
import HotaTree from "../tree/index.vue";
import { computed, ref } from "vue";
import type { PropType } from "vue";
import { Icon } from "../../../assets/shared/icon.js";
import SearchInput from "../search-input/index.vue";
import TitledCard from "./titled-card.vue";

type GroupType = "static" | "dynamic";
type GroupNode = { id: string; label: string; description?: string; children?: GroupNode[] };
type GroupRegion = GroupNode & { region: string };

function filterBranch(node: GroupNode, term: string): GroupNode | undefined {
  if (node.label.toLowerCase().includes(term)) return node;
  const children = node.children?.map(child => filterBranch(child, term)).filter(
    (child): child is GroupNode => child !== undefined,
  );
  return children?.length ? { ...node, children } : undefined;
}

export default {
  name: "DeviceGroupCard",
  components: { HotaButton, HotaDropdown, HotaTabs, HotaTree, Icon, SearchInput, TitledCard },
  props: {
    selectedId: String,
    editable: Boolean,
    staticGroups: { type: Array as PropType<readonly GroupRegion[]>, default: () => [] },
    dynamicGroups: { type: Array as PropType<readonly GroupRegion[]>, default: () => [] },
  },
  emits: ["create", "select", "edit", "delete"],
  setup(props) {
    const groupTypes = [
      { id: "static", label: "静态分组" },
      { id: "dynamic", label: "动态分组" },
    ];
    const activeType = ref<GroupType>("static");
    const keyword = ref("");
    const appliedKeyword = ref("");
    const region = ref("");
    const regionOptions = computed(() => {
      const regions = new Set([...props.staticGroups, ...props.dynamicGroups].map(group => group.region));
      return [
        { label: "全部区域", value: "" },
        ...Array.from(regions, value => ({ label: value, value })),
      ];
    });
    const term = computed(() => appliedKeyword.value.trim().toLowerCase());
    const treeKey = computed(() => JSON.stringify([activeType.value, region.value, term.value]));
    const visibleGroups = computed(() => {
      const groups = activeType.value === "static" ? props.staticGroups : props.dynamicGroups;
      return groups.filter(group => !region.value || group.region === region.value)
        .map(group => filterBranch(group, term.value))
        .filter((group): group is GroupNode => group !== undefined);
    });
    return { groupTypes, activeType, keyword, appliedKeyword, region, regionOptions, treeKey, visibleGroups };
  },
};
</script>

<style>
.hota-device-group-card {
  display: grid;
  gap: var(--spacing-4);
  min-inline-size: 0;
}

.hota-device-group-card__filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--spacing-2);
}

.hota-device-group-card__filter-check {
  margin-inline-start: var(--spacing-2);
}
</style>
