# Pattern 模式

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [First-level Page · 一级页面](first-level-page.json) | 用于从应用主导航直接进入的首页或列表页，例如设备概览、运维报表和设备列表。页面共用品牌页头、常驻侧栏和独立的主内容滚动区。 | [打开](http://127.0.0.1:4173/#patterns/first-level-page) |
| [Second-level Page · 二级页面](second-level-page.json) | 从模块首页进入一个独立子页面，例如设备概览打开设备列表。用两级面包屑保留返回入口，正文装配该页的业务 Block。 | [打开](http://127.0.0.1:4173/#patterns/second-level-page) |
| [Third-level Page · 三级页面](third-level-page.json) | 从二级页面进入可独立访问的记录详情。用三级面包屑返回上级页面，并通过路由中的记录 ID 恢复刷新前的详情。 | [打开](http://127.0.0.1:4173/#patterns/third-level-page) |
| [Step-by-step Task · 分步式任务](step-task.json) | 用户必须按顺序分阶段填写并校验，末步确认提交，例如依次填写设备信息、网络参数和确认配置。填写和确认步骤使用有标题的 Block 卡片，完成结果使用无标题卡片。只展示阶段时用 Steps。 | [打开](http://127.0.0.1:4173/#patterns/step-task) |
| [Drawer Page · 抽屉式页面](drawer-page.json) | 在列表中打开某条记录的详情，关闭后继续在原页筛选、翻页或操作。 | [打开](http://127.0.0.1:4173/#patterns/drawer-page) |
