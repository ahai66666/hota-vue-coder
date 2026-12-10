# HOTA 代码与交互规则

## 拆分与状态
页面放在 `src/pages/<Page>/index.vue`，视图专用的子组件放在同目录 `components/`；入口负责布局与协调。筛选、列表、详情等独立区域按职责拆开。简单页允许单文件，较长文件先审视职责，不为凑层数创建空模块。重复卡片、菜单和字段用配置与循环，使用稳定业务 key。
相邻组件用 props/emits；局部跨层可用 provide/inject。实例专有草稿在组件内创建，跨页面共享才进入 context。不要把实体表单做成意外共享的模块单例。
CSS 为全局：每个组件使用独有根类及前缀（如 hota-query__*），避免 .title、.content、button 等未限定选择器。页面不覆盖 Element Plus 内部类与 --el-*；公共皮肤只在技能维护任务中变更。明确视觉需求的项目例外应局限到本项目并记录原因。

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
