---
name: hota-vue-coder
description: 按需求、截图或 PRD 生成和修改 HOTA Vue 3 + Element Plus 页面，按需复用 HOTA Pattern、Block 和组件，交付 Vue 源码和可双击的 index.hotal.html。
metadata:
  version: "2.3.0"
---

# HOTA Vue Coder

## 设计来源

工程结构、国际化、Mock、构建、产物目录、检索机制和图标来源沿用现有工程流程。视觉规范、Token、组件、Block、Pattern 与案例仅取本 Skill 的 HOTA 资产。禁止读取或引入其他设计系统的视觉资产。主题由 scripts/theme.mjs 按原始 HOTA 顺序生成，App.vue 单点加载 hota.css。

## 按任务选型

[组件](references/components_index.md) · [Block](references/blocks_index.md) · [Pattern](references/patterns_index.md) · [设计规范](references/design-language.md) · 涉及过渡、数字更新或折叠时查[动效规范](references/motion-rules.md)

先用 patterns/ 确定页面层级和流程，再从 blocks/ 选择业务区块，最后从 components/ 补充单项交互。只打开命中项的说明与必要示例。跨层组合查[选型示例](references/selection-examples.md)。组件样式和行为遵守 [HOTA 代码与交互规则](references/code-rules.md)。

统计卡切换联动异步表格时，优先按 [table-skeleton](blocks/table-skeleton.json) 装配原位骨架屏。保留表头和工具栏，搜索、排序、翻页不重播。

## 先确认项目

已有工程沿用原路径，跳过初始化。带 hota-project.json 且没有 src/assets/themes/hota.css 的旧项目由脚本自动分派到兼容构建，沿用[旧版规则](references/legacy-workflow.md)。生产工程沿用项目工具。以下为新工程流程。脚本路径相对本 Skill 根目录。

1. 运行 node scripts/ensure-env.mjs。缺少编译依赖按 HINT 运行 setup-env，使用带 npm 的 Node。HOTA 资产转换需要 Node 22.13+。
2. 以环境提供的 artifact-folder 为父目录，缺省使用 ARTIFACT_FOLDER 或当前目录。运行 node scripts/init.mjs "<artifact-folder>" "device-console"。使用两到六段小写英文短横线名，同名自动追加 -2、-3。明确完整路径时运行 node scripts/init.mjs "<完整路径>" "device-console" --project-dir，已有路径报冲突。后续用返回的 SRC_DIR 的父目录和 PAGE。仅要求国际化时加 --i18n。
3. 阅读[代码规则](references/engineering-rules.md)中相关章节。按上方三类索引选型。截图还原查[还原说明](references/reference-reconstruction.md)。视觉以 HOTA Token、皮肤和单项规范为准。
4. 对每个业务动作运行 node scripts/query-assets.mjs "业务短语"，仅打开匹配的 JSON，说明选中资产的用途、内置能力和业务层负责的事件。先选 Pattern，再选 Block，最后补组件。装配用 node scripts/copy-assets.mjs --dir "<工程>" --assets drawer-page,device-table-card --check，确认后去掉 --check。使用具体说明 id 或 src/... 单文件路径。保留已有定制。直接控件按 Element Plus 导入，不生成纯转发文件。
5. 完成页面后，新增或变更图标时运行 node scripts/fetch-icons.mjs --dir "<工程>"。使用 @element-plus/icons-vue 的静态命名导入。内网探测 IconPlus，命中后保存 .light.svg 和 .dark.svg 到 src/assets/icons 并接线。外网不可达或未命中使用 Element Plus。保留已缓存的双主题图标。支持 --base-url 和 --timeout。品牌图片单独保留。
6. 运行 node scripts/build.mjs --dir "<工程>"。自动安全清理未修改且无引用的 starter，执行 Vue SFC（`<script setup lang="ts">`）、TypeScript、模块与导出、原生 CSS、Token、运行库版本与资源检查，并将 TS 源码编译为离线预览可用的 `preview-data.js`（`src/` 保留原始 TS 源码）。读取最后的 RESULT，修复错误后再交付实际 HTML_PATH。构建不证明浏览器运行或 `vue-tsc` 类型检查通过。交付整个目录时可用 node scripts/package.mjs --dir "<工程>"。

## 交付给研发

先选实际使用的最浅页面骨架（主导航内由业务打开抽屉用 `FirstLevelPage`，仅页面需 `drawer` 插槽时选 `DrawerPage`）。公共组件保持跨项目源码一致：禁止修改装配后的 HOTA 公共组件源码，双语由 `installI18n` 注入 `hotaLabels` 统一驱动，业务差异通过 Props、Events、Slots 传入。按业务职责拆分独立弹窗与业务区块，避免单一“上帝弹窗”承载多项无关业务。服务层负责模拟数据生成、分页筛选、统计与成员计算并返回展示模型，页面不拉取全量表做本地计算。交付前按[研发交接](references/code-rules.md#研发交接)复核一次。

## 工程组织

先按导航与独立任务列出页面、数据归属和共享区，再写代码。每个独立入口放 src/pages/{Page}/index.vue，App.vue 管理公共外壳与导航，既有工程保留 URL、历史和存储键。弹窗和页签按所属页面维护。跨页实际共用的组件放 src/components，页面专属 Block 或组件用 copy-assets.mjs --dir "<工程>" --page DeviceList --assets src/components/card-block/device-statistic.vue 装配到局部 components/，文件用小写短横线。通用依赖保留共享路径，按 FILES 导入。先规划归属，避免两处复制同一实现。

按业务拆分 api/{模块}.ts 与 api/mock/{模块}-data.ts，共享记录只维护一份，抽离复杂纯规则。双语工程在现有菜单提供切换入口，界面与枚举用成对词典（`src/i18n/locales/zh-cn.ts` 与 `en.ts`），语言变化不得修改存储值。交付前运行 node scripts/check-project.mjs --dir "<工程>"，检查页面、数据和词典，再构建并核对实际页面。

- 交付目录与 Skill 资产目录分开。单文件组件直接使用 src/components/组件名.vue，例如 AdvancedFilter.vue、HotaDialog.vue。相关子组件或多个实现需要共同维护时才建领域目录，例如 table/。保留独立 SFC，禁止将所有组件合为一个文件。使用查询输出的 entry 和装配输出的 FILES 导入，不照抄资产源路径。

- 统一技术栈与编码规范：Vue `3.5.18`、TypeScript `5.4.5`、Element Plus `2.13.1`、`@element-plus/icons-vue` `2.3.2`、`vue-i18n` `11.2.8`、ECharts `6.1.0`，样式统一使用原生 CSS + CSS Variables（不再使用 Less/Sass），兼容 `vite@^5.0.0`、`@vitejs/plugin-vue@^5.0.0`、`vue-tsc@^1.8.0`。
- 所有 Vue 组件统一使用 Composition API + `<script setup lang="ts">`：Props 用 TS `defineProps<Props>()` 与 `withDefaults`，Emits 用命名元组 `defineEmits<{ ... }>()`，禁止继续生成 Options API（`export default { data() {}, methods: {} }`）或无参数类型的数组 `defineEmits([...])`。
- 运行源码放 src/。`main.ts` 用于真实工程，`App.vue` 装配页面。`src/pages/{Page}/index.vue` 一页一目录，局部组件在同目录 `components/`，辅助文件用小写短横线 `.ts`。仅共享组件放 `src/components/`，HOTA 页面骨架在 `src/views/`。按职责拆分独立交互区，避免为单个原生控件建目录。
- 页面只通过 Promise 服务获取业务数据。单页服务放 `src/pages/{Page}/api/`，跨页服务放 `src/api/`，mock 放对应 `api/mock/`，组件不直接导入 mock。保留分页、筛选、错误和重试语义。
- 默认中文，不加切换 UI。国际化使用[按需装配](references/on-demand-toggle.md)，`src/i18n/locales/zh-cn.ts` 与 `en.ts` 使用同一 `msg.模块.分类.语义` 键，覆盖提示、校验、无障碍文案和封闭枚举。开放记录由服务提供。安装后再 `useI18n`，`ElConfigProvider` 跟随 `locale`。替换 starter 的演示词典。
- 使用 TypeScript SFC（`<script setup lang="ts">`）、`.ts`、原生 CSS（页面私有样式优先 `<style scoped>`）和字面量模块路径。保留 App 对 `src/assets/themes/hota.css` 的导入。用户素材在 `src/assets/uploads/`。离线双击预览使用 `public/library/`、固定 `index.hotal.html` 和 `build.mjs` 从同一份 TS 源码编译生成的 `preview-data.js`。不得编辑生成文件来替代源码。双击预览需要同级资源。
- Skill 自带 `preview/index.hotal.html` 和配套资源，可直接双击浏览组件、Block、Pattern 和图标库，不需启动服务。资产变更后运行 `node scripts/index-guides.mjs` 更新预览。实时展台使用 node scripts/preview-components.mjs，展台和旧工程仍用原资产。新工程装配时由脚本转换复用资产并解析真实依赖。

维护资产时，按类别更新单项 JSON、对应的分类页和 references 下的用途索引。新增或移动实现时同步 references/asset-catalog.json，保持项目 target 路径稳定。查询只读取前四个命中的完整说明。

每次维护组件、Block、Pattern、Token、图标、示例或说明后，即使只改样式或交互，也在 Skill 根目录执行 `node scripts/index-guides.mjs`。这一步重建索引并自动导出到 Skill 内的 `preview/index.hotal.html` 和 `preview/assets/`。需要其他输出位置时传 `--out <目录>`。以成功输出的 HTML_PATH 为准，失败时修复后重跑。普通业务项目生成无需执行这一步。
