# 基础与布局

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Button · 按钮](button.json) | 用户需要触发明确动作，例如保存配置、提交表单或确认删除。删除用危险样式，多个同任务操作放入 Button Actions。 | [打开](http://127.0.0.1:4173/#controls/button) |
| [Container · 布局容器](container.json) | 页面要划分页头、主内容、侧栏或页脚等结构区域，例如独立报表页按需省略侧栏。需要完整 HOTA 导航和滚动边界时选对应页面 Pattern。 | [打开](http://127.0.0.1:4173/#controls/container) |
| [Section Card · 内容卡片](section-card.json) | 需要一个视觉容器承载同一主题的内容，例如把自定义图表和说明放在一张卡片里。有明确主题时加标题，已有设备信息或表格结构时优先选 Card 的对应变体。 | [打开](http://127.0.0.1:4173/#controls/section-card) |
| [Layout · 栅格布局](grid.json) | 多个内容区需要按列比例在一行对齐或在窄窗口换行，例如一排三张指标卡。用户需要拖动改变面板宽度时用 Splitter。 | [打开](http://127.0.0.1:4173/#controls/grid) |
| [Icon · 图标](icon.json) | 搜索、设置、展开等动作需要图形提示，或内容需要视觉识别。独立可点击图标用带可访问名称的图标按钮。 | [打开](http://127.0.0.1:4173/#controls/icon) |
| [Link · 链接](link.json) | 点击文字后导航到另一页面、详情地址或外部文档，例如从设备名称进入设备详情。提交或删除这类直接触发的操作用 Button。 | [打开](http://127.0.0.1:4173/#controls/link) |
| [Text · 文本](text.json) | 页面标题、区块标题、说明或短状态文字需要统一字号、字重及语义颜色，例如让超长标题保持一行。 | [打开](http://127.0.0.1:4173/#controls/text) |
| [Scrollbar · 滚动条](scrollbar.json) | 侧栏、抽屉正文或固定高度卡片的内容超过容器高度时，允许在该区域内滚动。滚动区由外层高度或限高明确约束。 | [打开](http://127.0.0.1:4173/#controls/scrollbar) |
| [Space · 间距](space.json) | 一组按钮、标签或状态项需要保持统一间距，例如筛选标签依次排列。区块分栏用 Layout，标准业务动作组用 Button Actions。 | [打开](http://127.0.0.1:4173/#controls/space) |
| [Splitter · 分隔面板](splitter.json) | 用户需要拖动两个面板之间的分隔条，例如改变左侧目录与右侧正文的宽度。固定比例排列用 Layout。 | [打开](http://127.0.0.1:4173/#controls/splitter) |
| [Config Provider · 全局配置](config-provider.json) | 一个页面或局部区域的 Element Plus 控件要统一跟随当前语言或尺寸，例如让分页和日期控件同步切换中文与英文。 | [打开](http://127.0.0.1:4173/#controls/config-provider) |
