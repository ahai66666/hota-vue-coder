# Block 区块

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 |
| --- | --- |
| [Button Actions · 按钮组](button-actions.json) | 适用于弹窗、表单等需要 2 至 4 个操作的区域。 |
| [Header · 页头](header-block.json) | 左侧品牌标识与右侧快捷操作。 |
| [Aside · 侧栏](aside-block.json) | 带底部收起与展开按钮的侧栏导航。 |

## 卡片组合

使用 [基础与布局](../basic/index.md) 中的 Section Card（`section-card`）提供容器、标题栏、正文和可选页脚。结构和间距由 Section Card 定义，标题、副标题和右上操作按场景选用。

当相同的信息顺序、组件组合和操作方式需要在多个页面复用时，将组合登记为 Block。比如，指标卡片在正文放主指标和变化信息，图表卡片在正文放图表和图例，卡片标题与右上操作继续使用 Section Card 的对应位置。单页专有的内容可以直接在页面中用 Section Card 装配。
