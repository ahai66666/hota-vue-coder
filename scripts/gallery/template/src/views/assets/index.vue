<template>
  <section v-if="section === 'section-card'" class="gallery-section-card-preview" aria-labelledby="section-card-preview-title">
    <h2 id="section-card-preview-title">组件预览</h2>
    <div class="gallery-section-card-stage">
      <div class="gallery-section-card-example">
        <p class="gallery-note">带标题</p>
        <SectionCard data-component="section-card" title="设备概览">
          <template #actions>
            <el-link class="hota-link-with-arrow" href="#controls/table">
              <span>查看详情</span>
              <Icon name="chevron-right" size="1rem" aria-hidden="true" />
            </el-link>
          </template>
          <p>当前有 128 台在线设备。</p>
        </SectionCard>
      </div>
      <div class="gallery-section-card-example">
        <p class="gallery-note">不带标题</p>
        <SectionCard>
          <p>设备每小时自动同步一次运行状态。</p>
        </SectionCard>
      </div>
    </div>
  </section>
  <section v-if="section === 'status-tag'" data-component="status-tag" class="gallery-box"><div class="gallery-row"><StatusTag v-for="item in statuses" :key="item.tone" :text="item.label" :tone="item.tone" /></div></section>
  <section v-if="section === 'read-only-form'" data-component="read-only-form" class="gallery-box gallery-stack">
    <section>
      <h2>上下布局（默认）</h2>
      <ReadOnlyForm :fields="readOnlyFields" />
    </section>
    <section>
      <h2>左右布局</h2>
      <ReadOnlyForm :fields="readOnlyFields" label-position="left" />
    </section>
  </section>
  <section v-if="section === 'form-field'" data-component="form-field" class="gallery-box"><form class="gallery-stack" @submit.prevent="validateField"><FormField for-id="gallery-name" label="设备名称" required :error="fieldError" help="输入名称后提交"><template #default="{inputId,errorId,invalid}"><el-input :id="inputId" v-model="field" :aria-describedby="errorId" :aria-invalid="invalid" /></template></FormField><div class="gallery-row"><el-button native-type="submit">验证字段</el-button><span aria-live="polite">{{ fieldStatus }}</span></div></form></section>
  <section v-if="section === 'content-state'" data-component="content-state" class="gallery-box"><el-select v-model="state" aria-label="内容状态"><el-option v-for="item in states" :key="item.id" :label="item.label" :value="item.id" /></el-select><ContentState :state="state" :action-label="state === 'error' ? '重试' : ''" @action="state = 'empty'" /></section>
  <section v-if="section === 'icon'" class="gallery-box"><h2>HOTA 图标示例</h2><div class="gallery-row"><Icon name="search" /><Icon name="settings" /><Icon name="bell" /><Icon name="circle-check" /><Icon name="chevron-right" /><Icon name="plus" /></div></section>
  <section v-if="section === 'ip-input'" data-component="ip-input" class="gallery-box"><el-segmented v-model="addressType" :options="addresses" /><div class="gallery-scroll"><IpInput v-model="address" :type="addressType" /></div></section>
  <section v-if="section === 'chart'" data-component="chart" class="gallery-box"><Chart class="gallery-chart" :option="chartOption" /></section>
  <div v-if="section === 'blocks'" class="gallery-stack">
    <section class="gallery-box gallery-stack" data-block="button-actions">
      <h2>按钮组<span lang="en"> · Button Actions</span></h2>
      <section v-for="example in buttonActionExamples" :key="example.actions.length">
        <h3>{{ example.actions.length + 1 }} 个按钮</h3>
        <ButtonActions
          :primary-action="confirmAction"
          :secondary-actions="example.actions"
          @action="buttonActionResult = $event"
        />
      </section>
      <p v-if="buttonActionResult" class="gallery-note" role="status">已点击「{{ buttonActionLabels[buttonActionResult] }}」</p>
    </section>
  </div>
  <div v-else-if="section === 'patterns'" class="gallery-stack">
    <section class="gallery-box"><h2>左右分栏<span lang="en"> · Split Panel</span></h2><SplitPanel aside-label="模拟设备筛选"><template #aside><SectionCard title="筛选"><el-radio-group v-model="filter"><el-radio value="全部">全部</el-radio><el-radio value="在线">在线</el-radio></el-radio-group></SectionCard></template><SectionCard title="内容"><p>当前视图：{{ filter }}设备</p><p class="gallery-note">缩窄浏览器窗口可查看双栏向单列的重排。</p></SectionCard></SplitPanel></section>
    <section class="gallery-stack"><h2>查询表格<span lang="en"> · Query Table</span></h2><QueryTable v-model:keyword="query" title="设备列表" search-label="搜索设备、区域或状态" :rows="results" :columns="columns" :total="total" :page="page" :page-size="pageSize" @search="search" @reset="reset" @page-change="changePage" @open="openRecord" /></section>
    <el-drawer v-model="recordOpen" title="设备详情" size="min(360px, 90vw)"><div v-if="selected" class="gallery-stack"><p>{{ selected.name }}</p><p>{{ selected.location }}</p><p>{{ selected.status }}</p></div></el-drawer>
  </div>
</template>
<script lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { Icon } from "../../../assets/shared/icon.js";
import Chart from "../../../assets/shared/chart.js";
import IpInput from "../../../assets/shared/ip-input.js";
import SectionCard from "../../components/section-card/index.vue";
import StatusTag from "../../components/status-tag/index.vue";
import ReadOnlyForm from "../../components/read-only-form/index.vue";
import FormField from "../../components/form-field/index.vue";
import ContentState from "../../components/content-state/index.vue";
import ButtonActions from "../../components/button-actions/index.vue";
import SplitPanel from "../split-panel/index.vue";
import QueryTable from "../query-table/index.vue";
import { filterRecords } from "../../api/preview.ts";
export default {
  props: { section:String },
  components: { Icon, Chart, IpInput, SectionCard, StatusTag, ReadOnlyForm, FormField, ContentState, ButtonActions, SplitPanel, QueryTable },
  setup() {
    const confirmAction = { id: "confirm", label: "确定" };
    const cancelAction = { id: "cancel", label: "取消" };
    const previewAction = { id: "preview", label: "预览" };
    const draftAction = { id: "draft", label: "存为草稿" };
    const buttonActionExamples = [
      { actions: [cancelAction] },
      { actions: [cancelAction, previewAction] },
      { actions: [cancelAction, draftAction, previewAction] },
    ];
    const buttonActionResult = ref("");
    const buttonActionLabels = Object.fromEntries(
      [confirmAction, cancelAction, previewAction, draftAction].map(action => [action.id, action.label]),
    );
    const readOnlyFields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "address", label: "设备地址", value: "192.168.1.10" },
      { id: "warnings", label: "告警数量", value: 0 },
      { id: "remark", label: "备注", value: null },
    ];
    const field = ref(""), fieldError = ref(""), fieldStatus = ref("");
    const state = ref("empty"), addressType = ref("ipv4"), address = ref("192.168.1.1");
    const addresses = [{label:"IPv4",value:"ipv4"},{label:"IPv6",value:"ipv6"},{label:"MAC",value:"mac"}];
    const states = [{id:"initial",label:"首次使用"},{id:"loading",label:"加载中"},{id:"empty",label:"无数据"},{id:"filtered",label:"筛选无结果"},{id:"error",label:"失败"},{id:"forbidden",label:"无权限"}];
    const statuses = [{tone:"success",label:"在线"},{tone:"warning",label:"待处理"},{tone:"error",label:"异常"},{tone:"info",label:"同步中"},{tone:"neutral",label:"未知"}];
    const chartOption = { tooltip:{trigger:"axis"},grid:{left:38,right:18,top:20,bottom:32}, xAxis:{type:"category",data:["一","二","三","四","五"]}, yAxis:{type:"value"}, series:[{name:"设备",type:"bar",data:[12,18,15,24,21]}] };
    watch(addressType, type => { address.value = {ipv4:"192.168.1.1",ipv6:"2001:db8::1",mac:"00-1A-2B-3C-4D-5E"}[type]; });
    async function validateField() {
      fieldError.value = field.value.trim() ? "" : "请输入设备名称";
      fieldStatus.value = fieldError.value ? "" : "字段验证通过";
      if (fieldError.value) { await nextTick(); document.getElementById("gallery-name")?.focus(); }
    }
    const filter = ref("全部"), query = ref(""), applied = ref(""), page = ref(1), pageSize = ref(10);
    const selected = ref(null), recordOpen = ref(false);
    const columns = [{prop:"name",label:"设备名称"},{prop:"location",label:"区域"},{prop:"status",label:"状态"}];
    const matched = computed(() => filterRecords(applied.value));
    const total = computed(() => matched.value.length);
    const results = computed(() => matched.value.slice((page.value-1)*pageSize.value,page.value*pageSize.value));
    function search(value: string) { applied.value = value; page.value = 1; }
    function reset() { query.value = ""; search(""); }
    function changePage(value: {page:number,pageSize:number}) { page.value = value.page; pageSize.value = value.pageSize; }
    function openRecord(record: object) { selected.value = record; recordOpen.value = true; }
    return { buttonActionExamples, confirmAction, buttonActionResult, buttonActionLabels, readOnlyFields, field, fieldError, fieldStatus, validateField, state, states, statuses, address, addressType, addresses, chartOption, filter, query, page, pageSize, recordOpen, selected, columns, total, results, search, reset, changePage, openRecord };
  }
};
</script>

<style>
.gallery-section-card-preview > h2 {
  margin-bottom: var(--spacing-2);
  font: var(--font-headline-3);
}

.gallery-section-card-stage {
  display: grid;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  background: var(--gray-10);
  border-radius: var(--radius-container);
}

.gallery-section-card-example > p {
  margin-bottom: var(--spacing-2);
}

.dark .gallery-section-card-stage {
  background: var(--gray-80);
}
</style>
