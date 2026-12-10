# HOTA 组件、Block 与 Pattern 选型索引

用需求定位到对应行，读取命中的单项说明。先看 `when` 和 `use`，写代码时按需查看 `api`、`parts` 与 `example`。需要装配时使用单项说明里的 `assetId`（缺省时同 ID）。

组件承担单项交互，Block 组合多个组件完成局部任务，Pattern 定义整页布局或流程。以 HOTA 说明确定使用场景和状态，以 Element Plus 2.13.1 的接口编写对应控件。

| 需求 | 优先读取 |
| --- | --- |
| 关键词找设备、清空搜索 | [Search](product-assets/forms/search-input.json) |
| 按区域、状态等多条件查询，显示已选标签 | [高级筛选](product-assets/forms/advanced-filter.json) |
| 查询、分页、批量备注或删除所选行 | [设备表格卡片](product-assets/blocks/device-table-card.json) |
| 用文字页签按分类切换设备表格 | [带页签设备表格](product-assets/blocks/tabbed-device-table-card.json) |
| 同一张表格按多种类型筛选，顶部用「全部」及各类型数量卡片切换 | [设备统计页签](product-assets/blocks/device-statistic-tabs.json) |
| 点左侧分组树，右侧显示组内说明和设备表格 | [设备分组](product-assets/blocks/device-group-columns.json) |
| 点击设备行查看资料或日志，保留列表上下文 | [设备详情抽屉](product-assets/blocks/device-detail-drawer.json) |
| 顶部导航、左侧菜单和主区滚动 | [一级页面](product-assets/patterns/first-level-page.json) |
| 分步配置，逐步校验后确认提交 | [分步式任务](product-assets/patterns/step-task.json) |
| 只展示任务进度，不采集表单 | [步骤条](product-assets/navigation/steps.json) |

展台搜索读取各单项说明的 `keywords`、用途和 API。补充资产时，记录用户会说的业务短语，并用同类场景区分目录里的相近条目。

## 高频资产使用要点

| 资产 | HOTA 使用规则 |
| --- | --- |
| [Button](product-assets/basic/button.json) | 使用尺寸变体和语义样式；图标按钮提供可访问名称，删除操作使用危险按钮。 |
| [Form](product-assets/forms/form.json) | 默认上下布局；左右布局适用于分步填写，标签列与输入区间距为 64px。 |
| [Table](product-assets/data/table.json) | 普通数据列表使用 HotaDataTable。业务列可拖动宽度，横向溢出显示列设置。最右侧的行操作用左对齐图标按钮组。 |
| [Virtualized Table](product-assets/data/table-v2.json) | 长列表使用 HotaVirtualTable。拖动分隔线调整左侧列，最后一个业务列补齐剩余宽度。 |
| [Advanced Filter](product-assets/forms/advanced-filter.json) | 管理条件草稿和生效标签；在表格 Block 或页面内接真实的筛选与分页结果。 |
| [Card Group](product-assets/blocks/card-group.json) | 统计卡片页签切换同结构表格数据；设备分组使用左树和右侧说明及表格。按场景查单项变体。 |
| [First-level Page](product-assets/patterns/first-level-page.json) | 页面主区域使用骨架提供的高度和滚动边界，再按业务装配 Block。 |

## 组件 · 基础与布局

| 用途 | 单项说明 |
| --- | --- |
| 用于提交、保存和其他明确的操作。 | [按钮 · Button](product-assets/basic/button.json) |
| 用于统一一批 Element Plus 组件的语言或尺寸。 | [全局配置 · Config Provider](product-assets/basic/config-provider.json) |
| 用于组合页头、主内容和页脚。默认带侧栏，单一内容页可以省略侧栏。 | [布局容器 · Container](product-assets/basic/container.json) |
| 用于按 24 栅格排列同一行的内容。 | [栅格布局 · Layout](product-assets/basic/grid.json) |
| 操作图标以线性图标为主，用于搜索、设置等操作。装饰图标以面型图标为主，用于内容和视觉识别。 | [图标 · Icon](product-assets/basic/icon.json) |
| 用于跳转到目标地址。 | [链接 · Link](product-assets/basic/link.json) |
| 用于在固定高度或限高区域中滚动内容。 | [滚动条 · Scrollbar](product-assets/basic/scrollbar.json) |
| 用于容纳一组业务内容。需要说明内容主题时带标题，只展示正文时省略标题。 | [内容卡片 · Section Card](product-assets/basic/section-card.json) |
| 把属于同一组的按钮、标签或状态项包进 ElSpace，让组内元素等距排列。 | [间距 · Space](product-assets/basic/space.json) |
| 用于让用户拖动分隔条调整面板尺寸。 | [分隔面板 · Splitter](product-assets/basic/splitter.json) |
| 用于呈现带尺寸或语义颜色的短文本。 | [文本 · Text](product-assets/basic/text.json) |

## Block · 组合区块

| 用途 | 单项说明 |
| --- | --- |
| 应用有常驻侧栏并允许折叠导航，例如在设备管理与运维报表之间往返。 | [侧栏 · Aside](product-assets/blocks/aside-block.json) |
| 一个区域需要排列 1 至 4 个同一任务的操作，例如保存与取消、确认删除，或选中表格行后批量处理。 | [按钮组 · Button Actions](product-assets/blocks/button-actions.json) |
| 需要单张设备信息、说明、表格、图表或步骤条卡片，并希望沿用现有字段排列和操作区。 | [卡片 · Card](product-assets/blocks/card-block.json) |
| 多个区块要联动同一批业务数据。例如顶部「全部」及各类型的计数卡片筛选下方同一张表格，或左侧分组树联动右侧说明和列表。 | [卡片组合 · Card Group](product-assets/blocks/card-group.json) |
| 已知当前设备，需要展示名称、概要及可展开的只读信息，例如在详情页顶部查看设备说明。 | [设备说明 · Device Description Card](product-assets/blocks/device-description-card.json) |
| 用户在列表、分组或页签里临时查看单条设备的基本信息、分组或日志，并需要回到原列表继续操作。 | [抽屉场景 · 设备详情 · Device Detail Drawer](product-assets/blocks/device-detail-drawer.json) |
| 用户先从左树选持久分组，再查看组内说明和设备列表，也适用于按规则计算成员的动态分组。 | [设备分组 · Device Group](product-assets/blocks/device-group-columns.json) |
| 同一张表格有多种分类，且用户先看数量再钻取。顶部一张「全部」卡片和每类一张数量卡片，下方复用同一张表格。 | [设备统计页签 · Device Statistic Tabs](product-assets/blocks/device-statistic-tabs.json) |
| 页面工作集中在一张设备或同类实体列表，包含关键词、条件筛选、翻页、勾选或批量操作。 | [设备表格 · Device Table Card](product-assets/blocks/device-table-card.json) |
| 一组同一对象的字段需要一起编辑或只读展示，例如设备基本信息、一个配置区段。 | [表单组合 · Form Block](product-assets/blocks/form-block.json) |
| 应用级页头需要统一展示品牌与账号入口，并在页面切换时保留。 | [页头 · Header](product-assets/blocks/header-block.json) |
| 表格上方需要用文字页签切换互斥的分类视图，例如全部、待处理、已完成。每个分类沿用相同列结构。 | [设备表格 · 带页签 · Tabbed Device Table Card](product-assets/blocks/tabbed-device-table-card.json) |

## 组件 · 数据展示

| 用途 | 单项说明 |
| --- | --- |
| 用于显示用户、组织或设备的头像。 | [头像 · Avatar](product-assets/data/avatar.json) |
| 用于在图标或控件上显示数量或提示点。 | [徽章 · Badge](product-assets/data/badge.json) |
| 用于轮播一组同位置的内容。 | [走马灯 · Carousel](product-assets/data/carousel.json) |
| 用于渲染 ECharts 数据图。 | [图表 · Chart](product-assets/data/chart.json) |
| 用于展开或折叠内容，并保留区块标题。 | [折叠面板 · Collapse](product-assets/data/collapse.json) |
| 用于统一加载、无结果、异常等内容状态。 | [内容状态 · Content State](product-assets/data/content-state.json) |
| 用于表示没有数据或内容。 | [空状态 · Empty](product-assets/data/empty.json) |
| 用于展示图片，必要时打开大图预览。 | [图片与查看器 · Image / Image Viewer](product-assets/data/image.json) |
| 用于切换长列表的页码与每页数量。 | [分页 · Pagination](product-assets/data/pagination.json) |
| 用于在少量并列模式或视图之间快速切换。 | [分段控件 · Segmented](product-assets/data/segmented.json) |
| 用于等待数据时占位，保持页面结构稳定。 | [骨架屏 · Skeleton](product-assets/data/skeleton.json) |
| 用于展示关键数值。 | [统计数据 · Statistic](product-assets/data/statistic.json) |
| 用于表达设备或业务状态。 | [状态标签 · Status Tag](product-assets/data/status-tag.json) |
| 用于行数多的虚拟化表格。 | [虚拟化表格 · Virtualized Table](product-assets/data/table-v2.json) |
| 用于按列展示和操作结构化数据。 | [表格 · Table](product-assets/data/table.json) |
| 用于显示简短标签。可选标签由 ElCheckTag 提供。 | [标签与可选标签 · Tag / Check Tag](product-assets/data/tag.json) |
| 用于按时间顺序展示事件或跟踪任务进度。 | [时间线 · Timeline](product-assets/data/timeline.json) |
| 用于节点多的虚拟化树形控件。 | [虚拟化树形控件 · Virtualized Tree](product-assets/data/tree-v2.json) |
| 用于展示可展开的层级结构。 | [树形控件 · Tree](product-assets/data/tree.json) |

## 组件 · 反馈与引导

| 用途 | 单项说明 |
| --- | --- |
| 用于在页面中持续显示提示。 | [警告提示 · Alert](product-assets/feedback/alert.json) |
| 用于需要集中注意力的编辑、确认或交互。 | [对话框 · Dialog](product-assets/feedback/dialog.json) |
| 用于从页面边缘展开详情或表单。 | [抽屉 · Drawer](product-assets/feedback/drawer.json) |
| 用于在局部区域等待数据时显示加载遮罩。 | [加载遮罩 · Loading](product-assets/feedback/loading.json) |
| 用于短暂反馈用户刚完成的操作。 | [消息提示 · Message](product-assets/feedback/message.json) |
| 用于显示相对独立、需要用户留意的通知。 | [通知 · Notification](product-assets/feedback/notification.json) |
| 用于在触发控件附近显示补充内容。 | [气泡弹出框 · Popover](product-assets/feedback/popover.json) |
| 用于悬停或聚焦时显示简短说明。 | [文字提示 · Tooltip](product-assets/feedback/tooltip.json) |
| 用于按步骤引导用户熟悉界面。 | [漫游式引导 · Tour](product-assets/feedback/tour.json) |

## 组件 · 表单与选择

| 用途 | 单项说明 |
| --- | --- |
| 用于从列表或表格工具栏按多项条件筛选。入口默认收起。 | [高级筛选 · Advanced Filter](product-assets/forms/advanced-filter.json) |
| 用于允许自由输入并提供文本建议。 | [自动补全输入框 · Autocomplete](product-assets/forms/autocomplete.json) |
| 用于把层级选择面板直接放在页面中。 | [级联选择器面板 · Cascader Panel](product-assets/forms/cascader-panel.json) |
| 用于从有父子层级的选项中选择路径，例如区域和机房。 | [级联选择器 · Cascader](product-assets/forms/cascader.json) |
| 用于勾选一个独立选项，或从一组设备类型中勾选多个选项。 | [多选框 · Checkbox](product-assets/forms/checkbox.json) |
| 用于直接展示日期选择面板。 | [日期选择器面板 · Date Picker Panel](product-assets/forms/date-panel.json) |
| 用于选择日期或日期范围。 | [日期选择器 · Date Picker](product-assets/forms/date-picker.json) |
| 用于在同一控件中选择日期和时间。 | [日期时间选择器 · DateTime Picker](product-assets/forms/datetime-picker.json) |
| 用于给自定义输入控件提供标签、提示和错误关联。 | [表单字段 · Form Field](product-assets/forms/form-field.json) |
| 用于填写和校验一组字段。HOTA 表单默认使用上下布局。 | [表单 · Form](product-assets/forms/form.json) |
| 用于限制范围的数值录入。 | [数字输入框 · Input Number](product-assets/forms/input-number.json) |
| 用于输入和管理一组文本标签。 | [标签输入框 · Input Tag](product-assets/forms/input-tag.json) |
| 用于输入单行文本、多行内容或密码。 | [输入框 · Input](product-assets/forms/input.json) |
| 用于分段录入 IPv4、IPv6 或 MAC 地址。 | [IP 地址输入 · IP Address Input](product-assets/forms/ip-input.json) |
| 用于在文本中插入用户或其他可提及对象。 | [提及 · Mention](product-assets/forms/mention.json) |
| 用于从多个可见选项中选一个。 | [单选框 · Radio](product-assets/forms/radio.json) |
| 用于查看已保存的配置、申请或订单字段。 | [只读表单 · Read-only Form](product-assets/forms/read-only-form.json) |
| 用于提交关键词搜索，或先指定搜索范围再提交关键词。 | [搜索 · Search](product-assets/forms/search-input.json) |
| 用于大批量候选项的虚拟化选择。 | [虚拟化选择器 · Virtualized Select](product-assets/forms/select-v2.json) |
| 用于从一组候选值中选择。 | [选择器 · Select](product-assets/forms/select.json) |
| 用于拖动选择连续范围内的数值。 | [滑块 · Slider](product-assets/forms/slider.json) |
| 用于在开与关两种状态之间切换。 | [开关 · Switch](product-assets/forms/switch.json) |
| 用于选择具体时刻或时间范围。 | [时间选择器 · Time Picker](product-assets/forms/time-picker.json) |
| 用于在待选与已选两列之间移动条目。 | [穿梭框 · Transfer](product-assets/forms/transfer.json) |
| 用于把树形选项放进可收起的选择框。 | [树形选择器 · Tree Select](product-assets/forms/tree-select.json) |
| 用于选择上传文件与管理文件列表。 | [上传器 · Upload](product-assets/forms/upload.json) |

## 组件 · 导航

| 用途 | 单项说明 |
| --- | --- |
| 用于在长内容区域里跳转到不同段落。 | [锚点 · Anchor](product-assets/navigation/anchor.json) |
| 用于表示当前页面在层级导航中的位置。 | [面包屑 · Breadcrumb](product-assets/navigation/breadcrumb.json) |
| 用于按需展开一组链接或补充内容。 | [折叠菜单 · Collapsible Menu](product-assets/navigation/collapsible-menu.json) |
| 用于把多条操作放到一个菜单中。 | [下拉菜单 · Dropdown](product-assets/navigation/dropdown.json) |
| 用于在模块或页面间导航。 | [菜单 · Menu](product-assets/navigation/menu.json) |
| 用于各层级页面的标题栏和页面级操作。 | [标题栏 · Page Header](product-assets/navigation/page-header.json) |
| 用于标示流程阶段。 | [步骤条 · Steps](product-assets/navigation/steps.json) |
| 用于在同层级内容面板间切换。 | [标签页 · Tabs](product-assets/navigation/tabs.json) |

## 组件 · 其他

| 用途 | 单项说明 |
| --- | --- |
| 用于分隔同一页面上的内容区。 | [分割线 · Divider](product-assets/other/divider.json) |

## Pattern · 页面骨架与流程

| 用途 | 单项说明 |
| --- | --- |
| 适合从应用侧栏进入的一级业务页面，例如设备概览或运维报表。 | [一级页面 · First-level Page](product-assets/patterns/first-level-page.json) |
| 用于从一级页面进入的详情或配置页面。 | [二级页面 · Second-level Page](product-assets/patterns/second-level-page.json) |
| 适用于设备配置、购买等需要按顺序填写并在最后确认的任务。 | [分步式任务 · Step-by-step Task](product-assets/patterns/step-task.json) |
| 用于需要继续深入查看的详情内容。默认显示独立三级页面，也可通过超链接在抽屉中打开部分三级内容。 | [三级页面 · Third-level Page](product-assets/patterns/third-level-page.json) |
