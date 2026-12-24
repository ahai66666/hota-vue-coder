# 数据展示

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Avatar · 头像](avatar.json) | 评论、账号区或成员列表需要用头像识别人员、组织或设备，例如显示处理人头像。需要计数时在头像外组合 Badge。 | [打开](http://127.0.0.1:4173/#controls/avatar) |
| [Badge · 徽章](badge.json) | 在已有图标或控件上附加数量或提示点，例如消息入口显示未读数。独立业务指标用 Statistic，业务状态用 Status Tag。 | [打开](http://127.0.0.1:4173/#controls/badge) |
| [Carousel · 走马灯](carousel.json) | 多张图片或同位置的内容需要轮换浏览，例如轮播一组公告封面。用户明确选择业务内容面板时用 Tabs。 | [打开](http://127.0.0.1:4173/#controls/carousel) |
| [Collapse · 折叠面板](collapse.json) | 页面有一组可展开查看的内容段落，在收起时仍显示每段标题，例如按主题展开常见问题。单个行内文字触发展开可用 Collapsible Menu。 | [打开](http://127.0.0.1:4173/#controls/collapse) |
| [Empty · 空状态](empty.json) | 一次读取已结束但没有记录或内容，需要显示空状态插画和说明，例如首次进入一个没有设备的分组。请求失败时用 Content State 表达异常。 | [打开](http://127.0.0.1:4173/#controls/empty) |
| [Content State · 内容状态](content-state.json) | 同一内容区需要在加载、查询无结果或出错等状态之间切换，并提供清筛选或重试等对应操作。 | [打开](http://127.0.0.1:4173/#controls/content-state) |
| [Image / Image Viewer · 图片与查看器](image.json) | 显示图片，并允许用户打开大图查看，例如查看设备照片细节。选择新文件交给 Upload。 | [打开](http://127.0.0.1:4173/#controls/image) |
| [Pagination · 分页](pagination.json) | 列表或表格按页加载，需要切换页码、跳页或改变每页条数。把页码与页大小传给同一列表查询。 | [打开](http://127.0.0.1:4173/#controls/pagination) |
| [Segmented · 分段控件](segmented.json) | 在同一个工作区域里用少量短选项切换互斥模式，例如把同一批资源在列表与卡片视图之间切换。内容面板各自独立时用 Tabs。 | [打开](http://127.0.0.1:4173/#controls/segmented) |
| [Skeleton · 骨架屏](skeleton.json) | 首次加载且已知内容的大致结构时，先展示占位形状，例如为即将出现的列表行预留空间。等待当前区域操作结束时可用 Loading。 | [打开](http://127.0.0.1:4173/#controls/skeleton) |
| [Statistic · 统计数据](statistic.json) | 展示一个通用数值和单位。设备首页的只读状态计数选设备统计卡片，点击指标筛选同页表格选设备统计页签。 | [打开](http://127.0.0.1:4173/#controls/statistic) |
| [Chart · 图表](chart.json) | 用户需要比较分布、趋势或构成，例如查看近七天告警量变化。只有一个当前值时用 Statistic。 | [打开](http://127.0.0.1:4173/#controls/chart) |
| [Table · 表格](table.json) | 用稳定列结构浏览多条业务记录，例如普通设备列表需要排序、勾选、调整列宽或行操作。还需要搜索、筛选、分页及批量操作的完整区块时用设备表格卡片。 | [打开](http://127.0.0.1:4173/#controls/table) |
| [Virtualized Table · 虚拟化表格](table-v2.json) | 单个表格在滚动区中要连续浏览大量记录，需要虚拟渲染可见行。常规分页或每页行数较少时先用 Table。 | [打开](http://127.0.0.1:4173/#controls/table-v2) |
| [Tag / Check Tag · 标签与可选标签](tag.json) | 给对象添加可见分类，例如显示设备标签。需要点击标签切换选中状态时用 Check Tag，展示业务状态时用 Status Tag。 | [打开](http://127.0.0.1:4173/#controls/tag) |
| [Status Tag · 状态标签](status-tag.json) | 用文字和语义圆点标记对象的业务状态，例如在线、离线和维护中。自由分类或可选标签用 Tag 或 Check Tag。 | [打开](http://127.0.0.1:4173/#controls/status-tag) |
| [Timeline · 时间线](timeline.json) | 按发生时间追溯已经发生或陆续记录的事件，例如设备上线、告警和处理日志。预先定义的任务阶段用 Steps。 | [打开](http://127.0.0.1:4173/#controls/timeline) |
| [Tree · 树形控件](tree.json) | 用户在页面中持续浏览、展开或勾选层级节点，例如浏览设备分组树。作为表单里的收起式取值控件时用 Tree Select。 | [打开](http://127.0.0.1:4173/#controls/tree) |
| [Virtualized Tree · 虚拟化树形控件](tree-v2.json) | 持续展开和滚动大量层级节点，需要虚拟渲染当前区域可见节点，例如大型组织目录。常规分组浏览用 Tree。 | [打开](http://127.0.0.1:4173/#controls/tree-v2) |
| [CopyButton · 复制按钮](copy-button.json) | 复制序列号等文本。 | [打开](http://127.0.0.1:4173/#controls/copy-button) |
