<template>
  <SectionCard class="hota-section--flat gallery-card-table" :title="title" :aria-label="title || '设备表格卡片'">
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
    <div v-if="showToolbar" class="gallery-card-table-toolbar"
      :class="{ 'gallery-card-table-toolbar--with-filter': $slots['advanced-filter'] }">
      <SearchInput v-model="keyword" v-model:scope="searchScope" :scopes="searchScopes"
        label="设备搜索" @search="applySearch" @clear="clearSearch" />

      <div v-if="$slots['advanced-filter']" class="gallery-card-table-toolbar__filter">
        <slot name="advanced-filter" />
      </div>

      <ButtonActions v-if="multipleSelection && secondaryActions.length" class="gallery-card-table-actions" role="group"
        aria-label="批量操作" size="large" :secondary-actions="secondaryActions"
        @action="applyBatchAction" />
    </div>

    <HotaDataTable ref="table" :key="multipleSelection" :data="pageRows" :columns="columns" row-key="id"
      :leading="multipleSelection ? 'selection' : undefined" :action-width="96"
      empty-text="未找到匹配设备" :highlight-current-row="singleSelect"
      @current-change="singleSelect && $emit('current-change', $event)"
      @selection-change="selectedRows = $event">
      <template v-if="$slots.columns" #columns><slot name="columns" /></template>
      <template #cell="{ row, field }">
        <slot name="cell" :row="row" :field="field">
          <el-link v-if="field.key === 'name' && linkNames" href="#device-details" :aria-label="`查看${row.name}详情`"
            @click.prevent="$emit('name-click', row)">{{ row.name }}</el-link>
          <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
        </slot>
      </template>
      <template v-if="$slots['operation-header']" #operation-header><slot name="operation-header" /></template>
      <template v-if="$slots['row-actions']" #row-actions="{ row }"><slot name="row-actions" :row="row" /></template>
    </HotaDataTable>

    <template #footer>
      <el-pagination v-model:current-page="page" v-model:page-size="pageSize" class="hota-pagination"
        :total="filteredRows.length" :page-sizes="[10, 20, 30]" layout="total, ->, prev, pager, next, jumper, sizes" />
    </template>
  </SectionCard>
</template>

<script lang="ts">
import { computed, ref, watch } from "vue";
import type { PropType } from "vue";
import ButtonActions from "../button-actions/index.vue";
import SearchInput from "../search-input/index.vue";
import SectionCard from "../section-card/index.vue";
import HotaDataTable from "../table/index.vue";

type BatchAction = { id: string; label: string; disabled?: boolean };

type DeviceColumn = { key: string; title: string; minWidth?: number };

type DeviceRow = { id: string | number; name: string; location: string; status: string; [key: string]: unknown };

export default {
  name: "DeviceTableCard",
  components: { ButtonActions, SearchInput, SectionCard, HotaDataTable },
  props: {
    records: { type: Array as PropType<readonly DeviceRow[]>, required: true },
    columns: {
      type: Array as PropType<readonly DeviceColumn[]>,
      default: () => [
        { key: "name", title: "设备名称", minWidth: 100 },
        { key: "location", title: "区域", minWidth: 100 },
        { key: "status", title: "状态", minWidth: 80 },
      ],
    },
    title: String,
    showToolbar: { type: Boolean, default: true },
    selectable: { type: Boolean, default: true },
    singleSelect: Boolean,
    linkNames: Boolean,
    batchActions: Array as PropType<readonly BatchAction[]>,
    rowFilter: Function as PropType<(row: DeviceRow) => boolean>,
  },
  emits: ["status-change", "batch-action", "name-click", "current-change"],
  setup(props, { emit }) {
    const multipleSelection = computed(() => props.selectable && !props.singleSelect);
    const rows = ref(props.records.map(row => ({ ...row })));
    const selectedRows = ref<DeviceRow[]>([]);
    const table = ref<{ clearSelection: () => void } | null>(null);
    const page = ref(1);
    const pageSize = ref(10);
    const keyword = ref("");
    const searchScopes = computed(() => [
      { value: "all", label: "全部" },
      ...props.columns.filter(column => column.key !== "all")
        .map(column => ({ value: column.key, label: column.title })),
    ]);
    const searchScope = ref("all");
    const search = ref({ keyword: "", scope: "all" });

    const filteredRows = computed(() => {
      const { keyword, scope } = search.value;
      const matchingRows = props.rowFilter ? rows.value.filter(props.rowFilter) : rows.value;
      if (!keyword) return matchingRows;
      return matchingRows.filter(row => {
        const fields = scope === "all" ? props.columns.map(column => column.key) : [scope];
        return fields.some(field => {
          const value = row[field];
          return (typeof value === "string" || typeof value === "number") &&
            String(value).toLowerCase().includes(keyword);
        });
      });
    });

    const pageRows = computed(() => {
      const start = (page.value - 1) * pageSize.value;
      return filteredRows.value.slice(start, start + pageSize.value);
    });

    const actionStatuses = { online: "在线", maintenance: "维护中" };
    const defaultBatchActions: BatchAction[] = [
      { id: "maintenance", label: "设为维护中" },
      { id: "online", label: "设为在线" },
    ];
    const secondaryActions = computed(() => (props.batchActions ?? defaultBatchActions).map(action => ({
      ...action, disabled: action.disabled || selectedRows.value.length === 0,
    })));

    watch(multipleSelection, () => {
      selectedRows.value = [];
    });

    watch(() => props.records, records => {
      rows.value = records.map(row => ({ ...row }));
      page.value = 1;
      selectedRows.value = [];
      table.value?.clearSelection();
    });

    watch([() => props.rowFilter, pageSize], resetPage);

    function resetPage() {
      page.value = 1;
      selectedRows.value = [];
      table.value?.clearSelection();
    }

    function applySearch() {
      search.value = { keyword: keyword.value.trim().toLowerCase(), scope: searchScope.value };
      resetPage();
    }

    function clearSearch() {
      keyword.value = "";
      applySearch();
    }

    function applyBatchAction(action: string) {
      const activeAction = secondaryActions.value.find(item => item.id === action);
      if (!activeAction || activeAction.disabled) return;
      const ids = selectedRows.value.map(row => row.id);
      if (props.batchActions) {
        emit("batch-action", { action, ids });
        return;
      }
      const status = actionStatuses[action as keyof typeof actionStatuses];
      for (const row of selectedRows.value) {
        row.status = status;
      }
      table.value?.clearSelection();
      emit("status-change", { ids, status });
    }

    return {
      table, selectedRows, page, pageSize, keyword, searchScopes, searchScope, filteredRows, pageRows,
      multipleSelection, secondaryActions, applySearch, clearSearch, applyBatchAction,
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
