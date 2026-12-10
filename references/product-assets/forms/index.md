# 表单与选择

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Autocomplete · 自动补全输入框](autocomplete.json) | 用户可自由输入，但输入过程中可从相似值中采纳建议，例如录入名称时显示历史名称。必须从已有值中选时用 Select。 | [打开](http://127.0.0.1:4173/#controls/autocomplete) |
| [Cascader · 级联选择器](cascader.json) | 用户在表单中沿父子路径选择，例如先选区域再选机房。需要在可展开的树里直接选节点时用 Tree Select。 | [打开](http://127.0.0.1:4173/#controls/cascader) |
| [Cascader Panel · 级联选择器面板](cascader-panel.json) | 用户需要直接在页面或已有容器中逐级选择路径，例如浏览区域、机房和机柜的相邻层级。需要表单中的可收起入口时用 Cascader。 | [打开](http://127.0.0.1:4173/#controls/cascader-panel) |
| [Checkbox · 多选框](checkbox.json) | 多个选项可独立且同时选中，例如配置允许的设备类型。勾选代表本次选择，设置项需要切换即生效时用 Switch。 | [打开](http://127.0.0.1:4173/#controls/checkbox) |
| [Date Picker Panel · 日期选择器面板](date-panel.json) | 日期本身就是当前区域的操作对象，需要日历始终显示，例如侧栏选某一天后更新下面的事件。表单内可收起的日期入口用 Date Picker。 | [打开](http://127.0.0.1:4173/#controls/date-panel) |
| [Date Picker · 日期选择器](date-picker.json) | 在表单或筛选工具栏设定日历日期或起止日期，例如查询一段日期内发生的告警。选择具体日期加时分用 DateTime Picker。 | [打开](http://127.0.0.1:4173/#controls/date-picker) |
| [DateTime Picker · 日期时间选择器](datetime-picker.json) | 一条业务记录同时需要日期和时刻，例如设置设备在某天 22:30 执行。只有日期或者每天固定时刻时分别用 Date Picker 或 Time Picker。 | [打开](http://127.0.0.1:4173/#controls/datetime-picker) |
| [Form · 表单](form.json) | 业务需要采集并校验多项输入，例如填写设备信息并提交。简单单字段用对应控件，同一对象的一组可复用编辑或只读布局用 Form Block。 | [打开](http://127.0.0.1:4173/#controls/form) |
| [Advanced Filter · 高级筛选](advanced-filter.json) | 一个列表需要按多个字段组合查询，例如同时按设备类型、区域和状态筛选。先修改草稿，确认后应用并显示可移除的已选条件。 | [打开](http://127.0.0.1:4173/#controls/advanced-filter) |
| [Read-only Form · 只读表单](read-only-form.json) | 查看已保存的配置、申请或订单信息，需要稳定的字段名和值对齐且当前没有编辑行为。需要编辑时切换对应 Form 或 Form Block。 | [打开](http://127.0.0.1:4173/#controls/read-only-form) |
| [Input · 输入框](input.json) | 用户填写自由文本、长描述或密码，例如编辑巡检备注。提交关键词更新列表用 Search，边输入边给文字建议用 Autocomplete。 | [打开](http://127.0.0.1:4173/#controls/input) |
| [Search · 搜索](search-input.json) | 用户输入名称、代码等关键词后提交查询，或先指定搜索范围。清空后恢复当前筛选条件下的结果。多个字段的组合条件用 Advanced Filter。 | [打开](http://127.0.0.1:4173/#controls/search-input) |
| [Form Field · 表单字段](form-field.json) | 一个自定义控件需要与标签、帮助文字及校验错误关联，例如为自定义分段输入补齐字段语义。成组字段提交由 Form 或 Form Block 承载。 | [打开](http://127.0.0.1:4173/#controls/form-field) |
| [IP Address Input · IP 地址输入](ip-input.json) | 网络配置需要按地址段录入 IPv4、IPv6 或 MAC，例如设置设备管理地址。纯展示已保存配置用 Read-only Form。 | [打开](http://127.0.0.1:4173/#controls/ip-input) |
| [Input Number · 数字输入框](input-number.json) | 字段要求输入范围内的精确数值，例如超时秒数、重试次数并按步长加减。强调拖动或观察相对强弱时用 Slider。 | [打开](http://127.0.0.1:4173/#controls/input-number) |
| [Input Tag · 标签输入框](input-tag.json) | 用户用输入创建并删除多个文本值，例如给设备录入自由标签。候选项必须来自已有清单时用多选 Select。 | [打开](http://127.0.0.1:4173/#controls/input-tag) |
| [Mention · 提及](mention.json) | 用户写评论或说明时，通过 @ 插入一个人或其他被提及对象，例如在工单评论提醒值班人。整字段候选输入用 Autocomplete 或 Select。 | [打开](http://127.0.0.1:4173/#controls/mention) |
| [Radio · 单选框](radio.json) | 少量选项互斥且需要同时看清，例如选择自动或手动配置。候选较多或表单空间有限时用 Select。 | [打开](http://127.0.0.1:4173/#controls/radio) |
| [Select · 选择器](select.json) | 用户从已有的平铺选项中选一个或多个值，例如选择设备状态或类型。允许保留用户自由输入用 Autocomplete，按路径选择用 Cascader。 | [打开](http://127.0.0.1:4173/#controls/select) |
| [Virtualized Select · 虚拟化选择器](select-v2.json) | 一个表单选择值来自数量很大的候选列表，例如从大量设备中选择目标，并需要在下拉区域中流畅滚动。常规数量的候选用 Select。 | [打开](http://127.0.0.1:4173/#controls/select-v2) |
| [Slider · 滑块](slider.json) | 通过拖动快速调节有上下界的连续值，例如展示缩放级别或灵敏度。需要精确输入整数和步长时用 Input Number。 | [打开](http://127.0.0.1:4173/#controls/slider) |
| [Switch · 开关](switch.json) | 一个独立设置在开和关之间切换，例如启用定时巡检。勾选多项后随表单一起提交时用 Checkbox。 | [打开](http://127.0.0.1:4173/#controls/switch) |
| [Time Picker · 时间选择器](time-picker.json) | 选择一天内的时刻或时段，例如每天 08:30 开始值班，或选择 09:00 至 18:00。任务绑定具体日期和时间时用 DateTime Picker。 | [打开](http://127.0.0.1:4173/#controls/time-picker) |
| [Transfer · 穿梭框](transfer.json) | 需要在待选和已选两栏之间批量移动条目，例如给角色分配成员并复核已选集合。普通下拉多选用 Select。 | [打开](http://127.0.0.1:4173/#controls/transfer) |
| [Tree Select · 树形选择器](tree-select.json) | 表单字段需要从可收起的树里直接选组织节点或分组节点。按父子路径逐列选择用 Cascader，页面中持续浏览用 Tree。 | [打开](http://127.0.0.1:4173/#controls/tree-select) |
| [Upload · 上传器](upload.json) | 用户选择、上传、查看或移除本次附件，例如为工单添加日志文件。业务字段解析、行级校验和保存由调用方处理。 | [打开](http://127.0.0.1:4173/#controls/upload) |
