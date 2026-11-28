# HOTA 产品资产库

这是复用组件、Block 和 Pattern 的统一入口。使用三层目录，先选用途，再打开分类页，最后只读取要用的一个或几个条目。明确资产 ID 时，可直接打开相应的单项文件。常规页面任务按需查阅此入口。

| 分类 | 按用途查找 |
| --- | --- |
| [基础与布局](product-assets/basic/index.md) | 按钮、容器、卡片、栅格、图标 |
| [表单与选择](product-assets/forms/index.md) | 输入、选择、开关、表单 |
| [数据展示](product-assets/data/index.md) | 表格、标签、图表、空状态 |
| [导航](product-assets/navigation/index.md) | 菜单、页签、面包屑、步骤 |
| [反馈与引导](product-assets/feedback/index.md) | 弹窗、提示、加载、引导 |
| [其他](product-assets/other/index.md) | 分割线、过渡、水印 |
| [Block 区块](product-assets/blocks/index.md) | 按钮组 |
| [Pattern 模式](product-assets/patterns/index.md) | 左右分栏、查询表格 |

## 装配

- Element Plus 组件使用项目已注册的标签、服务和指令。公共外观使用当前 HOTA Token 和组件样式。
- HOTA 内置图标、图表、IP 地址输入直接从项目的 `assets/shared/` 引入。其他 HOTA 资产按单项文件里的 `assetId` 复制并接线。

```sh
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets query-table,status-tag --check
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets query-table,status-tag
```

查询表格会同时复制 `content-state`。复制工具检查已有文件和版本，遇到改造冲突保留现有文件。项目使用复制的资产快照，升级时比较差异。运行契约见 [项目支持范围](runtime-contract.md)。

## 维护

为每个新增资产添加单项文件和分类链接。版本、依赖、源码及复制目标登记于 [机器资产清单](asset-catalog.json)，安装和装配时由脚本读取。展台从单项文件生成组件使用说明。
