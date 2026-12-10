# Pattern 模式

按任务选择一项，只打开所需条目。

| 资产 | 适用场景 | 网页预览 |
| --- | --- | --- |
| [First-level Page · 一级页面](first-level-page.json) | 从应用主导航直接进入的模块首页，例如设备概览或运维报表。需要统一品牌页头、常驻侧栏和有明确高度的独立主内容滚动区。 | [打开](http://127.0.0.1:4173/#patterns/first-level-page) |
| [Second-level Page · 二级页面](second-level-page.json) | 从模块首页进入一个独立子页面，例如设备概览打开设备列表。用两级面包屑保留返回入口，正文装配该页的业务 Block。 | [打开](http://127.0.0.1:4173/#patterns/second-level-page) |
| [Third-level Page · 三级页面](third-level-page.json) | 从二级页面继续进入独立某条记录详情，例如设备列表进入单台设备详情。需要保留列表操作上下文时，使用二级页面内的设备详情抽屉。 | [打开](http://127.0.0.1:4173/#patterns/third-level-page) |
| [Step-by-step Task · 分步式任务](step-task.json) | 用户必须按顺序分阶段填写并校验，末步确认提交，例如依次填写设备信息、网络参数和确认配置。只展示阶段时用 Steps。 | [打开](http://127.0.0.1:4173/#patterns/step-task) |
