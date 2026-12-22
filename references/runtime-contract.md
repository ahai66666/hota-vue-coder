# 离线运行契约

## Vue 与 TypeScript
- 新版项目从 `src/App.vue` 装配页面，标准 Vue 入口为 `src/main.js`。业务 SFC 可用 JavaScript 或 `lang="ts"`，使用 Options API 或显式 setup()。旧工程沿用根目录 app.vue。
- 一个 template、至多一个 script；支持多个纯 CSS style。禁止 script setup、scoped、Less、CSS modules 与 template/style 其他属性。
- 原生类型擦除只支持可擦除 TS（interface/type/annotation/generics/as/import type 等），不做类型检查；enum、namespace、参数属性、decorator 等不支持。
- HOTA 自有模板组件需在 components 注册；Element Plus 的 el-* 已由项目全局注册，可直接使用。仅命令式 API 才从 element-plus 显式导入。
- Vue 插槽 template 可正常嵌套。不要把块闭合标签作为脚本字符串塞进 SFC 块中。

## 模块
支持静态相对路径导入 .vue/.ts/.js/.mjs/.css，明确扩展名。导出按文件隔离，同名内容不会互相覆盖。
支持 default import、命名 import、CSS side-effect import；不支持 import * as、{a as b}、重导出、export 列表、export class、动态 import、顶层 await 和循环依赖。
命名导出用 export const 或 export function / export async function；每条 const 声明只导出一个简单名称。跨组件可变值通过稳定 ref/reactive 对象导出，不 export let/var。
SFC 仅 default export；公共函数放旁边 .ts。默认导出支持具名 function、已声明标识符、对象/数组表达式；异步默认函数请先声明再导出标识符。
这是受控模块子集，不宣称完整 ES module 语义。修改导出的引用属性/对象有效，不能依赖导出绑定重新赋值的动态同步。

外部模块白名单：
```ts
import { ref, reactive, computed, onMounted, onUnmounted } from "vue";
import { ElMessage, ElNotification } from "element-plus";
import dayjs from "dayjs";
import echarts from "echarts";
import { createI18n, useI18n } from "vue-i18n";
import zhCn from "./assets/shared/element-zh.js";
import { Icon } from "./assets/shared/icon.js";
import Chart from "./assets/shared/chart.js";
import IpInput from "./assets/shared/ip-input.js";
```
不安装未映射 npm 包，不从源目录外导入模块；图片/字体通过路径字符串引用，不 import 文件。新版项目的业务图标支持 `@element-plus/icons-vue` 命名导入。构建前运行 `fetch-icons.mjs --dir <项目>` 通过内网 IconPlus 检索鸿蒙图标库 HM Symbol 浅色版。只使用来源可确认的结果，外网、未命中或来源不明确时回退到本地 Element Plus。预览使用本地命中图标或 Element Plus，迁入正式项目时可接入缓存 SVG 或继续使用 Element Plus。

## 官方组件与兼容版本
随包运行时为 Vue 3.5 系列与 Element Plus 2.13.1。构建读取本地运行库验证版本、组件标签和导入。可用组件、服务与指令包括布局、表单、上传、穿梭框、引导和虚拟化组件。HOTA 构建对颜色选择器和颜色选择器面板报错。随包使用原版 Element Plus 运行库。使用此版本的实际 API。
HOTA 自有资产与 Element Plus 可以组合使用。基础变量桥接与已提供的组件皮肤由技能统一加载，尚无独立皮肤的控件使用官方样式与共享变量。上传示例默认不自动上传，正式页面按业务需求接入服务。

## 图标与图表
Icon 的 name 必须在项目 [HOTA 图标库](icon-library.md) 中，size 优先用设计 Token 或 rem 字符串。线性图标默认继承文字颜色，显式在线色值用六位 hex。
构建核对字面量、icon 数据和字面量分支。通过数据或表达式计算的名称必须列入项目配置 icons.include。未知或未登记 ID 构建失败；Icon src 留给经确认的非库素材，不绕过通用操作图标。
默认 icons.online=false，无需联网。本地立即渲染；显式开启在线替换时有超时和回退，在线结果只缓存于当前页面内存，不会自动固化到文件。
Chart 的 option 是标准 ECharts option，父容器明确高度。缩放、选中等需要长期保留的状态由调用方管理。实例通过 getEchartsInstance() 取回。
IpInput 支持 IPv4、完整八段 IPv6 / :: 压缩展开和 MAC 冒号/连字符输入；不支持带 zone 的 IPv6 或嵌入 IPv4，不能代替网络业务合法性校验。实例 isValid 为当前完整字符串检查结果。

## 主题与国际化
页面使用浅色主题。普通 CSS 引用 theme.css 的语义别名。组件 CSS 禁止定义 :root、覆盖全局 Token 或在业务内重写 --el-*。
默认中文。要求中英文时，初始化加 `--i18n`，生成 `src/i18n/index.js` 和两份 locale 字典。构建自动安装，词典与 Element Plus locale 共用语言状态。通过 `setLocale` 切换。
context 仅供应用共享状态使用。

## 检查范围
build 验证语法、导入导出、图标、Token 和直接引用的本地资源，记录源码/资源指纹。verify 使用真实运行库与模拟 DOM，只覆盖首屏挂载和短暂更新；不检查 CSS 实际布局和交互全路径。
package 要求当前构建、执行模拟挂载后输出实体资源包；需要发给用户的是真实目录，不是技能路径链接。
接入生产工程时使用其路由、依赖、ECharts 与图标接线、类型检查和测试。HANDOFF.md 说明共享封装的迁移边界。
