# HOTA 资产选型与验收

本文的资产计划和 assetId 装配方式用于旧版工程。新工程使用[三类索引](assets.md)和[组合选型示例](selection-examples.md)，按单项 id 装配。

1. 在编码前列出本次任务的主要页面角色：页面结构、核心交互、关键结果状态。不要求把每个 DOM 节点纳入计划。
2. 按 [组件、Block 与 Pattern 选型索引](assets.md) 找候选。用需求里的动作及其结果定位，例如「点击统计卡片让表格变更」或「保留列表打开设备详情」。先判断作用范围：整页骨架或流程查 Pattern、独立业务区查 Block、单项交互查 Component。已有页面按受影响的范围选用。将用户的动作、处理对象和可见结果与索引的场景对齐。按单项说明的 `when` 判断用途，按 `api` / `example` 接线，不只看图或名称。相近资产先排除错误用法：
   - 关键词或范围搜索用 Search；多字段筛选用 Advanced Filter。普通文本输入不套搜索。
   - 配置步骤要校验并提交，用 Step Task；只展示进度不套任务骨架。
   - 统计区按[点击结果与标题](selection-examples.md#容易选错的场景)选择具体变体。文字页签表格使用 tabbed-device-table-card，页签已充当标题。
   - 命中 Block 后先核对单项说明的选型边界和交互接线，确认触发人、输入数据或 ID、可见结果与任务一致。
3. 区分说明 ID 和复制 ID。计划里的 `guide` 用单项说明的 `id`，复制命令用其 `assetId`；项目内置组件从 `assets/shared` 引入，Element Plus 用登记的组件或服务。不从展台示例目录导入，不把组件内部 DOM 或皮肤抄进业务页。
4. 把本次角色写进项目根目录的 `hota-asset-plan.json`，在 `in` 写实际装配它的 Vue 文件。没有适用资产才写 `customReason`，说明缺在什么场景、状态或能力；按公共 Token 做局部组合，不在业务页重造已有资产。已有页面保留未改部分的计划。

## 插槽使用边界

覆盖具名插槽前先核对默认内容。改文案、禁用、加载或绑定事件时，使用已有属性和事件。只有默认组合无法表达业务需求时才替换对应区域，并复用该区域的标准组件。

- [Dialog](../components/feedback/dialog.json) 的取消与确认由内置按钮组排列。自定义表单放正文，保留默认页脚。需要“取消、存草稿、提交”时，才在页脚接入 [Button Actions](../blocks/button-actions.json)，由业务层处理三个操作。
- DeviceTableCard 已含表格和分页器。需要自定义已选提示时使用 selection-summary，保留内置分页器。
- 带页签的设备表格已含标题区，不再用 TitledCard 重复包裹。

## 同一页面的多层资产

页面骨架、核心业务区和关键交互分别核对。业务直接引用的关键组件也写入资产计划，包括从 assets/shared 引用的内置组件。资产计划的 in 指向实际模板引用所在文件。Pattern 已在内部渲染的区块，通过其属性和插槽传数据。登记内置资产时可填实际引用该 Pattern 或 Block 的页面。装配工具沿模板中的组件引用查找，只有导入而未渲染的组件不会算作使用。

| 页面职责 | 组合方式 |
| --- | --- |
| 分步填写多个字段、逐步校验并确认 | StepTask 管理流程，FormBlock 管理编辑字段，ReadOnlyForm 展示确认数据。填写和确认步骤使用有标题的 Card Block（TitledCard），每张卡片以内容主题命名。表单和确认页使用同一份草稿。完成结果使用无标题卡片。 |
| 主导航直达的一级页面 | 首页默认使用有标题的 Block 卡片，列表页默认使用无标题的 Block 卡片。 |
| 首页进入普通子页 | 用 SecondLevelPage 和两级面包屑。列表按查询需求选择表格，只有独立详情才需要设备说明首卡。 |
| 二级或三级独立详情页 | 按面包屑层级选 SecondLevelPage 或 ThirdLevelPage。传 deviceOverview 由页面渲染首卡，默认插槽只放下方内容。此卡片规则仅适用于二级、三级独立详情页。首卡固定使用 Card Block「无标题」的卡片二 · 设备说明（DeviceInfoCard，传入 description）。下方按业务主题组合一张或多张有标题的 Block，可用普通有标题表格、带页签表格、图表卡片或表格与图表混排。带页签表格以页签栏作为标题区。 |
| 查询、翻页并临时查阅一条记录 | 用抽屉式页面（drawer-page）组合列表和抽屉。列表区用设备表格卡片或相应变体，设备详情用 Device Detail Drawer Block。关闭抽屉保留列表状态。 |

## 组合示例

```json
{
  "schemaVersion": 1,
  "items": [
    { "role": "设备总览页面骨架", "guide": "first-level-page", "in": "src/pages/DeviceConsole/index.vue" },
    { "role": "统计卡片切换设备表格数据", "guide": "device-statistic-tabs", "in": "src/pages/DeviceConsole/index.vue" },
    { "role": "当前分类的查询与分页", "guide": "device-table-card", "in": "src/pages/DeviceConsole/index.vue" }
  ]
}
```

这个示例查阅[设备表格](../blocks/device-table-card.json)、 [First-level Page](../patterns/first-level-page.json) 和 [设备统计页签](../blocks/device-statistic-tabs.json)。装配 first-level-page 和 card-group 时会带入依赖 card-block。

```sh
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,card-group --check
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,card-group
```

从项目的 `src/views/first-level-page/index.vue` 和 `src/components/card-group/index.vue` 导入组件，将 `<CardGroup>` 放入 `<FirstLevelPage>` 的默认插槽，按单项示例在 `#tab` 中展示统计卡片，在默认插槽中给 `<DeviceTableCard>` 传入所选分类的记录。HOTA 对导入路径和实际模板引用进行检查。

执行 `build.mjs --require-asset-plan`：计划里的 Vue 文件必须在实际构建的模块中；对静态用法核对组件标签、对应的导入路径及复制登记（按具体变体的源文件，不只看复制 ID）。只有复制或导入，没有在对应模板使用，不算已复用。构建检查覆盖已声明的角色。对照任务核对是否遗漏主要页面骨架、核心业务区块或关键状态。共用同一实现的变体，还要按对应单项说明检查插槽和交互。动态场景若无法静态确认，记录限制并在浏览器跑一遍。交付说明列出实际复用项、例外和已验证状态，不把计划条目的数量称作全页复用率。

## 浏览器视觉验收

对照已指定的设计稿或 HOTA 展台中对应的 Pattern 和 Block。使用实际交付入口检查桌面常用宽度和较窄宽度。重点核对页头和侧栏、图标实际尺寸、文字是否完整可读、卡片排列、间距和滚动边界。存在对照时核对默认态和关键交互态。验收结果分别记录构建、资产引用、交互与视觉，只有适用项目全部通过时才写整体通过。

## 组合交互验收

按本次实际使用的组合核对一条完整路径，记录触发项、传递的 ID 或条件、接收方与可见结果。

| 需求 | 最小验收 |
| --- | --- |
| 按统计卡片切换表格 | 点击不同分类，同源计数与对应行一致；改一条状态后，来源与目标分类的数量同步更新。 |
| 分组树联动设备列表 | 切换分组后右侧说明、列表及详情使用同一分组上下文；新建动态分组按其规则重新取数；空分组显示空状态。 |
| 独立详情路由 | 用记录 ID 直接打开并刷新实际交付入口，核对仍为同一条记录。返回列表保留原查询和页码。宿主工具栏刷新与浏览器刷新分别记录。 |
| 宽表 | 在拖动中和松手后检查只有分隔线左列变化。溢出时通过列设置隐藏再恢复同一列。 |
| 从表格打开设备详情 | 逐个打开两台不同设备，详情名称与 ID 各自对应；关闭后当前页签、筛选或分组仍在。 |
| 多条件查询和批量操作 | 关键词、筛选与总数使用同一数据口径；移除最后一个条件后恢复当前关键词结果；只有选中目标才可批量操作。 |
| 分步配置 | 当前步骤校验通过后才能继续，确认页展示同一份草稿，提交结果由调用方处理。 |
