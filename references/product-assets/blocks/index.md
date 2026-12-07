# Block 区块

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Button Actions · 按钮组](button-actions.json) | 适用于弹窗、表单等需要 1 至 4 个操作的区域。 | [打开](http://127.0.0.1:4173/#blocks/button-actions) |
| [Header · 页头](header-block.json) | 左侧品牌标识与右侧账号管理。 | [打开](http://127.0.0.1:4173/#blocks/header-block) |
| [Aside · 侧栏](aside-block.json) | 带底部收起与展开按钮的侧栏导航。 | [打开](http://127.0.0.1:4173/#blocks/aside-block) |
| [Card · 卡片](card-block.json) | 复用设备信息、设备说明、表格、图表和步骤条卡片，设备表格可带页签。 | [打开](http://127.0.0.1:4173/#blocks/card-block) · [有标题](http://127.0.0.1:4173/#blocks/card-block/titled) · [无标题](http://127.0.0.1:4173/#blocks/card-block/untitled) |
| [设备表格](device-table-card.json) | 用于在卡片里展示一组设备，可配置搜索、分页、单选、多选、操作列和高级筛选。需要顶部页签时使用带页签的设备表格。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/device-table-card) |
| [设备表格 · 带页签](tabbed-device-table-card.json) | 用于在同一张设备表格卡片顶部按设备分组切换数据，默认逐行单选。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/tabbed-device-table-card) |
| [设备说明](device-description-card.json) | 用于展示设备名称、描述和可选的只读字段组；可提供设备列表、查看详情等操作。 | [打开](http://127.0.0.1:4173/#blocks/card-block/untitled/device-description-card) |
| [Card Group · 卡片组合](card-group.json) | 用卡片页签切换内容卡片或表格数据，也可组合设备分组布局。 | [打开](http://127.0.0.1:4173/#blocks/card-group) |
| [内容卡片页签](card-content-tabs.json) | 点击上方卡片切换下方的内容卡片。 | [打开](http://127.0.0.1:4173/#blocks/card-group/card-content-tabs) |
| [设备统计页签](device-statistic-tabs.json) | 适用于用多张统计卡片作为页签，按设备状态切换表格。 | [打开](http://127.0.0.1:4173/#blocks/card-group/device-statistic-tabs) |
| [设备分组](device-group-columns.json) | 适用于左侧选择分组，右侧联动展示组内设备说明和设备表格。 | [打开](http://127.0.0.1:4173/#blocks/card-group/device-group-columns) |
| [Form Block · 表单组合](form-block.json) | 适用于 2、3、4 或更多字段的可编辑与只读表单。 | [打开](http://127.0.0.1:4173/#blocks/form-block) |
| [Device Detail Drawer · 抽屉场景 · 设备详情](device-detail-drawer.json) | 从设备名称链接打开抽屉，查看只读的设备信息。 | [打开](http://127.0.0.1:4173/#blocks/device-detail-drawer) |

## 卡片组合

图表卡、所有分组、设备信息和步骤条的完整规则见 [Card Block 组合示例](card-block-composition.md)。

使用 [基础与布局](../basic/index.md) 中的 Section Card（`section-card`）提供容器、标题栏、正文和可选页脚。结构和间距由 Section Card 定义，标题、副标题和右上操作按场景选用。

当相同的信息顺序、组件组合和操作方式需要在多个页面复用时，将组合登记为 Block。比如，指标卡片在正文放主指标和变化信息，图表卡片在正文放图表和图例，卡片标题与右上操作继续使用 Section Card 的对应位置。单页专有的内容可以直接在页面中用 Section Card 装配。
