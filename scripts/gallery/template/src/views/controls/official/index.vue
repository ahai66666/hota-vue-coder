<template>
  <div class="gallery-stack">
    <section v-if="component === 'container'" class="gallery-box gallery-stack" data-component="container">
      <div v-for="layout in layoutExamples" :key="layout.label" class="gallery-stack">
        <h2>{{ layout.label }}</h2>
        <el-container class="official-layout">
          <el-header>页头 · Header</el-header>
          <el-container class="official-layout__body">
            <el-aside v-if="layout.hasSidebar">侧栏 · Aside</el-aside>
            <el-container direction="vertical">
              <el-main>内容区 · Main</el-main>
              <el-footer>页脚 · Footer</el-footer>
            </el-container>
          </el-container>
        </el-container>
      </div>
    </section>
    <section v-if="component === 'grid'" class="gallery-box gallery-stack hota-grid-content" data-component="grid">
      <el-row v-for="spans in gridExamples" :key="spans.join('-')" class="hota-grid-row">
        <el-col v-for="(span, index) in spans" :key="index" :span="span">
          <div class="official-cell">占 {{ span }} 份</div>
        </el-col>
      </el-row>
      <div class="gallery-stack">
        <h2>带左侧导航</h2>
        <p class="gallery-note">先留出固定导航宽度，右侧内容区再按 24 栅格分配。这里展示 12 + 12。</p>
        <div class="official-grid-shell">
          <el-container class="official-layout">
            <el-aside>左侧导航</el-aside>
            <el-main class="hota-grid-content">
              <el-row class="hota-grid-row">
                <el-col :span="12"><div class="official-cell">占 12 份</div></el-col>
                <el-col :span="12"><div class="official-cell">占 12 份</div></el-col>
              </el-row>
            </el-main>
          </el-container>
        </div>
      </div>
    </section>
    <section v-if="component === 'icon'" class="gallery-box gallery-stack" data-component="icon">
      <div class="gallery-row"><el-icon :size="18"><Icon name="circle-check" size="1.125rem" /></el-icon><el-icon :size="24"><Icon name="search" size="1.5rem" /></el-icon><el-icon :size="32"><Icon name="settings" size="2rem" /></el-icon></div>
    </section>
    <section v-if="component === 'link'" class="gallery-box gallery-stack" data-component="link">
      <div class="gallery-row" role="group" aria-label="纯文字链接">
        <el-link href="#controls/link" @click.prevent="status = '已触发链接'">文字链接</el-link>
        <el-link disabled>文字链接（禁用）</el-link>
      </div>
      <div class="gallery-row" role="group" aria-label="带右箭头的链接">
        <el-link class="hota-link-with-arrow" href="#controls/link" @click.prevent="status = '已触发带图标的链接'">
          <span>带右箭头的链接</span>
          <Icon name="chevron-right" size="1rem" aria-hidden="true" />
        </el-link>
        <el-link class="hota-link-with-arrow" disabled>
          <span>带右箭头的链接（禁用）</span>
          <Icon name="chevron-right" size="1rem" aria-hidden="true" />
        </el-link>
      </div>
      <p v-if="status" class="gallery-note" aria-live="polite">{{ status }}</p>
    </section>
    <section v-if="component === 'text'" class="gallery-box gallery-stack" data-component="text">
      <el-text tag="h2" class="hota-text-page-title">页面级标题</el-text>
      <el-text tag="h3" class="hota-text-heading">标题文本</el-text>
      <el-text>普通文本</el-text>
      <el-text type="info" class="hota-text-description">说明文字</el-text>
      <el-text type="danger">错误提示文字</el-text>
    </section>
    <section v-if="component === 'space'" class="gallery-box gallery-stack" data-component="space">
      <section>
        <h2>横排 · 工具栏操作</h2>
        <el-space wrap style="gap: var(--spacing-inline)">
          <el-button @click="status = '已点击编辑'">编辑</el-button>
          <el-button @click="status = '已点击复制'">复制</el-button>
          <el-button @click="status = '已点击导出'">导出</el-button>
        </el-space>
        <p v-if="status" class="gallery-note" aria-live="polite">{{ status }}</p>
      </section>
      <section>
        <h2>竖排 · 设备状态</h2>
        <el-space direction="vertical" alignment="flex-start" style="gap: var(--spacing-2)">
          <el-tag type="success">网关运行正常</el-tag>
          <el-tag type="warning">交换机待检查</el-tag>
        </el-space>
      </section>
    </section>
    <section v-if="component === 'splitter'" class="gallery-box gallery-stack" data-component="splitter">
      <el-splitter style="height:144px"><el-splitter-panel size="40%"><div class="official-cell">左侧</div></el-splitter-panel><el-splitter-panel><div class="official-cell">右侧</div></el-splitter-panel></el-splitter>
    </section>
    <section v-if="component === 'config-provider'" class="gallery-box gallery-stack" data-component="config-provider">
      <el-config-provider size="small">
        <div class="gallery-row">
          <el-button type="primary">主要按钮</el-button>
          <el-button>次要按钮</el-button>
        </div>
      </el-config-provider>
    </section>
    <section v-if="component === 'autocomplete'" class="gallery-box gallery-stack" data-component="autocomplete">
      <el-autocomplete v-model="form.name" :fetch-suggestions="suggest" placeholder="输入「网关」试试" clearable /><p class="gallery-note">当前内容：{{ form.name }}</p>
    </section>
    <section v-if="component === 'cascader-panel'" class="gallery-box gallery-stack" data-component="cascader-panel">
      <section class="gallery-stack" aria-labelledby="cascader-panel-single">
        <h2 id="cascader-panel-single">单选</h2>
        <div class="official-scroll">
          <el-cascader-panel v-model="region" :options="regions" />
        </div>
        <code v-if="region.length">{{ region.join(' / ') }}</code>
      </section>
      <section class="gallery-stack" aria-labelledby="cascader-panel-multiple">
        <h2 id="cascader-panel-multiple">多选</h2>
        <div class="official-scroll">
          <el-cascader-panel v-model="multipleRegions" :options="regions" :props="multipleCascaderProps" />
        </div>
        <code v-if="multipleRegions.length">{{ multipleRegions.map(path => path.join(' / ')).join('，') }}</code>
      </section>
    </section>
    <section v-if="component === 'date-panel'" class="gallery-box gallery-stack" data-component="date-panel">
      <div class="official-scroll"><el-date-picker-panel v-model="date" /></div>
    </section>
    <section v-if="component === 'form'" class="gallery-box gallery-stack" data-component="form">
      <section v-for="example in formExamples" :key="example.position" :aria-labelledby="'form-' + example.position">
        <h2 :id="'form-' + example.position">{{ example.title }}</h2>
        <el-form :ref="instance => setFormRef(example.position, instance)" :model="example.values"
          :rules="rules" :label-position="example.position"
          :label-width="example.position === 'left' ? 'var(--size_level40)' : undefined"
          @submit.prevent="submitForm(example)">
          <el-form-item label="设备名称" prop="name">
            <el-input v-model="example.values.name" placeholder="输入设备名称" clearable />
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input v-model="example.values.remark" placeholder="选填" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit">校验表单</el-button>
          </el-form-item>
        </el-form>
        <p v-if="example.passed" class="gallery-note" role="status">表单校验通过</p>
      </section>
    </section>
    <section v-if="component === 'mention'" class="gallery-box gallery-stack" data-component="mention">
      <el-mention v-model="mention" :options="people" type="textarea" placeholder="输入 @ 选择成员" />
    </section>
    <section v-if="component === 'transfer'" class="gallery-box gallery-stack" data-component="transfer">
      <section class="gallery-stack" aria-labelledby="transfer-basic">
        <h2 id="transfer-basic">基本用法</h2>
        <div class="official-scroll">
          <el-transfer v-model="transfer" :data="transferData" :titles="['可选设备', '已选设备']" />
        </div>
      </section>
      <section class="gallery-stack" aria-labelledby="transfer-filterable">
        <h2 id="transfer-filterable">带搜索的穿梭框</h2>
        <div class="official-scroll">
          <el-transfer
            v-model="filterableTransfer"
            :data="filterableTransferData"
            :titles="['可选设备', '已选设备']"
            filterable
            filter-placeholder="搜索设备名称"
          />
        </div>
      </section>
    </section>
    <section v-if="component === 'upload'" class="gallery-box gallery-stack" data-component="upload">
      <section class="gallery-stack" aria-labelledby="upload-button">
        <h2 id="upload-button">按钮上传</h2>
        <el-upload v-model:file-list="fileList" :auto-upload="false" :limit="3">
          <el-button size="large">选择本地文件</el-button>
        </el-upload>
      </section>
      <section class="gallery-stack" aria-labelledby="upload-dropzone">
        <h2 id="upload-dropzone">拖拽上传</h2>
        <el-upload
          v-model:file-list="dropFiles"
          class="hota-upload-dropzone"
          drag
          multiple
          accept=".pdf,.png,.jpg,.jpeg"
          :auto-upload="false"
          :on-change="validateDropFile"
        >
          <div class="hota-upload-illustration" aria-hidden="true">
            <Icon name="file-up" size="var(--size_level14)" />
          </div>
          <p class="hota-upload-title">将文件拖入此处或点击导入</p>
          <p class="hota-upload-description">支持 PDF、PNG、JPG 和 JPEG，可一次导入多个文件。</p>
        </el-upload>
        <p v-if="dropError" class="hota-upload-error" role="alert">{{ dropError }}</p>
      </section>
      <p class="gallery-note">预览仅显示本地文件名。</p>
    </section>
    <section v-if="component === 'avatar'" class="gallery-box gallery-stack" data-component="avatar">
      <div class="gallery-row"><el-avatar>林</el-avatar><el-avatar-group><el-avatar>周</el-avatar><el-avatar>陈</el-avatar></el-avatar-group></div>
    </section>
    <section v-if="component === 'card'" class="gallery-box gallery-stack" data-component="card">
      <el-card shadow="never"><template #header>设备概览</template><p>当前有 128 台在线设备。</p><template #footer><el-button @click="status = '已触发卡片操作'">查看详情</el-button></template></el-card><p class="gallery-note" aria-live="polite">{{ status }}</p>
    </section>
    <section v-if="component === 'image'" class="gallery-box gallery-stack" data-component="image">
      <div class="gallery-row"><el-image class="official-image" src="./assets/uploads/image.jpg" fit="cover" alt="组件示例图片" :preview-src-list="imageUrls" /><el-button @click="imageOpen = true">打开图片查看器</el-button></div><el-image-viewer v-if="imageOpen" :url-list="imageUrls" @close="imageOpen = false" />
    </section>
    <section v-if="component === 'skeleton'" class="gallery-box gallery-stack" data-component="skeleton">
      <el-skeleton :loading="skeleton" animated><template #template><el-skeleton-item variant="h3" /><el-skeleton-item variant="text" /></template><p>设备信息已加载。</p></el-skeleton><el-button @click="skeleton = !skeleton">{{ skeleton ? '显示内容' : '显示骨架屏' }}</el-button>
    </section>
    <section v-if="component === 'statistic'" class="gallery-box gallery-stack" data-component="statistic">
      <el-statistic title="在线设备" :value="128" suffix="台" />
      <el-statistic title="在线设备" :value="128" suffix="台">
        <template #prefix>
          <span class="hota-statistic-icon" aria-hidden="true">
            <Icon name="server" size="var(--size_level12)" />
          </span>
        </template>
      </el-statistic>
      <el-statistic class="hota-statistic-inline" title="在线设备" :value="128" />
      <el-countdown title="下一次刷新" :value="countdown" />
    </section>
    <section v-if="component === 'table-v2'" class="gallery-box gallery-stack" data-component="table-v2">
      <section v-for="example in virtualTableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'virtual-table-' + example.id">
        <h2 :id="'virtual-table-' + example.id">{{ example.label }}</h2>
        <div class="official-virtual">
          <el-auto-resizer>
            <template #default="{ width, height }">
              <el-table-v2 :columns="fitVirtualColumns(example, width)" :data="virtualRows" row-key="id" fixed
                :width="width" :height="height" :header-height="tableRowHeight" :row-height="tableRowHeight" />
            </template>
          </el-auto-resizer>
        </div>
      </section>
    </section>
    <section v-if="component === 'tree-v2'" class="gallery-box gallery-stack" data-component="tree-v2">
      <div class="gallery-row">
        <el-radio-group v-model="virtualTreeSelectionMode" aria-label="树节点选择方式">
          <el-radio value="single">单选</el-radio>
          <el-radio value="multiple">多选</el-radio>
        </el-radio-group>
        <el-switch v-model="showVirtualTreeIcons" aria-label="显示节点图标" />
        <span>显示节点图标</span>
        <el-switch v-model="showVirtualTreeLines" aria-label="显示层级连线" />
        <span>显示层级连线</span>
      </div>
      <el-tree-v2 :data="treeRows" :height="288" :item-size="36" :indent="24"
        :default-expanded-keys="defaultVirtualTreeKeys" :show-checkbox="virtualTreeSelectionMode === 'multiple'"
        :highlight-current="virtualTreeSelectionMode === 'single'" :expand-on-click-node="virtualTreeSelectionMode === 'multiple'"
        class="hota-selectable-tree hota-virtual-tree" :class="{ 'hota-tree-with-lines': showVirtualTreeLines }"
        @node-expand="expandedVirtualTreeKeys.add($event.id)" @node-collapse="expandedVirtualTreeKeys.delete($event.id)">
        <template #default="{ node }">
          <span v-if="showVirtualTreeLines" class="hota-tree-node-lines" aria-hidden="true" :style="{ '--hota-tree-level': node.level }">
            <span v-for="level in virtualTreeAncestorLines(node)" :key="level"
              class="hota-tree-node-lines__branch hota-tree-node-lines__continuation" :style="{ '--hota-tree-level': level }"></span>
            <span v-if="node.level > 1" class="hota-tree-node-lines__branch"
              :class="{ 'hota-tree-node-lines__branch--last': !hasFollowingVirtualSibling(node) }"></span>
            <span v-if="!node.isLeaf && expandedVirtualTreeKeys.has(node.key)" class="hota-tree-node-lines__stem"></span>
          </span>
          <span class="hota-tree-node-label">
            <Icon v-if="showVirtualTreeIcons" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
            <span>{{ node.label }}</span>
          </span>
        </template>
      </el-tree-v2>
    </section>
    <section v-if="component === 'anchor'" class="gallery-box gallery-stack" data-component="anchor">
      <div class="official-anchor-layout">
        <nav class="official-anchor-nav" aria-label="页面锚点">
          <el-anchor container="#official-anchor-scroll" select-scroll-top
            @click="event => event.preventDefault()">
            <el-anchor-link href="#official-anchor-start" title="设备概况" />
            <el-anchor-link href="#official-anchor-end" title="运行记录" />
          </el-anchor>
        </nav>
        <div id="official-anchor-scroll" class="official-scroll-window" role="region" aria-label="设备详情内容" tabindex="0">
          <section class="official-anchor-section" aria-labelledby="official-anchor-start">
            <h2 id="official-anchor-start">设备概况</h2>
            <div v-for="i in 10" :key="i" class="official-demo-line">记录 {{ i }}</div>
          </section>
          <section class="official-anchor-section" aria-labelledby="official-anchor-end">
            <h2 id="official-anchor-end">运行记录</h2>
            <div v-for="i in 8" :key="i" class="official-demo-line">历史 {{ i }}</div>
          </section>
        </div>
      </div>
    </section>
    <section v-if="component === 'page-header'" class="gallery-box gallery-stack" data-component="page-header">
      <section>
        <h2>一级页面</h2>
        <el-text tag="h3" class="hota-text-page-title">设备管理</el-text>
      </section>
      <section>
        <h2>二级页面</h2>
        <el-page-header class="hota-page-header-icon-only" title="返回" @back="status = '已触发返回'">
          <template #icon>
            <Icon name="arrow-left" size="var(--size_level10)" :stroke-width="1.5" />
          </template>
          <template #content>
            <el-text tag="h3" class="hota-text-page-title">设备详情</el-text>
          </template>
        </el-page-header>
        <p class="gallery-note" aria-live="polite">{{ status }}</p>
      </section>
    </section>
    <section v-if="component === 'alert'" class="gallery-box gallery-stack" data-component="alert">
      <el-alert title="配置已更新" type="success" show-icon :closable="false" />
      <el-alert title="检查连接状态" type="warning" show-icon />
      <el-alert title="同步失败" type="error" show-icon :closable="false" />
      <el-alert title="设备将在今晚维护" type="info" show-icon :closable="false" />
    </section>
    <section v-if="component === 'loading'" class="gallery-box gallery-stack" data-component="loading">
      <el-button @click="busy = !busy">{{ busy ? '停止加载' : '显示加载' }}</el-button><div v-loading="busy" class="official-watermark">设备连接状态</div>
    </section>
    <section v-if="component === 'popover'" class="gallery-box gallery-stack" data-component="popover">
      <section v-for="effect in popperEffects" :key="effect.value">
        <h2>{{ effect.label }}</h2>
        <div class="gallery-row">
          <el-popover
            v-for="placement in popperPlacements" :key="placement.value"
            trigger="click" :effect="effect.value" :placement="placement.value"
            width="max-content" content="已完成同步"
          >
            <template #reference><el-button>{{ placement.label }}</el-button></template>
          </el-popover>
        </div>
      </section>
    </section>
    <section v-if="component === 'tooltip'" class="gallery-box gallery-stack" data-component="tooltip">
      <section v-for="effect in popperEffects" :key="effect.value">
        <h2>{{ effect.label }}</h2>
        <div class="gallery-row">
          <el-tooltip
            v-for="placement in popperPlacements" :key="placement.value"
            :trigger="['hover', 'focus']" :effect="effect.value" :placement="placement.value"
            :offset="4" popper-class="hota-tooltip" content="复制设备名称"
          >
            <el-button>{{ placement.label }}</el-button>
          </el-tooltip>
        </div>
      </section>
    </section>
    <section v-if="component === 'tour'" class="gallery-box gallery-stack" data-component="tour">
      <el-button id="official-tour-target" @click="tour = true">开始引导</el-button><el-tour v-model="tour"><el-tour-step target="#official-tour-target" title="开始引导" description="这是一个本地引导示例。" /></el-tour>
    </section>
    <section v-if="component === 'transition'" class="gallery-box gallery-stack" data-component="transition">
      <el-button @click="expanded = !expanded">切换过渡</el-button><el-collapse-transition><div v-show="expanded" class="official-cell">折叠过渡内容</div></el-collapse-transition>
    </section>
    <section v-if="component === 'watermark'" class="gallery-box gallery-stack" data-component="watermark">
      <el-watermark content="HOTA 预览"><div class="official-watermark">带水印的内容区域</div></el-watermark>
    </section>
  </div>
</template>
<script lang="ts">
import { h, reactive, ref } from "vue";
import { ElCheckbox } from "element-plus";
import { Icon } from "../../../../assets/shared/icon.js";
import TableColumnResize from "../table-column-resize.vue";
import TableActions from "../table-actions.vue";
import TableColumnSettings from "../table-column-settings.vue";
export default {
  components: { Icon },
  props: { component:{type:String,required:true}, tableActions:{type:Array,default:() => []} },
  emits: ["table-action"],
  setup(props, { emit }) {
    const layoutExamples = [
      { label: "带侧栏（默认）", hasSidebar: true },
      { label: "无侧栏", hasSidebar: false },
    ];
    const gridExamples = [
      [8, 16],
      [12, 12],
      [16, 8],
      [8, 8, 8],
      [6, 6, 6, 6],
    ];
    const status = ref("");
    const expanded = ref(true), countdown = Date.now() + 5 * 60 * 1000;
    const popperEffects = [
      { value: "light", label: "白底黑字" },
      { value: "dark", label: "黑底白字" },
    ] as const;
    const popperPlacements = [
      { value: "top", label: "上" },
      { value: "bottom", label: "下" },
      { value: "left", label: "左" },
      { value: "right", label: "右" },
    ] as const;
    const form = reactive({name:""});
    const rules = {name:[{required:true,message:"请输入设备名称",trigger:"blur"}]};
    const formExamples = reactive([
      { position: "top", title: "上下布局（默认）", values: { name: "", remark: "" }, passed: false },
      { position: "left", title: "左右布局", values: { name: "", remark: "" }, passed: false },
    ]);
    const formRefs = new Map();
    const mention = ref(""), fileList = ref([]);
    const dropFiles = ref([]), dropError = ref("");
    function validateDropFile(file: { name: string; uid: number }) {
      if (/\.(pdf|png|jpe?g)$/i.test(file.name)) {
        dropError.value = "";
        return;
      }
      dropFiles.value = dropFiles.value.filter(item => item.uid !== file.uid);
      dropError.value = file.name + " 格式不受支持，请选择 PDF、PNG、JPG 或 JPEG 文件。";
    }
    const people = [{label:"林工",value:"林工"},{label:"周工",value:"周工"}];
    const candidates = [{value:"网关 A"},{value:"交换机 B"},{value:"接入点 C"}];
    function suggest(query: string, callback: (options: object[]) => void) {
      callback(candidates.filter(item => item.value.includes(query)));
    }
    function setFormRef(position: string, instance) {
      if (instance) formRefs.set(position, instance);
      else formRefs.delete(position);
    }
    async function submitForm(example: (typeof formExamples)[number]) {
      example.passed = false;
      const instance = formRefs.get(example.position);
      if (instance) example.passed = await instance.validate().catch(() => false);
    }
    const transfer = ref([2]), date = ref(new Date()), region = ref([]);
    const multipleRegions = ref([]);
    const multipleCascaderProps = { multiple: true };
    const transferData = ["网关 A","交换机 B","接入点 C","网关 D"].map((label,index) => ({key:index+1,label}));
    const filterableTransfer = ref(Array.from({ length: 12 }, (_, index) => index + 1));
    const filterableTransferData = Array.from({ length: 48 }, (_, index) => {
      const key = index + 1;
      return { key, label: "设备 " + String(key).padStart(2, "0") };
    });
    const regions = [{label:"北区",value:"north",children:[{label:"台北机房",value:"taipei"},{label:"新竹机房",value:"hsinchu"}]},{label:"南区",value:"south",children:[{label:"高雄机房",value:"kaohsiung"}]}];
    const imageOpen = ref(false), skeleton = ref(true);
    const imageUrls = ["./assets/uploads/image.jpg"];
    const tableRowHeight = typeof window === "undefined"
      ? 40
      : Number.parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--size_level20")) || 40;
    const virtualRows = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: "设备 " + (i + 1),
      location: ["台北机房", "新竹机房", "高雄机房"][i % 3],
      status: i % 3 ? "在线" : "待检查",
    }));
    type VirtualRow = (typeof virtualRows)[number];
    const selectedIds = reactive(new Set<number>());
    const virtualColumns = [
      { key: "name", dataKey: "name", title: "设备名称", width: 135, grow: true },
      { key: "location", dataKey: "location", title: "区域", width: 130, grow: true },
      { key: "status", dataKey: "status", title: "状态", width: 110, grow: true },
    ];
    function actionColumn(actionCount: number, columns, hidden: Set<string>) {
      return {
        key: "actions", title: "操作", width: 112, fixed: "right" as const,
        headerCellRenderer: () => h(TableColumnSettings, {
          columns,
          hidden,
          onMove: (key: string, index: number) => {
            const from = columns.findIndex(column => column.key === key);
            if (from !== index) columns.splice(index, 0, ...columns.splice(from, 1));
          },
          onToggle: (key: string, visible: boolean) => {
            if (visible) hidden.delete(key);
            else hidden.add(key);
          },
        }),
        cellRenderer: ({ rowData }: { rowData: VirtualRow }) => h(TableActions, {
          actions: props.tableActions.slice(0, actionCount),
          onAction: (action: string) => emit("table-action", rowData, action),
        }),
      };
    }
    const indexColumn = {
      key: "index", title: "序号", width: 64, align: "center",
      cellRenderer: ({ rowIndex }: { rowIndex: number }) => rowIndex + 1,
    };
    const selectionColumn = {
      key: "selection", width: 56, align: "center",
      headerCellRenderer: () => h(ElCheckbox, {
        modelValue: selectedIds.size === virtualRows.length,
        indeterminate: selectedIds.size > 0 && selectedIds.size < virtualRows.length,
        ariaLabel: "全选设备",
        onChange: (checked: boolean) => {
          selectedIds.clear();
          if (checked) virtualRows.forEach(row => selectedIds.add(row.id));
        },
      }),
      cellRenderer: ({ rowData }: { rowData: VirtualRow }) => h(ElCheckbox, {
        modelValue: selectedIds.has(rowData.id),
        ariaLabel: "选择" + rowData.name,
        onChange: (checked: boolean) => {
          if (checked) selectedIds.add(rowData.id);
          else selectedIds.delete(rowData.id);
        },
      }),
    };
    const virtualTableExamples = [
      { id: "plain", label: "无辅助列", columns: virtualColumns, actionCount: 1 },
      { id: "index", label: "序号", columns: [indexColumn, ...virtualColumns], actionCount: 3 },
      { id: "selection", label: "复选框多选", columns: [selectionColumn, ...virtualColumns], actionCount: 4 },
    ].map(example => {
      const hidden = reactive(new Set<string>());
      const widths = reactive<Record<string, number>>({});
      const settings = reactive(virtualColumns.map(({ key, title }) => ({ key, title })));
      return { ...example, hidden, settings, widths, action: actionColumn(example.actionCount, settings, hidden) };
    });
    function fitVirtualColumns(example: (typeof virtualTableExamples)[number], width: number) {
      const columns = [
        ...example.columns.filter(column => ["index", "selection"].includes(column.key)),
        ...example.settings.filter(column => !example.hidden.has(column.key))
          .map(setting => example.columns.find(column => column.key === setting.key)!),
        example.action,
      ];
      const widthOf = column => example.widths[column.key] ?? column.width;
      const extra = Math.max(0, width - columns.reduce((total, column) => total + widthOf(column), 0));
      const share = extra / Math.max(1, columns.filter(column => "grow" in column && !example.widths[column.key]).length);
      return columns.map((column, index) => "grow" in column ? {
        ...column,
        width: example.widths[column.key] ?? column.width + share,
        headerCellRenderer: () => [
          h("span", { class: "el-table-v2__cell-text" }, column.title),
          index === 1 && example.id !== "plain" ? h(TableColumnResize, {
            previous: true,
            minWidth: 48,
            title: example.id === "index" ? "序号" : "复选框",
            onResize: (width: number) => { example.widths[example.id] = width; },
          }) : null,
          h(TableColumnResize, {
            title: column.title,
            onResize: (width: number) => { example.widths[column.key] = width; },
          }),
        ],
      } : { ...column, width: widthOf(column) });
    }
    const treeRows = Array.from({ length: 35 }, (_, index) => {
      const rack = "rack-" + (index + 1);
      return {
        id: rack,
        label: "机架 " + (index + 1),
        children: [
          {
            id: rack + "-core", label: "核心网络",
            children: [
              { id: rack + "-switch", label: "核心交换机" },
              { id: rack + "-gateway", label: "边界网关" },
            ],
          },
          { id: rack + "-monitoring", label: "环境监控" },
        ],
      };
    });
    const defaultVirtualTreeKeys = ["rack-1", "rack-1-core"];
    const expandedVirtualTreeKeys = reactive(new Set(defaultVirtualTreeKeys));
    const virtualTreeSelectionMode = ref("multiple");
    const showVirtualTreeIcons = ref(true);
    const showVirtualTreeLines = ref(true);
    type VirtualTreeNode = { key: string; level: number; parent?: VirtualTreeNode; children?: VirtualTreeNode[] };
    function hasFollowingVirtualSibling(node: VirtualTreeNode) {
      const siblings = node.parent?.children;
      return Boolean(siblings?.length && siblings.at(-1)?.key !== node.key);
    }
    function virtualTreeAncestorLines(node: VirtualTreeNode) {
      const levels: number[] = [];
      for (let ancestor = node.parent; ancestor && ancestor.level > 1; ancestor = ancestor.parent) {
        if (hasFollowingVirtualSibling(ancestor)) levels.push(ancestor.level);
      }
      return levels;
    }
    const busy = ref(false), tour = ref(false);
    return { layoutExamples, gridExamples, status, expanded, popperEffects, popperPlacements, countdown, form, rules, formExamples, setFormRef, submitForm, mention, fileList, dropFiles, dropError, validateDropFile, people, suggest, transfer, filterableTransfer, filterableTransferData, date, region, multipleRegions, multipleCascaderProps, transferData, regions, imageOpen, skeleton, imageUrls, tableRowHeight, virtualTableExamples, fitVirtualColumns, virtualRows, treeRows, defaultVirtualTreeKeys, expandedVirtualTreeKeys, virtualTreeSelectionMode, showVirtualTreeIcons, showVirtualTreeLines, hasFollowingVirtualSibling, virtualTreeAncestorLines, busy, tour };
  }
};
</script>
<style>
.official-cell,.official-watermark { background:var(--surface-variant); border-radius:var(--radius-action); }
.official-layout { overflow:hidden; background:var(--surface-container-lowest); border:var(--border-width-thin) solid var(--outline-variant); border-radius:var(--radius-container); }
.official-layout .el-header,.official-layout .el-footer { display:flex; align-items:center; background:var(--surface-container-highest); font:var(--font-headline-2); }
.official-layout .el-header { border-bottom:var(--border-width-thin) solid var(--divider); }
.official-layout .el-footer { border-top:var(--border-width-thin) solid var(--divider); }
.official-layout .el-aside { width:min(var(--layout-side-nav-width),40%); padding:var(--spacing-inset); background:var(--surface-container-highest); border-right:var(--border-width-thin) solid var(--divider); }
.official-layout .el-main { min-height:var(--spacing-13); }
@media(max-width:550px) {
  .official-layout__body { flex-direction:column; }
  .official-layout .el-aside { width:100%; border-right:0; border-bottom:var(--border-width-thin) solid var(--divider); }
}
.official-cell,.official-watermark { padding:var(--spacing-2); }
.gallery-box.hota-grid-content { padding-inline:var(--layout-grid-margin); }
.official-grid-shell { container-type:inline-size; }
.official-grid-shell .el-aside { width:var(--layout-side-nav-width); }
.official-grid-shell .el-main { min-width:0; background:var(--surface-container-highest); }
@container (max-width: 32rem) {
  .official-grid-shell .official-layout { flex-direction:column; }
  .official-grid-shell .el-aside { width:100%; border-right:0; border-bottom:var(--border-width-thin) solid var(--divider); }
}
.official-layout,.official-virtual { min-width:0; }
.official-scroll,.official-scroll-window { max-width:100%; overflow:auto; }
.official-image { width:7.5rem; height:5rem; border-radius:var(--radius-container); }
.official-virtual { height:12rem; }
.official-anchor-layout { display:grid; grid-template-columns:clamp(7rem,24%,12rem) minmax(0,1fr); min-width:0; }
.official-anchor-nav { border-inline-end:var(--border-width-thin) solid var(--divider); min-width:0; }
.official-scroll-window { height:20rem; min-width:0; padding-inline:var(--spacing-4); }
.official-anchor-section { min-height:100%; }
.official-anchor-section > h2 { margin:0 0 var(--spacing-2); }
.official-demo-line { padding:var(--spacing-1); }
</style>
