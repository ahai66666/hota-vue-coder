# HOTA Block 选型索引

[组件](components_index.md) · [Block](blocks_index.md) · [Pattern](patterns_index.md) · [设计规范](design-language.md)

根据用途选中一项，按需读取对应 JSON。交付路径用 query-assets 的 entry 和 copy-assets 的 FILES，保留 HOTA 资产 ID。

## Block · 组合区块

| 用途 | 单项说明 |
| --- | --- |
| 应用有常驻侧栏并允许折叠导航，例如在设备管理与运维报表之间往返。 | [侧栏 · Aside](../blocks/aside-block.json) |
| 一个区域需要排列 1 至 4 个同一任务的操作，例如保存与取消、确认删除，或选中表格行后批量处理。 | [按钮组 · Button Actions](../blocks/button-actions.json) |
| 需要单张设备信息、说明、表格、图表或步骤条卡片，并希望沿用现有字段排列和操作区。 | [卡片 · Card](../blocks/card-block.json) |
| 多个区块要联动同一批业务数据。例如顶部「全部」及各类型的计数卡片筛选下方同一张表格，或左侧分组树联动右侧说明和列表。 | [卡片组合 · Card Group](../blocks/card-group.json) |
| 已知当前设备，需要展示名称、概要及可展开的只读信息，例如在详情页顶部查看设备说明。 | [设备说明 · Device Description Card](../blocks/device-description-card.json) |
| 用户在列表、分组或页签里临时查看单条设备的基本信息、分组或日志，并需要回到原列表继续操作。 | [抽屉场景 · 设备详情 · Device Detail Drawer](../blocks/device-detail-drawer.json) |
| 用户先从左树选持久分组，再查看组内说明和设备列表，也适用于按规则计算成员的动态分组。 | [设备分组 · Device Group](../blocks/device-group-columns.json) |
| 在无标题卡片里展示一个只读指标，例如列表页的在线设备数量，使用图标、数值和指标名称。 | [无标题统计卡片](../blocks/untitled-statistic-card.json) |
| 并列展示设备总数及各状态的只读数量，每项使用标准彩色设备图标、数值、单位和标签。 | [设备统计卡片 · Device Statistic Card](../blocks/device-statistic-card.json) |
| 同一张表格有多种分类，且用户先看数量再钻取。顶部一张「全部」卡片和每类一张数量卡片，下方复用同一张表格。 | [设备统计页签 · Device Statistic Tabs](../blocks/device-statistic-tabs.json) |
| 统计卡切换或首次查询时保留表头和工具栏，表格原位扫光占位，数据分三批淡入。 | [表格骨架屏 · Table Skeleton](../blocks/table-skeleton.json) |
| 页面工作集中在一张设备或同类实体列表，包含关键词、条件筛选、翻页、勾选或批量操作。 | [设备表格 · Device Table Card](../blocks/device-table-card.json) |
| 一组同一对象的字段需要一起编辑或只读展示，例如设备基本信息、一个配置区段。 | [表单组合 · Form Block](../blocks/form-block.json) |
| 应用级页头需要统一展示品牌与账号入口，并在页面切换时保留。 | [页头 · Header](../blocks/header-block.json) |
| 以文字页签作为卡片标题区，切换同一结构表格的互斥分类视图，例如全部、待处理、已完成。每个分类沿用相同列结构。 | [设备表格 · 带页签 · Tabbed Device Table Card](../blocks/tabbed-device-table-card.json) |

