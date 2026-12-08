<template>
  <SectionCard class="hota-section--flat gallery-card-table" :title="title" :aria-label="title || '设备表格卡片'">
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
    <div v-if="showToolbar" class="gallery-card-table-toolbar"
      :class="{ 'gallery-card-table-toolbar--with-filter': $slots['advanced-filter'] }">
      <SearchInput v-model="keyword" v-model:scope="searchScope" :scopes="searchScopes"
        label="设备搜索" @search="applySearch" @clear="applySearch" />

      <div v-if="$slots['advanced-filter']" class="gallery-card-table-toolbar__filter">
        <slot name="advanced-filter" />
      </div>

      <ButtonActions v-if="multipleSelection" class="gallery-card-table-actions" role="group"
        aria-label="批量操作" size="large" :primary-action="primaryAction" :secondary-actions="secondaryActions"
        @action="applyBatchAction" />
    </div>

    <el-table ref="table" :key="multipleSelection" :data="pageRows" row-key="id"
      empty-text="未找到匹配设备" :highlight-current-row="singleSelect"
      @current-change="singleSelect && $emit('current-change', $event)"
      @selection-change="selectedRows = $event">
      <el-table-column v-if="multipleSelection" type="selection" :width="56" align="center" />
      <slot name="columns">
        <el-table-column v-for="column in deviceColumns" :key="column.key" :prop="column.key"
          :label="column.label" :min-width="column.key === 'status' ? (columnWidths.status ?? column.minWidth) : column.minWidth"
          :width="column.key === 'status' ? undefined : columnWidths[column.key]" :resizable="false">
          <template #header>
            {{ column.label }}
            <TableColumnResize :title="column.label" :min-width="column.minWidth"
              @resize="resizeColumn(column.key, $event)" />
          </template>
          <template v-if="column.key === 'name'" #default="{ row }">
            <el-link v-if="linkNames" href="#device-details" :aria-label="`查看${row.name}详情`"
              @click.prevent="$emit('name-click', row)">{{ row.name }}</el-link>
            <span v-else>{{ row.name }}</span>
          </template>
        </el-table-column>
      </slot>
      <el-table-column v-if="$slots['row-actions']" label="操作" width="96" fixed="right">
        <template #header>
          <slot name="operation-header">操作</slot>
        </template>
        <template #default="{ row }">
          <slot name="row-actions" :row="row" />
        </template>
      </el-table-column>
    </el-table>

    <template #footer>
      <el-pagination v-model:current-page="page" v-model:page-size="pageSize" class="hota-pagination"
        :total="filteredRows.length" :page-sizes="[10, 20, 30]" layout="total, ->, prev, pager, next, jumper, sizes" />
    </template>
  </SectionCard>
</template>

<script lang="ts">
import { computed, reactive, ref, watch } from "vue";
import type { PropType } from "vue";
import ButtonActions from "../button-actions/index.vue";
import SearchInput from "../search-input/index.vue";
import SectionCard from "../section-card/index.vue";
import TableColumnResize from "../table/column-resize.vue";

type DeviceRow = { id: string | number; name: string; location: string; status: string };

export default {
  name: "DeviceTableCard",
  components: { ButtonActions, SearchInput, SectionCard, TableColumnResize },
  props: {
    records: { type: Array as PropType<readonly DeviceRow[]>, required: true },
    title: String,
    showToolbar: { type: Boolean, default: true },
    selectable: { type: Boolean, default: true },
    singleSelect: Boolean,
    linkNames: Boolean,
    rowFilter: Function as PropType<(row: DeviceRow) => boolean>,
  },
  emits: ["status-change", "name-click", "current-change"],
  setup(props, { emit }) {
    const multipleSelection = computed(() => props.selectable && !props.singleSelect);
    const deviceColumns = [
      { key: "name", label: "设备名称", minWidth: 100 },
      { key: "location", label: "区域", minWidth: 100 },
      { key: "status", label: "状态", minWidth: 80 },
    ] as const;
    type DeviceColumnKey = (typeof deviceColumns)[number]["key"];
    const columnWidths = reactive<Partial<Record<DeviceColumnKey, number>>>({});
    const rows = ref(props.records.map(row => ({ ...row })));
    const selectedRows = ref<DeviceRow[]>([]);
    const table = ref<{
      clearSelection: () => void;
      columns: readonly { property?: string; realWidth?: number | null }[];
    } | null>(null);
    const page = ref(1);
    const pageSize = ref(10);
    const keyword = ref("");
    const searchScopes = [
      { value: "all", label: "全部" },
      { value: "name", label: "设备名称" },
      { value: "location", label: "区域" },
    ] as const;
    type SearchScope = typeof searchScopes[number]["value"];
    const searchScope = ref<SearchScope>("all");
    const search = ref({ keyword: "", scope: searchScope.value });

    const filteredRows = computed(() => {
      const { keyword, scope } = search.value;
      const matchingRows = props.rowFilter ? rows.value.filter(props.rowFilter) : rows.value;
      if (!keyword) return matchingRows;
      return matchingRows.filter(row => {
        const fields = scope === "all" ? [row.name, row.location] : [row[scope]];
        return fields.some(field => field.toLowerCase().includes(keyword));
      });
    });

    const pageRows = computed(() => {
      const start = (page.value - 1) * pageSize.value;
      return filteredRows.value.slice(start, start + pageSize.value);
    });

    const actionStatuses = { online: "在线", maintenance: "维护中" };
    const actionsDisabled = computed(() => selectedRows.value.length === 0);
    const primaryAction = computed(() => ({
      id: "online", label: "设为在线", disabled: actionsDisabled.value,
    }));
    const secondaryActions = computed(() => [
      { id: "maintenance", label: "设为维护中", disabled: actionsDisabled.value },
    ]);

    watch(multipleSelection, () => {
      selectedRows.value = [];
    });

    watch(() => props.records, records => {
      rows.value = records.map(row => ({ ...row }));
      page.value = 1;
      selectedRows.value = [];
      table.value?.clearSelection();
    });

    watch(() => props.rowFilter, () => {
      page.value = 1;
      selectedRows.value = [];
      table.value?.clearSelection();
    });

    function resizeColumn(key: DeviceColumnKey, width: number) {
      // Pin the other business columns at their rendered widths. Status fills the remaining space.
      for (const { property, realWidth } of table.value?.columns ?? []) {
        const column = deviceColumns.find(item => item.key === property);
        if (column && column.key !== "status" && columnWidths[column.key] === undefined && realWidth != null && realWidth > 0) {
          columnWidths[column.key] = realWidth;
        }
      }
      columnWidths[key] = width;
    }

    function applySearch() {
      search.value = { keyword: keyword.value.trim().toLowerCase(), scope: searchScope.value };
      page.value = 1;
    }

    function applyBatchAction(action: keyof typeof actionStatuses) {
      const status = actionStatuses[action];
      const ids = selectedRows.value.map(row => row.id);
      for (const row of selectedRows.value) {
        row.status = status;
      }
      table.value?.clearSelection();
      emit("status-change", { ids, status });
    }

    return {
      table, selectedRows, page, pageSize, keyword, searchScopes, searchScope, filteredRows, pageRows,
      multipleSelection, deviceColumns, columnWidths, resizeColumn, primaryAction, secondaryActions, applySearch, applyBatchAction,
    };
  },
};
</script>

<style>
.gallery-card-table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-block-end: var(--spacing-4);
}

.gallery-card-table-toolbar--with-filter {
  align-items: flex-start;
  justify-content: flex-start;
  row-gap: 0;
}

.gallery-card-table-toolbar__filter,
.gallery-card-table-toolbar__filter > .hota-advanced-filter {
  display: contents;
}

.gallery-card-table-toolbar__filter > .hota-advanced-filter > :is(.hota-advanced-filter__panel, .hota-advanced-filter__summary) {
  order: 1;
  flex: 0 0 100%;
  min-inline-size: 0;
}

.gallery-card-table-toolbar > form {
  width: min(100%, 320px);
}

.gallery-card-table--compact-search .gallery-card-table-toolbar > form {
  width: min(100%, 280px);
}

.hota-section.gallery-card-table {
  row-gap: var(--spacing-2);
}

.gallery-card-table > .hota-section__header + .hota-section__body {
  margin-block-start: var(--spacing-2);
}

.gallery-card-table-actions {
  margin-inline-start: auto;
}
</style>
