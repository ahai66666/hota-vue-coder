# HOTA Pattern 选型索引

[组件](components_index.md) · [Block](blocks_index.md) · [Pattern](patterns_index.md) · [设计规范](design-language.md)

根据用途选中一项，按需读取对应 JSON。交付路径用 query-assets 的 entry 和 copy-assets 的 FILES，保留 HOTA 资产 ID。

## Pattern · 页面骨架与流程

独立详情页归入二级或三级 Pattern。首卡使用[无标题卡片二 · 设备说明](../blocks/device-description-card.json)，下方按业务主题组合有标题的表格、图表或其他 Block，也可使用以文字页签为标题区的[带页签设备表格](../blocks/tabbed-device-table-card.json)。一级页面用于主导航直达的首页和列表页。

| 用途 | 单项说明 |
| --- | --- |
| 用于从应用主导航直接进入的首页或列表页，例如设备概览、运维报表和设备列表。页面共用品牌页头、常驻侧栏和独立的主内容滚动区。 | [一级页面 · First-level Page](../patterns/first-level-page.json) |
| 从模块首页进入一个独立子页面，例如设备概览打开设备列表。用两级面包屑保留返回入口，正文装配该页的业务 Block。 | [二级页面 · Second-level Page](../patterns/second-level-page.json) |
| 从二级页面进入可独立访问的记录详情。用三级面包屑返回上级页面，并通过路由中的记录 ID 恢复刷新前的详情。 | [三级页面 · Third-level Page](../patterns/third-level-page.json) |
| 用户必须按顺序分阶段填写并校验，末步确认提交，例如依次填写设备信息、网络参数和确认配置。填写和确认步骤使用有标题的 Block 卡片，完成结果使用无标题卡片。只展示阶段时用 Steps。 | [分步式任务 · Step-by-step Task](../patterns/step-task.json) |
| 在列表中打开某条记录的详情，关闭后继续在原页筛选、翻页或操作。 | [抽屉式页面 · Drawer Page](../patterns/drawer-page.json) |
