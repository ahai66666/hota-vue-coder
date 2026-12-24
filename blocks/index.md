# Block 区块

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Button Actions · 按钮组](button-actions.json) | 一个区域需要排列 1 至 4 个同一任务的操作，例如保存与取消、确认删除，或选中表格行后批量处理。 | [打开](http://127.0.0.1:4173/#blocks/button-actions) |
| [Header · 页头](header-block.json) | 应用级页头需要统一展示品牌与账号入口，并在页面切换时保留。 | [打开](http://127.0.0.1:4173/#blocks/header-block) |
| [Aside · 侧栏](aside-block.json) | 应用有常驻侧栏并允许折叠导航，例如在设备管理与运维报表之间往返。 | [打开](http://127.0.0.1:4173/#blocks/aside-block) |
| [Card · 卡片](card-block.json) | 需要单张设备信息、说明、表格、图表或步骤条卡片，并希望沿用现有字段排列和操作区。 | [打开](http://127.0.0.1:4173/#blocks/card-block) · [有标题](http://127.0.0.1:4173/#blocks/card-block/titled) · [无标题](http://127.0.0.1:4173/#blocks/card-block/untitled) |
| [Table Skeleton · 表格骨架屏](table-skeleton.json) | 统计卡切换或首次查询时保留表头和工具栏，表格原位扫光占位，数据分三批淡入。 | [打开](http://127.0.0.1:4173/#blocks/table-skeleton) |
| [设备表格](device-table-card.json) | 页面工作集中在一张设备或同类实体列表，包含关键词、条件筛选、翻页、勾选或批量操作。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/device-table-card) |
| [设备表格 · 带页签](tabbed-device-table-card.json) | 以文字页签作为卡片标题区，切换同一结构表格的互斥分类视图，例如全部、待处理、已完成。每个分类沿用相同列结构。 | [打开](http://127.0.0.1:4173/#blocks/card-block/titled/tabbed-device-table-card) |
| [设备说明](device-description-card.json) | 已知当前设备，需要展示名称、概要及可展开的只读信息，例如在详情页顶部查看设备说明。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/device-description-card) |
| [Card Group · 卡片组合](card-group.json) | 多个区块要联动同一批业务数据。例如顶部「全部」及各类型的计数卡片筛选下方同一张表格，或左侧分组树联动右侧说明和列表。 | [打开](http://127.0.0.1:4173/#blocks/card-group) |
| [设备统计卡片](device-statistic-card.json) | 设备首页或概览并列展示只读的设备总数及各状态数量。 | [打开](http://127.0.0.1:4173/#blocks/card-block/titled/device-statistic-card) |
| [无标题统计卡片](untitled-statistic-card.json) | 在无标题卡片里独立展示一个只读指标，使用图标、数值和指标名称。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/untitled-statistic-card) |
| [设备统计页签](device-statistic-tabs.json) | 同一张表格有多种分类，且用户先看数量再钻取。顶部一张「全部」卡片和每类一张数量卡片，下方复用同一张表格。 | [打开](http://127.0.0.1:4173/#blocks/card-group/device-statistic-tabs) |
| [设备分组](device-group-columns.json) | 用户先从左树选持久分组，再查看组内说明和设备列表，也适用于按规则计算成员的动态分组。 | [打开](http://127.0.0.1:4173/#blocks/card-group/device-group-columns) |
| [Form Block · 表单组合](form-block.json) | 一组同一对象的字段需要一起编辑或只读展示，例如设备基本信息、一个配置区段。 | [打开](http://127.0.0.1:4173/#blocks/form-block) |
| [Device Detail Drawer · 抽屉场景 · 设备详情](device-detail-drawer.json) | 用户在列表、分组或页签里临时查看单条设备的基本信息、分组或日志，并需要回到原列表继续操作。 | [打开](http://127.0.0.1:4173/#blocks/device-detail-drawer) |

## 卡片组合

图表卡、所有分组、设备信息和步骤条的完整规则见 [Card Block 组合示例](card-block-composition.md)。

使用 [基础与布局](../components/basic/index.md) 中的 Section Card（`section-card`）提供容器、标题栏、正文和可选页脚。结构和间距由 Section Card 定义，标题、副标题和右上操作按场景选用。

当相同的信息顺序、组件组合和操作方式需要在多个页面复用时，将组合登记为 Block。比如，指标卡片在正文放主指标和变化信息，图表卡片在正文放图表和图例，卡片标题与右上操作继续使用 Section Card 的对应位置。单页专有的内容可以直接在页面中用 Section Card 装配。
