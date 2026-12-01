# HOTA 产品资产库

这是复用组件、Block 和 Pattern 的统一入口。使用三层目录，先选用途，再打开分类页，最后只读取要用的一个或几个条目。明确资产 ID 时，按 `references/product-assets/*/<id>.json` 定位唯一的单项文件。常规页面任务按需查阅此入口。

| 分类 | 按用途查找 |
| --- | --- |
| [基础与布局](product-assets/basic/index.md) | 按钮、容器、卡片、栅格、图标 |
| [表单与选择](product-assets/forms/index.md) | 输入、选择、开关、表单 |
| [数据展示](product-assets/data/index.md) | 表格、标签、图表、空状态 |
| [导航](product-assets/navigation/index.md) | 菜单、页签、面包屑、步骤 |
| [反馈与引导](product-assets/feedback/index.md) | 弹窗、提示、加载、引导 |
| [其他](product-assets/other/index.md) | 分割线、过渡、水印 |
| [Block 区块](product-assets/blocks/index.md) | 按钮组、页头、侧栏 |
| [Pattern 模式](product-assets/patterns/index.md) | 查询表格 |

## 装配

- Element Plus 组件使用项目已注册的标签、服务和指令。公共外观使用当前 HOTA Token 和组件样式。
- HOTA 内置图标、图表、IP 地址输入直接从项目的 `assets/shared/` 引入。其他 HOTA 资产按单项文件里的 `assetId` 复制并接线。

```sh
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets query-table,status-tag --check
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets query-table,status-tag
```

查询表格会同时复制 `content-state`。复制工具检查已有文件和版本，遇到改造冲突保留现有文件。项目使用复制的资产快照，升级时比较差异。运行契约见 [项目支持范围](runtime-contract.md)。

## 维护

为每个新增资产添加单项说明、分类链接和独立预览，预览按资产 ID 放在 `scripts/gallery/template/src/views/controls/<id>/index.vue`。版本、依赖、源码及复制目标登记于 [机器资产清单](asset-catalog.json)，安装和装配时由脚本读取。展台从单项说明生成详情路由和使用说明。

单项说明中的 `source` 定位预览示例。`implementation.runtime` 指出可直接使用的 Element Plus 组件，`implementation.source` 指向 HOTA 自有实现，`implementation.style` 在有独立样式入口时定位对应文件。业务页面先读 API 和最小示例，按需打开相应源码。
