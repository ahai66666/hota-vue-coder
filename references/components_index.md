# HOTA 组件、Block 与 Pattern 选型索引

先查[业务场景](scenarios.md)和[交互规范](interaction.md)中与当前任务相关的部分。

从需求提取「作用范围、用户动作、处理对象、可见结果」。例如「在设备列表按关键词查询，勾选行后批量删除」先匹配设备表格卡片，再按需读取搜索与确认对话框。先找命中的行，再按需阅读单项 JSON 的 `when`、`use`、`api`、`parts` 和 `example`。资产计划使用说明 `id`，装配使用 `assetId`（缺省时同 ID）。

组件承担单项交互，Block 组合多个组件完成局部任务，Pattern 定义整页布局或流程。以 HOTA 说明确定使用场景和状态，以 Element Plus 2.13.1 的接口编写对应控件。

| 需求 | 优先读取 |
| --- | --- |
| 关键词找设备、清空搜索 | [Search](product-assets/forms/search-input.json) |
| 按区域、状态等多条件查询，显示已选标签 | [高级筛选](product-assets/forms/advanced-filter.json) |
| 查询、分页、批量备注或删除所选行 | [设备表格卡片](product-assets/blocks/device-table-card.json) |
| 以文字页签作为卡片标题区，按分类切换设备表格 | [带页签设备表格](product-assets/blocks/tabbed-device-table-card.json) |
| 首页或概览并列展示设备总数、在线、维护中、离线等只读指标 | [设备统计卡片](product-assets/blocks/device-statistic-card.json) |
| 同一张表格按多种类型筛选，顶部用「全部」及各类型数量卡片切换 | [设备统计页签](product-assets/blocks/device-statistic-tabs.json) |
| 点左侧分组树，右侧显示组内说明和设备表格 | [设备分组](product-assets/blocks/device-group-columns.json) |
| 点击设备行查看资料或日志，保留列表上下文 | [设备详情抽屉](product-assets/blocks/device-detail-drawer.json) |
| 从主导航直达首页或列表页，共用品牌页头、左侧菜单和主区滚动 | [一级页面](product-assets/patterns/first-level-page.json) |
| 分步配置，逐步校验后确认提交 | [分步式任务](product-assets/patterns/step-task.json) |
| 分步填写中的成组字段、必填标记与错误提示 | [表单组合](product-assets/blocks/form-block.json) |
| 只展示任务进度，不采集表单 | [步骤条](product-assets/navigation/steps.json) |

展台搜索读取各单项说明的 `keywords`、用途和 API。补充资产时，记录用户会说的业务短语，并用同类场景区分目录里的相近条目。

## 容易选错的场景

先看点击结果，再看卡片标题。每个业务区按下表选择一个入口，只有需要联动时再读相关资产。

| 统计需求 | 优先选择 |
| --- | --- |
| 点数量筛选同页表格 | [设备统计页签](product-assets/blocks/device-statistic-tabs.json)，数量与表格同源 |
| 首页多个只读指标，共用区块标题 | [设备统计卡片](product-assets/blocks/device-statistic-card.json)，使用 TitledCard statistics |
| 单项设备指标独立成卡，无区块标题 | [无标题统计卡片](product-assets/blocks/untitled-statistic-card.json)，使用无标题 SectionCard |
| 容器已存在，只需数字和标签 | [Statistic](product-assets/data/statistic.json)，按空间选纵向统计（无图标）、纵向统计（带图标）或横向统计 |


| 需求范围 | 场景与优先资产 |
| --- | --- |
| 页面层级 | 整页或流程 → Pattern<br>独立业务区 → Block<br>单项操作 → Component |
| 表单取值 | 用户输入可自由保留的值 → [Autocomplete](product-assets/forms/autocomplete.json)<br>必须选已有值 → [Select](product-assets/forms/select.json)<br>逐层选路径 → [Cascader](product-assets/forms/cascader.json)<br>直接选树节点 → [Tree Select](product-assets/forms/tree-select.json) |
| 列表查询 | 按关键词找记录 → [Search](product-assets/forms/search-input.json)<br>按多个字段提交条件 → [Advanced Filter](product-assets/forms/advanced-filter.json)<br>还需要分页、选中行和批量操作 → [Device Table Card](product-assets/blocks/device-table-card.json) |
| 页签与分类 | 多个独立内容面板 → [Tabs](product-assets/navigation/tabs.json)<br>按分类切换同结构表格 → [Tabbed Device Table Card](product-assets/blocks/tabbed-device-table-card.json)<br>顶部计数卡片点击后筛选同页表格 → [Device Statistic Tabs](product-assets/blocks/device-statistic-tabs.json) |
| 页面与详情 | 从主菜单进入 → [一级页面](product-assets/patterns/first-level-page.json)<br>从模块首页进入子页 → [二级页面](product-assets/patterns/second-level-page.json)<br>从子页进入可独立访问的详情 → [三级页面](product-assets/patterns/third-level-page.json)<br>留在原列表查看记录 → [抽屉式页面](product-assets/patterns/drawer-page.json)<br>设备详情内容 → [设备详情抽屉](product-assets/blocks/device-detail-drawer.json) |
| 反馈方式 | 操作后立即反馈 → [Message](product-assets/feedback/message.json)<br>页面内持续提示 → [Alert](product-assets/feedback/alert.json)<br>独立事件需要关注 → [Notification](product-assets/feedback/notification.json) |
| 加载与空态 | 初次等待且结构已知 → [Skeleton](product-assets/data/skeleton.json)<br>现有区域正在刷新 → [Loading](product-assets/feedback/loading.json)<br>一个区域要支持加载、空和失败切换 → [Content State](product-assets/data/content-state.json) |
| 阶段与进度 | 按发生时间查看历史 → [Timeline](product-assets/data/timeline.json)<br>只看流程阶段 → [Steps](product-assets/navigation/steps.json)<br>逐步填写校验并提交 → [分步式任务](product-assets/patterns/step-task.json) |

页面配色、字号、间距及圆角查[设计体系](design_system.md)，操作和装饰图标查[图标库](icon-library.md)。

## 高频资产使用要点

| 资产 | HOTA 使用规则 |
| --- | --- |
| [Button](product-assets/basic/button.json) | 使用尺寸变体和语义样式；图标按钮提供可访问名称，删除操作使用危险按钮。 |
| [Form](product-assets/forms/form.json) | 默认上下布局；左右布局适用于分步填写，标签列与输入区间距为 64px。 |
| [Table](product-assets/data/table.json) | 普通数据列表使用 HotaDataTable。业务列可拖动宽度，横向溢出显示列设置。最右侧的行操作用左对齐图标按钮组。 |
| [Virtualized Table](product-assets/data/table-v2.json) | 长列表使用 HotaVirtualTable。拖动分隔线调整左侧列，最后一个业务列补齐剩余宽度。 |
| [Advanced Filter](product-assets/forms/advanced-filter.json) | 管理条件草稿和生效标签；在表格 Block 或页面内接真实的筛选与分页结果。 |
| [Card Group](product-assets/blocks/card-group.json) | 统计卡片页签切换同结构表格数据；设备分组使用左树和右侧说明及表格。按场景查单项变体。 |
| [First-level Page](product-assets/patterns/first-level-page.json) | 首页默认使用有标题的 Block 卡片，列表页默认使用无标题的 Block 卡片。 |

## 组件 · 基础与布局

| 用途 | 单项说明 |
| --- | --- |
| 用户需要触发明确动作，例如保存配置、提交表单或确认删除。删除用危险样式，多个同任务操作放入 Button Actions。 | [按钮 · Button](product-assets/basic/button.json) |
| 一个页面或局部区域的 Element Plus 控件要统一跟随当前语言或尺寸，例如让分页和日期控件同步切换中文与英文。 | [全局配置 · Config Provider](product-assets/basic/config-provider.json) |
| 页面要划分页头、主内容、侧栏或页脚等结构区域，例如独立报表页按需省略侧栏。需要完整 HOTA 导航和滚动边界时选对应页面 Pattern。 | [布局容器 · Container](product-assets/basic/container.json) |
| 多个内容区需要按列比例在一行对齐或在窄窗口换行，例如一排三张指标卡。用户需要拖动改变面板宽度时用 Splitter。 | [栅格布局 · Layout](product-assets/basic/grid.json) |
| 搜索、设置、展开等动作需要图形提示，或内容需要视觉识别。独立可点击图标用带可访问名称的图标按钮。 | [图标 · Icon](product-assets/basic/icon.json) |
| 点击文字后导航到另一页面、详情地址或外部文档，例如从设备名称进入设备详情。提交或删除这类直接触发的操作用 Button。 | [链接 · Link](product-assets/basic/link.json) |
| 侧栏、抽屉正文或固定高度卡片的内容超过容器高度时，允许在该区域内滚动。滚动区由外层高度或限高明确约束。 | [滚动条 · Scrollbar](product-assets/basic/scrollbar.json) |
| 需要一个视觉容器承载同一主题的内容，例如把自定义图表和说明放在一张卡片里。有明确主题时加标题，已有设备信息或表格结构时优先选 Card 的对应变体。 | [内容卡片 · Section Card](product-assets/basic/section-card.json) |
| 一组按钮、标签或状态项需要保持统一间距，例如筛选标签依次排列。区块分栏用 Layout，标准业务动作组用 Button Actions。 | [间距 · Space](product-assets/basic/space.json) |
| 用户需要拖动两个面板之间的分隔条，例如改变左侧目录与右侧正文的宽度。固定比例排列用 Layout。 | [分隔面板 · Splitter](product-assets/basic/splitter.json) |
| 页面标题、区块标题、说明或短状态文字需要统一字号、字重及语义颜色，例如让超长标题保持一行。 | [文本 · Text](product-assets/basic/text.json) |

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
| 在无标题卡片里展示一个只读指标，例如列表页的在线设备数量，使用图标、数值和指标名称。 | [无标题统计卡片](product-assets/blocks/untitled-statistic-card.json) |
| 并列展示设备总数及各状态的只读数量，每项使用标准彩色设备图标、数值、单位和标签。 | [设备统计卡片 · Device Statistic Card](product-assets/blocks/device-statistic-card.json) |
| 同一张表格有多种分类，且用户先看数量再钻取。顶部一张「全部」卡片和每类一张数量卡片，下方复用同一张表格。 | [设备统计页签 · Device Statistic Tabs](product-assets/blocks/device-statistic-tabs.json) |
| 页面工作集中在一张设备或同类实体列表，包含关键词、条件筛选、翻页、勾选或批量操作。 | [设备表格 · Device Table Card](product-assets/blocks/device-table-card.json) |
| 一组同一对象的字段需要一起编辑或只读展示，例如设备基本信息、一个配置区段。 | [表单组合 · Form Block](product-assets/blocks/form-block.json) |
| 应用级页头需要统一展示品牌与账号入口，并在页面切换时保留。 | [页头 · Header](product-assets/blocks/header-block.json) |
| 以文字页签作为卡片标题区，切换同一结构表格的互斥分类视图，例如全部、待处理、已完成。每个分类沿用相同列结构。 | [设备表格 · 带页签 · Tabbed Device Table Card](product-assets/blocks/tabbed-device-table-card.json) |

## 组件 · 数据展示

| 用途 | 单项说明 |
| --- | --- |
| 评论、账号区或成员列表需要用头像识别人员、组织或设备，例如显示处理人头像。需要计数时在头像外组合 Badge。 | [头像 · Avatar](product-assets/data/avatar.json) |
| 在已有图标或控件上附加数量或提示点，例如消息入口显示未读数。独立业务指标用 Statistic，业务状态用 Status Tag。 | [徽章 · Badge](product-assets/data/badge.json) |
| 多张图片或同位置的内容需要轮换浏览，例如轮播一组公告封面。用户明确选择业务内容面板时用 Tabs。 | [走马灯 · Carousel](product-assets/data/carousel.json) |
| 用户需要比较分布、趋势或构成，例如查看近七天告警量变化。只有一个当前值时用 Statistic。 | [图表 · Chart](product-assets/data/chart.json) |
| 页面有一组可展开查看的内容段落，在收起时仍显示每段标题，例如按主题展开常见问题。单个行内文字触发展开可用 Collapsible Menu。 | [折叠面板 · Collapse](product-assets/data/collapse.json) |
| 同一内容区需要在加载、查询无结果或出错等状态之间切换，并提供清筛选或重试等对应操作。 | [内容状态 · Content State](product-assets/data/content-state.json) |
| 一次读取已结束但没有记录或内容，需要显示空状态插画和说明，例如首次进入一个没有设备的分组。请求失败时用 Content State 表达异常。 | [空状态 · Empty](product-assets/data/empty.json) |
| 显示图片，并允许用户打开大图查看，例如查看设备照片细节。选择新文件交给 Upload。 | [图片与查看器 · Image / Image Viewer](product-assets/data/image.json) |
| 列表或表格按页加载，需要切换页码、跳页或改变每页条数。把页码与页大小传给同一列表查询。 | [分页 · Pagination](product-assets/data/pagination.json) |
| 在同一个工作区域里用少量短选项切换互斥模式，例如把同一批资源在列表与卡片视图之间切换。内容面板各自独立时用 Tabs。 | [分段控件 · Segmented](product-assets/data/segmented.json) |
| 首次加载且已知内容的大致结构时，先展示占位形状，例如为即将出现的列表行预留空间。等待当前区域操作结束时可用 Loading。 | [骨架屏 · Skeleton](product-assets/data/skeleton.json) |
| 展示单个通用指标的数值和单位。设备概览的只读状态计数使用设备统计卡片。 | [统计数据 · Statistic](product-assets/data/statistic.json) |
| 用文字和语义圆点标记对象的业务状态，例如在线、离线和维护中。自由分类或可选标签用 Tag 或 Check Tag。 | [状态标签 · Status Tag](product-assets/data/status-tag.json) |
| 单个表格在滚动区中要连续浏览大量记录，需要虚拟渲染可见行。常规分页或每页行数较少时先用 Table。 | [虚拟化表格 · Virtualized Table](product-assets/data/table-v2.json) |
| 用稳定列结构浏览多条业务记录，例如普通设备列表需要排序、勾选、调整列宽或行操作。还需要搜索、筛选、分页及批量操作的完整区块时用设备表格卡片。 | [表格 · Table](product-assets/data/table.json) |
| 给对象添加可见分类，例如显示设备标签。需要点击标签切换选中状态时用 Check Tag，展示业务状态时用 Status Tag。 | [标签与可选标签 · Tag / Check Tag](product-assets/data/tag.json) |
| 按发生时间追溯已经发生或陆续记录的事件，例如设备上线、告警和处理日志。预先定义的任务阶段用 Steps。 | [时间线 · Timeline](product-assets/data/timeline.json) |
| 持续展开和滚动大量层级节点，需要虚拟渲染当前区域可见节点，例如大型组织目录。常规分组浏览用 Tree。 | [虚拟化树形控件 · Virtualized Tree](product-assets/data/tree-v2.json) |
| 用户在页面中持续浏览、展开或勾选层级节点，例如浏览设备分组树。作为表单里的收起式取值控件时用 Tree Select。 | [树形控件 · Tree](product-assets/data/tree.json) |

## 组件 · 反馈与引导

| 用途 | 单项说明 |
| --- | --- |
| 某个状态需要留在页面或区域里供用户持续查看，例如设备列表长期显示服务异常提示。操作后短暂反馈用 Message。 | [警告提示 · Alert](product-assets/feedback/alert.json) |
| 操作前需要集中确认或编辑，例如确认删除已选设备或修改少量字段。通用侧边详情用 Drawer，设备详情用对应 Block。 | [对话框 · Dialog](product-assets/feedback/dialog.json) |
| 从页面侧边临时查看通用详情或填写表单，关闭后继续原页面。例如查看订单资料。设备概览、基础信息与日志的组合用设备详情抽屉。 | [抽屉 · Drawer](product-assets/feedback/drawer.json) |
| 已经有内容的区域正在刷新或提交，需要用遮罩提示等待，例如设备表格切换查询后加载新数据。首次加载并且结构可预期时可用 Skeleton。 | [加载遮罩 · Loading](product-assets/feedback/loading.json) |
| 用户刚完成操作，需要简短即时反馈，例如保存成功或复制失败。与当前操作无关、需要额外关注的事件用 Notification。 | [消息提示 · Message](product-assets/feedback/message.json) |
| 独立事件需要吸引注意并带标题和说明，例如后台任务完成或出现一条新告警。即时操作反馈用 Message。 | [通知 · Notification](product-assets/feedback/notification.json) |
| 在触发控件旁展示一小段结构化信息或轻量操作，例如点击帮助图标查看两行规则。悬停时只解释一个图标用 Tooltip。 | [气泡弹出框 · Popover](product-assets/feedback/popover.json) |
| 用户悬停或键盘聚焦时需要知道短文案，例如只显示图标的操作名称或被截断文本的完整值。需要点击或编辑的内容用 Popover。 | [文字提示 · Tooltip](product-assets/feedback/tooltip.json) |
| 首次使用或功能更新后，需要依次高亮真实控件并说明如何操作。向导需要采集表单并提交时用 Step-by-step Task。 | [漫游式引导 · Tour](product-assets/feedback/tour.json) |

## 组件 · 表单与选择

| 用途 | 单项说明 |
| --- | --- |
| 一个列表需要按多个字段组合查询，例如同时按设备类型、区域和状态筛选。先修改草稿，确认后应用并显示可移除的已选条件。 | [高级筛选 · Advanced Filter](product-assets/forms/advanced-filter.json) |
| 用户可自由输入，但输入过程中可从相似值中采纳建议，例如录入名称时显示历史名称。必须从已有值中选时用 Select。 | [自动补全输入框 · Autocomplete](product-assets/forms/autocomplete.json) |
| 用户需要直接在页面或已有容器中逐级选择路径，例如浏览区域、机房和机柜的相邻层级。需要表单中的可收起入口时用 Cascader。 | [级联选择器面板 · Cascader Panel](product-assets/forms/cascader-panel.json) |
| 用户在表单中沿父子路径选择，例如先选区域再选机房。需要在可展开的树里直接选节点时用 Tree Select。 | [级联选择器 · Cascader](product-assets/forms/cascader.json) |
| 多个选项可独立且同时选中，例如配置允许的设备类型。勾选代表本次选择，设置项需要切换即生效时用 Switch。 | [多选框 · Checkbox](product-assets/forms/checkbox.json) |
| 日期本身就是当前区域的操作对象，需要日历始终显示，例如侧栏选某一天后更新下面的事件。表单内可收起的日期入口用 Date Picker。 | [日期选择器面板 · Date Picker Panel](product-assets/forms/date-panel.json) |
| 在表单或筛选工具栏设定日历日期或起止日期，例如查询一段日期内发生的告警。选择具体日期加时分用 DateTime Picker。 | [日期选择器 · Date Picker](product-assets/forms/date-picker.json) |
| 一条业务记录同时需要日期和时刻，例如设置设备在某天 22:30 执行。只有日期或者每天固定时刻时分别用 Date Picker 或 Time Picker。 | [日期时间选择器 · DateTime Picker](product-assets/forms/datetime-picker.json) |
| 一个自定义控件需要与标签、帮助文字及校验错误关联，例如为自定义分段输入补齐字段语义。成组字段提交由 Form 或 Form Block 承载。 | [表单字段 · Form Field](product-assets/forms/form-field.json) |
| 业务需要采集并校验多项输入，例如填写设备信息并提交。简单单字段用对应控件，同一对象的一组可复用编辑或只读布局用 Form Block。 | [表单 · Form](product-assets/forms/form.json) |
| 字段要求输入范围内的精确数值，例如超时秒数、重试次数并按步长加减。强调拖动或观察相对强弱时用 Slider。 | [数字输入框 · Input Number](product-assets/forms/input-number.json) |
| 用户用输入创建并删除多个文本值，例如给设备录入自由标签。候选项必须来自已有清单时用多选 Select。 | [标签输入框 · Input Tag](product-assets/forms/input-tag.json) |
| 用户填写自由文本、长描述或密码，例如编辑巡检备注。提交关键词更新列表用 Search，边输入边给文字建议用 Autocomplete。 | [输入框 · Input](product-assets/forms/input.json) |
| 网络配置需要按地址段录入 IPv4、IPv6 或 MAC，例如设置设备管理地址。纯展示已保存配置用 Read-only Form。 | [IP 地址输入 · IP Address Input](product-assets/forms/ip-input.json) |
| 用户写评论或说明时，通过 @ 插入一个人或其他被提及对象，例如在工单评论提醒值班人。整字段候选输入用 Autocomplete 或 Select。 | [提及 · Mention](product-assets/forms/mention.json) |
| 少量选项互斥且需要同时看清，例如选择自动或手动配置。候选较多或表单空间有限时用 Select。 | [单选框 · Radio](product-assets/forms/radio.json) |
| 查看已保存的配置、申请或订单信息，需要稳定的字段名和值对齐且当前没有编辑行为。需要编辑时切换对应 Form 或 Form Block。 | [只读表单 · Read-only Form](product-assets/forms/read-only-form.json) |
| 用户输入名称、代码等关键词后提交查询，或先指定搜索范围。清空后恢复当前筛选条件下的结果。多个字段的组合条件用 Advanced Filter。 | [搜索 · Search](product-assets/forms/search-input.json) |
| 一个表单选择值来自数量很大的候选列表，例如从大量设备中选择目标，并需要在下拉区域中流畅滚动。常规数量的候选用 Select。 | [虚拟化选择器 · Virtualized Select](product-assets/forms/select-v2.json) |
| 用户从已有的平铺选项中选一个或多个值，例如选择设备状态或类型。允许保留用户自由输入用 Autocomplete，按路径选择用 Cascader。 | [选择器 · Select](product-assets/forms/select.json) |
| 通过拖动快速调节有上下界的连续值，例如展示缩放级别或灵敏度。需要精确输入整数和步长时用 Input Number。 | [滑块 · Slider](product-assets/forms/slider.json) |
| 一个独立设置在开和关之间切换，例如启用定时巡检。勾选多项后随表单一起提交时用 Checkbox。 | [开关 · Switch](product-assets/forms/switch.json) |
| 选择一天内的时刻或时段，例如每天 08:30 开始值班，或选择 09:00 至 18:00。任务绑定具体日期和时间时用 DateTime Picker。 | [时间选择器 · Time Picker](product-assets/forms/time-picker.json) |
| 需要在待选和已选两栏之间批量移动条目，例如给角色分配成员并复核已选集合。普通下拉多选用 Select。 | [穿梭框 · Transfer](product-assets/forms/transfer.json) |
| 表单字段需要从可收起的树里直接选组织节点或分组节点。按父子路径逐列选择用 Cascader，页面中持续浏览用 Tree。 | [树形选择器 · Tree Select](product-assets/forms/tree-select.json) |
| 用户选择、上传、查看或移除本次附件，例如为工单添加日志文件。业务字段解析、行级校验和保存由调用方处理。 | [上传器 · Upload](product-assets/forms/upload.json) |

## 组件 · 导航

| 用途 | 单项说明 |
| --- | --- |
| 当前长页面有多个标题区，需要点击目录滚动到某一段，例如跳到配置页的网络设置。跨页面返回上级用 Breadcrumb。 | [锚点 · Anchor](product-assets/navigation/anchor.json) |
| 用户需要知道当前页的层级并可回到上级，例如设备概览、设备列表、设备详情。整页结构交给对应页面 Pattern。 | [面包屑 · Breadcrumb](product-assets/navigation/breadcrumb.json) |
| 一个短文字或箭头需要展开附近的链接或补充内容，例如点「展开」查看卡片说明。多段各自有标题时用 Collapse。 | [折叠菜单 · Collapsible Menu](product-assets/navigation/collapsible-menu.json) |
| 把多个可执行动作收进同一个触发器，例如表格行里的「更多」包含复制和删除。要给表单字段选值用 Select。 | [下拉菜单 · Dropdown](product-assets/navigation/dropdown.json) |
| 用户在应用的模块或页面之间导航，例如从设备管理切到运维报表。页面中的同级内容切换用 Tabs，侧栏容器用 Aside Block。 | [菜单 · Menu](product-assets/navigation/menu.json) |
| 在当前内容页顶部呈现标题、面包屑或页面级操作，例如设备列表标题与新增操作。应用级品牌和账号入口用 Header Block。 | [标题栏 · Page Header](product-assets/navigation/page-header.json) |
| 只需要展示预先定义的任务阶段及当前进度，例如查看安装进度。需要在每一步填写、校验并提交时用分步式任务 Pattern。 | [步骤条 · Steps](product-assets/navigation/steps.json) |
| 同一页面出现多个同级内容面板，例如在设备详情内切换概览和日志。分类复用同一张设备表格时选文字页签表格 Block。 | [标签页 · Tabs](product-assets/navigation/tabs.json) |

## 组件 · 其他

| 用途 | 单项说明 |
| --- | --- |
| 同一区域里需要用细线区隔相邻内容或动作组，例如区分表单配置段落。两个面板之间要可拖动时用 Splitter。 | [分割线 · Divider](product-assets/other/divider.json) |

## Pattern · 页面骨架与流程

独立详情页归入二级或三级 Pattern。首卡使用[无标题卡片二 · 设备说明](product-assets/blocks/device-description-card.json)，下方按业务主题组合有标题的表格、图表或其他 Block，也可使用以文字页签为标题区的[带页签设备表格](product-assets/blocks/tabbed-device-table-card.json)。一级页面用于主导航直达的首页和列表页。

| 用途 | 单项说明 |
| --- | --- |
| 用于从应用主导航直接进入的首页或列表页，例如设备概览、运维报表和设备列表。页面共用品牌页头、常驻侧栏和独立的主内容滚动区。 | [一级页面 · First-level Page](product-assets/patterns/first-level-page.json) |
| 从模块首页进入一个独立子页面，例如设备概览打开设备列表。用两级面包屑保留返回入口，正文装配该页的业务 Block。 | [二级页面 · Second-level Page](product-assets/patterns/second-level-page.json) |
| 从二级页面进入可独立访问的记录详情。用三级面包屑返回上级页面，并通过路由中的记录 ID 恢复刷新前的详情。 | [三级页面 · Third-level Page](product-assets/patterns/third-level-page.json) |
| 用户必须按顺序分阶段填写并校验，末步确认提交，例如依次填写设备信息、网络参数和确认配置。填写和确认步骤使用有标题的 Block 卡片，完成结果使用无标题卡片。只展示阶段时用 Steps。 | [分步式任务 · Step-by-step Task](product-assets/patterns/step-task.json) |
| 在列表中打开某条记录的详情，关闭后继续在原页筛选、翻页或操作。 | [抽屉式页面 · Drawer Page](product-assets/patterns/drawer-page.json) |
