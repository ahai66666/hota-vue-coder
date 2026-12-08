# HOTA 资产选型与验收

1. 在编码前列出本次任务的主要页面角色：页面结构、核心交互、关键结果状态。不要求把每个 DOM 节点纳入计划。
2. 按 [资产库](assets.md) 找候选。先判断页面任务和层级，再查 Pattern → Block → Component。按单项说明的 `when` 判断用途，按 `api` / `example` 接线，不只看图或名称。相近资产先排除错误用法：
   - 关键词或范围搜索用 Search；多字段筛选用 Advanced Filter。普通文本输入不套搜索。
   - 配置步骤要校验并提交，用 Step Task；只展示进度不套任务骨架。
   - 需要带页签设备表格时选具体变体，而不是把同属 `card-block` 的普通表格卡当成完成。
3. 区分说明 ID 和复制 ID。计划里的 `guide` 用单项说明的 `id`，复制命令用其 `assetId`；项目内置组件从 `assets/shared` 引入，Element Plus 用登记的组件或服务。不从展台示例目录导入，不把组件内部 DOM 或皮肤抄进业务页。
4. 把本次角色写进项目根目录的 `hota-asset-plan.json`，在 `in` 写实际装配它的 Vue 文件。没有适用资产才写 `customReason`，说明缺在什么场景、状态或能力；按公共 Token 做局部组合，不在业务页重造已有资产。已有页面保留未改部分的计划。

## 组合示例

```json
{
  "schemaVersion": 1,
  "items": [
    { "role": "设备总览页面骨架", "guide": "first-level-page", "in": "app.vue" },
    { "role": "统计卡片切换设备表格数据", "guide": "device-statistic-tabs", "in": "app.vue" }
  ]
}
```

这个示例只需查阅 [First-level Page](product-assets/patterns/first-level-page.json) 和 [设备统计页签](product-assets/blocks/device-statistic-tabs.json)。前者的装配 ID 为 `first-level-page`，后者的装配 ID 为 `card-group`。

```sh
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,card-group --check
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,card-group
```

从项目的 `src/views/first-level-page/index.vue` 和 `src/components/card-group/index.vue` 导入组件，将 `<CardGroup>` 放入 `<FirstLevelPage>` 的默认插槽，按单项示例在 `#tab` 中展示统计卡片，在默认插槽中给 `<DeviceTableCard>` 传入所选分类的记录。HOTA 对导入路径和实际模板引用进行检查。

执行 `build.mjs --require-asset-plan`：计划里的 Vue 文件必须在实际构建的模块中；对静态用法核对组件标签、对应的导入路径及复制登记（按具体变体的源文件，不只看复制 ID）。只有复制或导入，没有在对应模板使用，不算已复用。构建检查覆盖已声明的角色。对照任务核对是否遗漏主要页面骨架、核心业务区块或关键状态。共用同一实现的变体，还要按对应单项说明检查插槽和交互。动态场景若无法静态确认，记录限制并在浏览器跑一遍。交付说明列出实际复用项、例外和已验证状态，不把计划条目的数量称作全页复用率。
