<template>
  <section class="hota-query" :aria-label="title">
    <header class="hota-query__header"><h2>{{ title }}</h2><slot name="actions" /></header>
    <form class="hota-query__filters" @submit.prevent="$emit('search', keyword)">
      <div class="hota-query__fields"><slot name="filters">
        <el-input :model-value="keyword" :aria-label="searchLabel" :placeholder="searchLabel" clearable @update:model-value="$emit('update:keyword', $event)" />
      </slot></div>
      <el-button type="primary" native-type="submit" :loading="loading">查询</el-button>
      <el-button native-type="button" @click="$emit('reset')">重置</el-button>
    </form>
    <ContentState v-if="error" state="error" :message="error" action-label="重试" @action="$emit('retry')" />
    <el-table v-loading="loading" :data="rows" :row-key="rowKey" class="hota-query__table" @row-dblclick="$emit('open', $event)">
      <el-table-column v-for="column in columns" :key="column.prop" :prop="column.prop" :label="column.label" :min-width="column.minWidth || 140">
        <template #default="{ row }"><slot name="cell" :row="row" :column="column">{{ row[column.prop] }}</slot></template>
      </el-table-column>
      <el-table-column v-if="showOpen" label="操作" width="88"><template #default="{ row }"><button type="button" class="hota-query__link" @click="$emit('open', row)">详情</button></template></el-table-column>
      <template #empty><ContentState :state="loading ? 'loading' : keyword ? 'filtered' : 'empty'" /></template>
    </el-table>
    <footer v-if="total > 0" class="hota-query__footer"><el-pagination :current-page="page" :page-size="pageSize" :total="total" :page-sizes="[10,20,50]" layout="total, sizes, prev, pager, next" @update:current-page="$emit('page-change', { page: $event, pageSize })" @update:page-size="$emit('page-change', { page: 1, pageSize: $event })" /></footer>
  </section>
</template>
<script lang="ts">
import ContentState from "../../components/content-state/index.vue";
export default {
  name: "QueryTable",
  components: { ContentState },
  props: { title: { type: String, default: "查询结果" }, keyword: { type: String, default: "" }, searchLabel: { type: String, default: "输入关键词" }, rows: { type: Array, default: () => [] }, columns: { type: Array, required: true }, total: { type: Number, default: 0 }, page: { type: Number, default: 1 }, pageSize: { type: Number, default: 10 }, rowKey: { type: String, default: "id" }, loading: { type: Boolean, default: false }, error: { type: String, default: "" }, showOpen: { type: Boolean, default: true } },
  emits: ["search","reset","retry","open","page-change","update:keyword"],
};
</script>
<style>
.hota-query { min-width: 0; background: var(--surface-container-highest); border-radius: var(--radius-container); box-shadow: var(--shadow-card); padding: var(--spacing-inset); }
.hota-query__header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--spacing-gutter); margin-bottom: var(--spacing-gutter); }
.hota-query__header h2 { margin: 0; font: var(--font-headline-4); }
.hota-query__filters { display: flex; flex-wrap: wrap; gap: var(--spacing-inline); margin-bottom: var(--spacing-gutter); align-items: center; }
.hota-query__fields { flex: 1 1 20rem; min-width: 0; max-width: 42rem; display: grid; grid-template-columns: repeat(auto-fit,minmax(min(12rem,100%),1fr)); gap: var(--spacing-inline); }
.hota-query__table { width: 100%; }
.hota-query__footer { display: flex; justify-content: flex-end; overflow: auto; margin-top: var(--spacing-gutter); }
.hota-query__link { border: none; background: transparent; color: var(--interactive-link); font: inherit; cursor: pointer; padding: var(--spacing-1); }
@media (max-width: 767px) { .hota-query__fields { flex-basis: 100%; max-width: none; } }
</style>
