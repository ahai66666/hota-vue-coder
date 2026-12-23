<template>
  <SectionCard ref="card" :embedded="embedded" class="gallery-card-table" :class="{ 'hota-section--flat': !embedded }"
    :title="title" :aria-label="title || (hotaLabels.tableCard ?? '设备表格卡片')">
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
    <div v-if="showToolbar" class="gallery-card-table-toolbar"
      :class="{ 'gallery-card-table-toolbar--with-filter': $slots['advanced-filter'] }">
      <SearchInput v-model="keyword" v-model:scope="searchScope" :scopes="searchScopes"
        :label="searchLabel ?? hotaLabels.tableSearch ?? '设备搜索'" @search="applySearch" @clear="clearSearch" />

      <div v-if="$slots['advanced-filter']" class="gallery-card-table-toolbar__filter">
        <slot name="advanced-filter" :fields="filterFields" />
      </div>

      <slot v-if="$slots['toolbar-actions']" name="toolbar-actions" :selected="selectedRows" />
      <div v-else-if="multipleSelection && secondaryActions.length" class="gallery-card-table-actions">
        <ButtonActions role="group" :aria-busy="batchPending"
          :aria-label="hotaLabels.batchActions ?? '批量操作'" size="large" :secondary-actions="secondaryActions"
          @action="applyBatchAction" />
      </div>
    </div>

    <HotaDataTable ref="table" :hide-column-settings="hideColumnSettings" :key="multipleSelection" :data="pageRows" :columns="tableColumns" :preference-key="preferenceKey" @sort-change="changeSort" row-key="id"
      :leading="multipleSelection ? 'selection' : undefined"
      :empty-text="emptyText ?? hotaLabels.noData ?? '未找到匹配设备'" :highlight-current-row="singleSelect"
      @current-change="singleSelect && $emit('current-change', $event)"
      @selection-change="selectedRows = $event">
      <template v-if="$slots.columns" #columns><slot name="columns" /></template>
      <template #cell="{ row, field }">
        <slot name="cell" :row="row" :field="field">
          <el-link v-if="field.key === 'name' && linkNames" href="#device-details"
            :aria-label="hotaLabels.viewDetail ? hotaLabels.viewDetail(row.name) : `查看${row.name}详情`"
            @click.prevent="$emit('name-click', row)">{{ row.name }}</el-link>
          <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
        </slot>
      </template>
      <template v-if="$slots['operation-header']" #operation-header><slot name="operation-header" /></template>
      <template v-if="$slots['row-actions']" #row-actions="{ row }"><slot name="row-actions" :row="row" /></template>
    </HotaDataTable>

    <template #footer>
      <HotaPagination v-model:current-page="page" :page-size="pageSize" @update:page-size="choosePageSize"
        :total="totalRows" :selected-count="multipleSelection ? selectedRows.length : 0">
        <template v-if="$slots['selection-summary']" #selection-summary="scope">
          <slot name="selection-summary" v-bind="scope" />
        </template>
      </HotaPagination>
    </template>
  </SectionCard>
</template>

<script lang="ts">

import { computed, inject, ref, watch, onMounted, onBeforeUnmount } from "vue";
import type { PropType } from "vue";
import ButtonActions from "../button-actions/index.vue";
import SearchInput from "../search-input/index.vue";
import SectionCard from "../section-card/index.vue";
import HotaPagination from "../pagination/index.vue";
import HotaDataTable from "../table/index.vue";

type BatchAction = { id: string; label: string; disabled?: boolean };

type DeviceColumn = {
  key: string; title: string; minWidth?: number; width?: number;
  filterable?: boolean; searchable?: boolean; sortable?: boolean;
  resizable?: boolean; configurable?: boolean;
};
type Filters = Record<string, readonly (string | number)[] | null>;
type Sort = { prop: string; order: "ascending" | "descending" | null };

type DeviceRow = { id: string | number; name: string; location: string; status: string; [key: string]: unknown };

export default {
  name: "DeviceTableCard",
  components: { HotaPagination, ButtonActions, SearchInput, SectionCard, HotaDataTable },
  props: {
    embedded: Boolean,
    hideColumnSettings: Boolean,
    emptyText: String,
    searchLabel: String,
    total: Number,
    filterOptions: Object,
    formatOption: Function,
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
    filters: { type: Object as PropType<Filters>, default: () => ({}) },
    batchPending: Boolean,
    preferenceKey: String,
    initialQuery: Object as PropType<{ keyword?: string; scope?: string; page?: number; pageSize?: number }>,
    batchActions: Array as PropType<readonly BatchAction[]>,
    rowFilter: Function as PropType<(row: DeviceRow) => boolean>,
  },
  emits: ["selection-change", "query-change", "status-change", "batch-action", "name-click", "current-change"],
  setup(props, { emit }) {
    const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
    const multipleSelection = computed(() => props.selectable && !props.singleSelect);
    const rows = ref(props.records.map(row => ({ ...row })));
    const selectedRows = ref<DeviceRow[]>([]);
    watch(selectedRows, value => emit("selection-change", value));
    const table = ref<{ clearSelection: () => void } | null>(null);
    const initial = props.initialQuery;
    const requestedPage = initial?.page ?? 1;
    const requestedSize = initial?.pageSize ?? 10;
    const page = ref(Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1);
    const pageSize = ref([10, 20, 30].includes(requestedSize) ? requestedSize : 10);
    const card = ref<{ $el: HTMLElement } | null>(null);
    let automatic = initial?.pageSize == null && requestedPage === 1;
    function choosePageSize(size: number) {
      automatic = false;
      pageSize.value = size;
    }

    // Measure in page coordinates so scrolling and the extra rows on a 20-row page
    // cannot change the decision. A tabbed table includes its outer card padding.
    function fitPage() {
      const root = card.value?.$el;
      if (!automatic || page.value !== 1 || !root?.offsetHeight) return;
      const outer = root.closest<HTMLElement>(".hota-tabbed-device-table-card") ?? root;
      const viewport = outer.closest<HTMLElement>(".hota-first-level-page__main, main");
      const bounds = outer.getBoundingClientRect();
      let last = true;
      for (let node: HTMLElement | null = outer; node && node !== viewport && node !== document.body; node = node.parentElement) {
        for (let next = node.nextElementSibling; next; next = next.nextElementSibling) {
          const rect = next.getBoundingClientRect();
          if (rect.height && rect.bottom > bounds.bottom && !["absolute", "fixed"].includes(getComputedStyle(next).position)) {
            last = false;
            break;
          }
        }
        if (!last) break;
      }
      const rows = root.querySelectorAll(".el-table__body tbody > tr.el-table__row");
      if (rows.length < 10) return;
      const extra = rows[rows.length - 1].getBoundingClientRect().bottom - rows[9].getBoundingClientRect().bottom;
      const local = viewport && ["auto", "scroll"].includes(getComputedStyle(viewport).overflowY);
      const bottom = local ? viewport.getBoundingClientRect().top + viewport.clientHeight - viewport.scrollTop
        : window.innerHeight - window.scrollY;
      pageSize.value = last && bottom - bounds.bottom + extra > 200 ? 20 : 10;
    }
    let observer: ResizeObserver | undefined;
    let frame = 0;
    function scheduleFit() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fitPage);
    }
    onMounted(() => {
      if (!automatic || !card.value) return;
      const root = card.value.$el;
      observer = new ResizeObserver(scheduleFit);
      observer.observe(root);
      const viewport = root.closest(".hota-first-level-page__main, main");
      if (viewport) observer.observe(viewport);
      window.addEventListener("resize", scheduleFit);
    });

    onBeforeUnmount(() => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", scheduleFit);
    });
    const keyword = ref(initial?.keyword ?? "");
    const sort = ref<Sort>({ prop: "", order: null });
    const tableColumns = computed(() => props.columns.map(column =>
      column.sortable ? { ...column, sortable: "custom" as const } : column));
    function changeSort({ prop, order }: Sort) {
      sort.value = { prop, order };
    }
    const filterFields = computed(() => props.columns.filter(c => c.filterable).map(({ key, title }) => {
      if (props.filterOptions?.[key]) return {id:key,label:title,options:props.filterOptions[key]};
      const values = new Set<string | number>();
      for (const row of rows.value) {
        const value = row[key];
        if (typeof value === "number" || (typeof value === "string" && value !== "")) values.add(value);
      }
      return { id: key, label: title, options: [...values].map(value => ({ label: props.formatOption?.(key,value) ?? String(value), value })) };
    }));
    const searchScopes = computed(() => [
      { value: "all", label: hotaLabels.all ?? "全部" },
      ...props.columns.filter(column => column.key !== "all" && column.searchable !== false)
        .map(column => ({ value: column.key, label: column.title })),
    ]);
    const searchScope = ref(searchScopes.value.find(s => s.value === initial?.scope)?.value ?? "all");
    const search = ref({ keyword: keyword.value.trim(), scope: searchScope.value });
    watch(searchScopes, scopes => {
      if (!scopes.some(s => s.value === searchScope.value)) searchScope.value = "all";
      if (!scopes.some(s => s.value === search.value.scope)) search.value = { ...search.value, scope: "all" };
    });
    const remote = computed(() => props.total != null);
    watch([sort, pageSize, () => props.filters], resetPage, {deep:true});
    watch([search, page, pageSize, sort, () => props.filters], () => {
      emit("query-change", { ...search.value, page: page.value, pageSize: pageSize.value, sort: {...sort.value}, filters: {...props.filters} });
    }, {deep:true, flush:"post", immediate:remote.value});
    const filteredRows = computed(() => {
      if (remote.value) return rows.value;
      const { keyword, scope } = search.value;
      const fields = scope === "all" ? searchScopes.value.slice(1).map(s => s.value) : [scope];
      const active = props.columns.filter(c => c.filterable && props.filters[c.key]?.length);
      const term = keyword.toLowerCase();
      const result = rows.value.filter(row => {
        if (props.rowFilter && !props.rowFilter(row)) return false;
        if (!active.every(c => props.filters[c.key]?.includes(row[c.key] as string | number))) return false;
        return !term || fields.some(field => {
          const value = row[field];
          return (typeof value === "string" || typeof value === "number") &&
            String(value).toLowerCase().includes(term);
        });
      });
      const { prop, order } = sort.value;
      if (order) {
        const collator = new Intl.Collator(undefined, { numeric: true });
        result.sort((a, b) => {
          const x = a[prop], y = b[prop];
          const diff = typeof x === "number" && typeof y === "number" ? x - y
            : collator.compare(String(x ?? ""), String(y ?? ""));
          return order === "ascending" ? diff : -diff;
        });
      }
      return result;
    });

    const totalRows = computed(() => props.total ?? filteredRows.value.length);
    const pageRows = computed(() => {
      if (remote.value) return rows.value;
      const start = (page.value - 1) * pageSize.value;
      return filteredRows.value.slice(start, start + pageSize.value);
    });

    const actionStatuses = { online: "在线", maintenance: "维护中" };
    const defaultBatchActions: BatchAction[] = [
      { id: "maintenance", label: "设为维护中" },
      { id: "online", label: "设为在线" },
    ];
    const secondaryActions = computed(() => (props.batchActions ?? (remote.value ? [] : defaultBatchActions)).map(action => ({
      ...action, disabled: props.batchPending || action.disabled || selectedRows.value.length === 0,
    })));

    watch(() => props.records, records => {
      rows.value = records.map(row => ({ ...row }));
    });

    // A stable rowFilter can read reactive criteria without changing identity.
    let awaitingRecords = props.records.length === 0 && page.value > 1;
    watch([filteredRows, pageSize], () => {
      if (!remote.value && !awaitingRecords) resetPage();
      if (props.records.length) awaitingRecords = false;
    });
    watch(totalRows, total => {
      page.value = Math.min(page.value, Math.max(1, Math.ceil(total / pageSize.value)));
    }, { immediate: true });
    watch([page, multipleSelection], clearSelection);

    function resetPage() {
      page.value = 1;
      clearSelection();
    }

    function clearSelection() {
      selectedRows.value = [];
      table.value?.clearSelection();
    }

    function applySearch() {
      search.value = { keyword: keyword.value.trim(), scope: searchScope.value };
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
      hotaLabels, card, choosePageSize, table, tableColumns, filterFields, changeSort, selectedRows, page, pageSize, keyword, searchScopes, searchScope, totalRows, pageRows,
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

.hota-embedded-content.gallery-card-table,
.hota-section.gallery-card-table {
  container: hota-table-card / inline-size;
  row-gap: var(--spacing-2);
}

.gallery-card-table > .hota-section__header + .hota-section__body {
  margin-block-start: var(--spacing-2);
}

.gallery-card-table-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  max-inline-size: 100%;
  margin-inline-start: auto;
}
@container hota-table-card (width < 44rem) {
  .gallery-card-table-actions {
    flex-basis: 100%;
    margin-block-start: var(--spacing-2);
  }
  .gallery-card-table-toolbar > form {
    flex: 1 1 12rem;
    min-inline-size: 0;
  }
}
</style>
