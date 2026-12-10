# 反馈与引导

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [Alert · 警告提示](alert.json) | 某个状态需要留在页面或区域里供用户持续查看，例如设备列表长期显示服务异常提示。操作后短暂反馈用 Message。 | [打开](http://127.0.0.1:4173/#controls/alert) |
| [Dialog · 对话框](dialog.json) | 操作前需要集中确认或编辑，例如确认删除已选设备或修改少量字段。通用侧边详情用 Drawer，设备详情用对应 Block。 | [打开](http://127.0.0.1:4173/#controls/dialog) |
| [Drawer · 抽屉](drawer.json) | 从页面侧边临时查看通用详情或填写表单，关闭后继续原页面。例如查看订单资料。设备概览、基础信息与日志的组合用设备详情抽屉。 | [打开](http://127.0.0.1:4173/#controls/drawer) |
| [Loading · 加载遮罩](loading.json) | 已经有内容的区域正在刷新或提交，需要用遮罩提示等待，例如设备表格切换查询后加载新数据。首次加载并且结构可预期时可用 Skeleton。 | [打开](http://127.0.0.1:4173/#controls/loading) |
| [Message · 消息提示](message.json) | 用户刚完成操作，需要简短即时反馈，例如保存成功或复制失败。与当前操作无关、需要额外关注的事件用 Notification。 | [打开](http://127.0.0.1:4173/#controls/message) |
| [Notification · 通知](notification.json) | 独立事件需要吸引注意并带标题和说明，例如后台任务完成或出现一条新告警。即时操作反馈用 Message。 | [打开](http://127.0.0.1:4173/#controls/notification) |
| [Popover · 气泡弹出框](popover.json) | 在触发控件旁展示一小段结构化信息或轻量操作，例如点击帮助图标查看两行规则。悬停时只解释一个图标用 Tooltip。 | [打开](http://127.0.0.1:4173/#controls/popover) |
| [Tooltip · 文字提示](tooltip.json) | 用户悬停或键盘聚焦时需要知道短文案，例如只显示图标的操作名称或被截断文本的完整值。需要点击或编辑的内容用 Popover。 | [打开](http://127.0.0.1:4173/#controls/tooltip) |
| [Tour · 漫游式引导](tour.json) | 首次使用或功能更新后，需要依次高亮真实控件并说明如何操作。向导需要采集表单并提交时用 Step-by-step Task。 | [打开](http://127.0.0.1:4173/#controls/tour) |
