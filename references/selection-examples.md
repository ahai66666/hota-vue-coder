# HOTA 组合选型与易混场景

[组件](components_index.md) · [Block](blocks_index.md) · [Pattern](patterns_index.md) · [设计规范](design-language.md)

交付工程中，独立组件直接命名为组件名.vue，相关多文件组件按功能分目录。下方链接用于查说明，实际导入路径以 query-assets 的 entry 及 copy-assets 的 FILES 为准。

先查[业务场景](scenarios.md)和[交互规范](interaction.md)中与当前任务相关的部分。

从需求提取「作用范围、用户动作、处理对象、可见结果」。例如「在设备列表按关键词查询，勾选行后批量删除」先匹配设备表格卡片，再按需读取搜索与确认对话框。先找命中的行，再按需阅读单项 JSON 的 `when`、`use`、`api`、`parts` 和 `example`。使用单项 id 装配。直接控件用 Element Plus，复合资产由 copy-assets 沿源码 import 选择依赖。

组件承担单项交互，Block 组合多个组件完成局部任务，Pattern 定义整页布局或流程。以 HOTA 说明确定使用场景和状态，以 Element Plus 2.13.5 的接口编写对应控件。

| 需求 | 优先读取 |
| --- | --- |
| 关键词找设备、清空搜索 | [Search](../components/forms/search-input.json) |
| 按区域、状态等多条件查询，显示已选标签 | [高级筛选](../components/forms/advanced-filter.json) |
| 查询、分页、批量备注或删除所选行 | [设备表格卡片](../blocks/device-table-card.json) |
| 以文字页签作为卡片标题区，按分类切换设备表格 | [带页签设备表格](../blocks/tabbed-device-table-card.json) |
| 首页或概览并列展示设备总数、在线、维护中、离线等只读指标 | [设备统计卡片](../blocks/device-statistic-card.json) |
| 同一张表格按多种类型筛选，顶部用「全部」及各类型数量卡片切换 | [设备统计页签](../blocks/device-statistic-tabs.json) |
| 点左侧分组树，右侧显示组内说明和设备表格 | [设备分组](../blocks/device-group-columns.json) |
| 点击设备行查看资料或日志，保留列表上下文 | [设备详情抽屉](../blocks/device-detail-drawer.json) |
| 从主导航直达首页或列表页，共用品牌页头、左侧菜单和主区滚动 | [一级页面](../patterns/first-level-page.json) |
| 分步配置，逐步校验后确认提交 | [分步式任务](../patterns/step-task.json) |
| 分步填写中的成组字段、必填标记与错误提示 | [表单组合](../blocks/form-block.json) |
| 只展示任务进度，不采集表单 | [步骤条](../components/navigation/steps.json) |

展台搜索读取各单项说明的 `keywords`、用途和 API。补充资产时，记录用户会说的业务短语，并用同类场景区分目录里的相近条目。

## 按需读取与装配

先用业务短语查询 query-assets.mjs，只打开命中单项的 JSON。每个候选说明它解决的用户任务和已包含的控件。Pattern 负责页面导航和内容区，Block 负责业务交互，Component 补足具体控件。优先选具体变体，例如 device-table-card，避免整组复制 card-block。直接使用 Element Plus 已具备的 API。新工程图标从 @element-plus/icons-vue 命名导入，忽略旧版说明中的 icons.include。

## 容易选错的场景

先看点击结果，再看卡片标题。每个业务区按下表选择一个入口，只有需要联动时再读相关资产。

| 统计需求 | 优先选择 |
| --- | --- |
| 点数量筛选同页表格 | [设备统计页签](../blocks/device-statistic-tabs.json)，数量与表格同源 |
| 首页多个只读指标，共用区块标题 | [设备统计卡片](../blocks/device-statistic-card.json)，使用 TitledCard statistics |
| 单项设备指标独立成卡，无区块标题 | [无标题统计卡片](../blocks/untitled-statistic-card.json)，使用无标题 SectionCard |
| 容器已存在，只需数字和标签 | [Statistic](../components/data/statistic.json)，按空间选纵向统计（无图标）、纵向统计（带图标）或横向统计 |


| 需求范围 | 场景与优先资产 |
| --- | --- |
| 页面层级 | 整页或流程 → Pattern<br>独立业务区 → Block<br>单项操作 → Component |
| 表单取值 | 用户输入可自由保留的值 → [Autocomplete](../components/forms/autocomplete.json)<br>必须选已有值 → [Select](../components/forms/select.json)<br>逐层选路径 → [Cascader](../components/forms/cascader.json)<br>直接选树节点 → [Tree Select](../components/forms/tree-select.json) |
| 列表查询 | 按关键词找记录 → [Search](../components/forms/search-input.json)<br>按多个字段提交条件 → [Advanced Filter](../components/forms/advanced-filter.json)<br>还需要分页、选中行和批量操作 → [Device Table Card](../blocks/device-table-card.json) |
| 页签与分类 | 多个独立内容面板 → [Tabs](../components/navigation/tabs.json)<br>按分类切换同结构表格 → [Tabbed Device Table Card](../blocks/tabbed-device-table-card.json)<br>顶部计数卡片点击后筛选同页表格 → [Device Statistic Tabs](../blocks/device-statistic-tabs.json) |
| 页面与详情 | 从主菜单进入 → [一级页面](../patterns/first-level-page.json)<br>从模块首页进入子页 → [二级页面](../patterns/second-level-page.json)<br>从子页进入可独立访问的详情 → [三级页面](../patterns/third-level-page.json)<br>留在原列表查看记录 → [抽屉式页面](../patterns/drawer-page.json)<br>设备详情内容 → [设备详情抽屉](../blocks/device-detail-drawer.json) |
| 反馈方式 | 操作后立即反馈 → [Message](../components/feedback/message.json)<br>页面内持续提示 → [Alert](../components/feedback/alert.json)<br>独立事件需要关注 → [Notification](../components/feedback/notification.json) |
| 加载与空态 | 初次等待且结构已知 → [Skeleton](../components/data/skeleton.json)<br>现有区域正在刷新 → [Loading](../components/feedback/loading.json)<br>一个区域要支持加载、空和失败切换 → [Content State](../components/data/content-state.json) |
| 阶段与进度 | 按发生时间查看历史 → [Timeline](../components/data/timeline.json)<br>只看流程阶段 → [Steps](../components/navigation/steps.json)<br>逐步填写校验并提交 → [分步式任务](../patterns/step-task.json) |

页面配色、字号、间距及圆角查[设计体系](design-language.md)，操作和装饰图标查[图标库](icon-library.md)。

## 高频资产使用要点

| 资产 | HOTA 使用规则 |
| --- | --- |
| [Button](../components/basic/button.json) | 使用尺寸变体和语义样式；图标按钮提供可访问名称，删除操作使用危险按钮。 |
| [Form](../components/forms/form.json) | 默认上下布局；左右布局适用于分步填写，标签列与输入区间距为 64px。 |
| [Table](../components/data/table.json) | 普通数据列表使用 HotaDataTable。业务列可拖动宽度，横向溢出显示列设置。最右侧的行操作用左对齐图标按钮组。 |
| [Virtualized Table](../components/data/table-v2.json) | 长列表使用 HotaVirtualTable。拖动分隔线调整左侧列，最后一个业务列补齐剩余宽度。 |
| [Advanced Filter](../components/forms/advanced-filter.json) | 管理条件草稿和生效标签；在表格 Block 或页面内接真实的筛选与分页结果。 |
| [Card Group](../blocks/card-group.json) | 统计卡片页签切换同结构表格数据；设备分组使用左树和右侧说明及表格。按场景查单项变体。 |
| [First-level Page](../patterns/first-level-page.json) | 首页默认使用有标题的 Block 卡片，列表页默认使用无标题的 Block 卡片。 |

