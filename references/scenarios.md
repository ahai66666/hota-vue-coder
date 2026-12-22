# 从业务场景选资产

按页面入口确定骨架，再按动作的结果选业务区。每个区域单独查一次。候选名称相近时检查 avoid，related 只提供备选和组合线索。按 [索引](assets.md) 进入单项说明，新工程按单项 id 装配。只有旧版工程按 guide.id 登记、按 assetId 装配。脚本返回的 path 相对 Skill 根目录。

| 入口与任务 | Pattern | 主要内容 |
| --- | --- | --- |
| 主菜单直达首页 | first-level-page | 默认有标题。要求只读设备总览时用 device-statistic-card |
| 主菜单直达列表 | first-level-page | 默认无标题。查询、分页或批量处理用 device-table-card |
| 从首页打开列表或其他子页 | second-level-page | 两级面包屑，按业务选卡片 |
| 从首页直接打开设备详情 | second-level-page | 首张无标题 device-description-card，按主题追加有标题卡片 |
| 从二级页进入独立详情 | third-level-page | 用 device-overview 传首卡数据，避免重复渲染。下方同二级详情 |
| 保持原列表查看记录 | drawer-page | 默认插槽保留列表，drawer 插槽放 device-detail-drawer。已有页面骨架只加抽屉内容，避免重复页头 |
| 顺序填写、校验、提交 | step-task | 步骤条下方使用有标题卡片与 form-block。完成结果用无标题卡片。只显示进度用 steps |

## 业务区选择

- 先看数量再点选分类切换同一张表用 device-statistic-tabs。只切换文字分类用 tabbed-device-table-card，页签即标题。多个条件同时生效用 advanced-filter。
- 只读指标共用标题用 TitledCard statistics。单项设备数独立无标题用 untitled-statistic-card。已有容器里的普通数值选 statistic。
- 选分组后同时更新说明和列表用 device-group-columns。只有路径选择时查看 cascader 或 tree-select。
- 只读说明或编辑字段按任务选择 form-block 与 read-only-form。弹层按[交互规范](interaction.md)决定。

## 交付边界

场景、交互和检索只影响选型与页面实现。沿用 init 返回的 artifact-folder 下的工程和 index.hotal.html。页面、页面专用组件、服务、mock 与可选中英文词典按 [代码规则](code-rules.md) 放置。路由写在现有 src/App.vue 或沿用业务工程路由。不要为这些规则新增输出目录、运行依赖或测试文件。
