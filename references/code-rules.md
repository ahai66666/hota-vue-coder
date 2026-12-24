# HOTA 代码与交互规则

## 拆分与状态
页面放在 `src/pages/<Page>/index.vue`，视图专用的子组件放在同目录 `components/`；入口负责布局与协调。筛选、列表、详情等独立区域按职责拆开。简单页允许单文件，较长文件先审视职责，不为凑层数创建空模块。重复卡片、菜单和字段用配置与循环，使用稳定业务 key。
所有 Vue 组件统一使用 Composition API + `<script setup lang="ts">`：Props 用 `interface Props` + `defineProps<Props>()`（需要默认值时配 `withDefaults`），Emits 用命名元组 `defineEmits<{ 'update:modelValue': [value: boolean]; confirm: [id: string] }>()`，并用 `emit()` 触发事件；避免 Options API（`export default { data() {}, methods: {} }`）和无参数类型的数组 `defineEmits([...])`。业务服务、Mock、工具与国际化配置统一使用 `.ts`，为数据结构、查询参数与返回值提供简洁明确的类型，避免滥用 `any` 或 `@ts-ignore`。
样式统一使用原生 CSS + CSS Variables（不再使用 Less/Sass）；页面私有样式优先 `<style scoped>`，公共主题与浮层样式保持合理作用域与独有前缀（如 `hota-query__*`），避免 `.title`、`.content`、`button` 等未限定选择器。页面不覆盖 Element Plus 内部类与 `--el-*`；公共皮肤只在技能维护任务中变更。
相邻组件用 props/emits；局部跨层可用 provide/inject。实例专有草稿在组件内创建，跨页面共享才进入 context。不要把实体表单做成意外共享的模块单例。

## 服务与演示数据
- 可替换业务记录、指标、图表数据通过 Promise 服务函数获取。跨页服务放 `src/api/`，单页服务放 `src/pages/<Page>/api/`，mock 放对应的 `api/mock/`，由服务消费。静态菜单、按钮和枚举映射无需假 API。
- 服务返回语义稳定，如 { list, total }。分页和筛选按同一数据集计算；改变筛选、重置、改变页大小回到第一页。
- 实际异步请求有 loading、错误及可执行重试。旧请求晚到不覆盖新结果；卸载后不继续写已销毁实例。
- 新建、修改、删除等操作有 pending 和失败反馈；演示数据标注“本地演示”。未接入动作显示实际状态，不伪装成功。
- 语言词典只收 UI 和封闭枚举；开放业务记录原样显示。

最小服务示例（按实际业务定义类型）：
```ts
import { records } from "./mock/records.ts";
interface Query { keyword: string; page: number; pageSize: number }
export async function getRecords(query: Query) {
  const filtered = records.filter(row => row.name.includes(query.keyword));
  const offset = (query.page-1)*query.pageSize;
  return { list: filtered.slice(offset, offset+query.pageSize), total: filtered.length };
}
```
页面持有请求序号：每次调用递增，只让最新序号写回；finally 中也核对序号。独立请求可以并行，有依赖时按顺序。

### 统计卡联动表格

首屏和切卡时按 [表格骨架屏](../blocks/table-skeleton.json) 装配 TableSkeleton，按当前页大小提供占位行。真实查询完成后立即交付数据，禁止为播放动画延迟请求。不要同时叠加 v-loading。保留请求序号、错误重试和空态，普通刷新不触发切卡动画。

## 表单与反馈
表单可使用 Element Plus Form/FormItem 或 HOTA 的 FormField。复用 FormField 时，forId 唯一，控件绑定插槽的 inputId / errorId / invalid，或自行补齐 label for、aria-invalid、aria-describedby。
校验应返回字段错误；提交前校验，失败聚焦第一个错误控件；执行中禁用重复提交，失败保留输入。FormField 只管理标签和消息，不替业务校验或上传。
危险确认应有明确动作和可取消入口，执行中反馈状态；仅有真实撤销能力时显示“撤销”。
区分首次使用、加载、无数据、筛选无结果、无权限、失败。局部失败不遮盖其他成功区域；重试必须连接真实函数。

## 响应式与可访问性
使用 flex/grid、min-width:0、min-height:0；窄屏收纳或重排，允许表格区域内部横向滚动，避免整页横向溢出。基础字号不跟随窗口缩小。
图表父级有明确可计算高度；弹性列用 flex:1 1 0 与 min-height:0 切断尺寸反馈。隐藏区域展开后观察尺寸变化。
图标按钮必须有可访问名称；状态同时表达文字含义。使用原生按钮/输入或可用 EP 控件，保证键盘焦点可见。Tab 切换、弹窗聚焦、关闭和返回需要真实处理。
事件、timer、请求和 Observer 随所属实例清理。切页保留草稿时才采用缓存或 v-show；不要保留无用后台任务。

## 交付自查
检查本页适用项即可：职责、重复结构、状态归属、服务/mock、交互反馈、加载与竞态、焦点与名称、字体/滚动、清理及需求还原。
不得把静态检查、模拟 DOM、浏览器和真实服务验收混为一谈。明确未做的相关验证。

## 研发交接

- **组件拆分（按职责而非数量/行数）**：保留有独立设计规范、键盘交互或复用价值的组件；仅传固定属性的薄包装直接使用底层组件（如统计卡默认选 `statistic` 并传 `variant="vertical-icon"` 与 `unit`，已有 `DeviceStatistic` 仅作兼容保留）。弹窗按业务领域或交互职责拆分独立组件（如设备操作弹窗、分组编辑弹窗、导入弹窗、选择器弹窗各自独立），禁止将多个不相关业务塞进单一“上帝弹窗”通过大 `action` 分支分发；公共提交与错误处理通过纯函数或轻量组合逻辑复用。页面骨架按实际需求选最浅一层，不引入未使用的嵌套层。
- **公共组件稳定复用**：HOTA 公共组件（`src/components/` 中由 `copy-assets.mjs` 装配的资产）保持跨项目源码一致，禁止为当前业务需求修改公共组件内部实现，也禁止在公共组件中导入页面服务、业务词典（`msg.<业务>.*`）或模拟记录。业务差异通过 Props、Events、Slots 扩展（如 `HeaderBlock` 的 `accountItems`、`SectionCard` / `DeviceTableCard` 的 `embedded`、`hideColumnSettings`、`emptyText`、`batchActions`）。双语项目通过 `installI18n` 自动注入 `hotaLabels`（对应 `msg.hota.ui.*`）驱动所有公共组件内置文案，无需修改公共组件源码；中文项目零配置沿用默认文案。业务页面与业务子组件新增图标统一使用 `@element-plus/icons-vue` 静态命名导入并运行 `fetch-icons.mjs`（外网 Element Plus / 内网 IconPlus），保持与公共组件内部图标解耦。
- **UI 与 Mock 解耦**：模拟数据生成、持久化、成员归属计算、分组树/下拉枚举提取及分页筛选留在 `api/` 或 `api/mock/`，页面和组件只消费服务返回的展示模型（如 `{ count, summary }`、`{ records, total, filterOptions }`、`{ staticTree, dynamicTree }`）。禁止在 `App.vue` 或页面组件中拉取全量表并在前端计算动态分组成员、去重下拉选项或把整库对象传入 `commit(allData, job)`。数据表格优先采用远程查询契约：传入 `:total`、`:records`、`:filter-options`，监听 `@query-change`（含 `keyword`、`scope`、`filters`、`sort`、`page`、`pageSize`）调用异步查询服务，让研发替换真实接口时无需重写表格 UI 与交互。
- **代码可读性**：保持清晰缩进与语义命名，避免压缩式单行代码、逗号连续声明、深层嵌套判断、过长模板表达式及无意义包装组件。复杂条件和动态配置（如列定义、操作按钮、弹窗标题与禁用态）提取为具名 `computed` 或独立函数；双语项目不在 `data()` 或初始化常量中固化 `t()` / `translate()`，避免切换语言失效或被迫整页重建。使用明确语义的状态码配合展示映射，不用中文展示文案做业务判断；异步切换详情或分组前先清理旧实体数据，并在有异步加载的区域按需提供加载、失败重试与空态。清理无用导入和易误导研发的演示默认值；交付或修改已有项目时，同步更新交接说明与 `src/README.md`，确保引用的服务函数与组件名与最终源码一致。
