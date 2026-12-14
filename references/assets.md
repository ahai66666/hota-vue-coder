# HOTA 产品资产库

这是复用组件、Block 和 Pattern 的统一入口。使用三层目录，先选用途，再打开分类页，最后只读取要用的一个或几个条目。明确资产 ID 时，按 `references/product-assets/*/<id>.json` 定位唯一的单项文件。页面任务先用此入口选主要资产，只展开相关条目。

| 分类 | 按用途查找 |
| --- | --- |
| [基础与布局](product-assets/basic/index.md) | 按钮、容器、卡片、栅格、图标 |
| [表单与选择](product-assets/forms/index.md) | 输入、选择、开关、表单 |
| [数据展示](product-assets/data/index.md) | 表格、标签、图表、空状态 |
| [导航](product-assets/navigation/index.md) | 菜单、页签、面包屑、步骤 |
| [反馈与引导](product-assets/feedback/index.md) | 弹窗、提示、加载、引导 |
| [其他](product-assets/other/index.md) | 分割线 |
| [Block 区块](product-assets/blocks/index.md) | 按钮组、页头、侧栏、卡片 |
| [Pattern 模式](product-assets/patterns/index.md) | 一级、二级、三级页面和分步式任务 |

## 图标库

操作、导航、反馈与装饰图标统一在 [HOTA 图标库](icon-library.md) 按用途查找。组件内置的表格图标随皮肤引用，页面不用重复插入。

## 打开组件预览

在 HOTA 技能目录运行以下命令，并保持进程运行。

```sh
node scripts/preview-components.mjs
```

打开 [组件预览展台](http://127.0.0.1:4173/)，可从左侧「设计基础」打开 [图标库](http://127.0.0.1:4173/#icon-library)，或在上方任一分类中点击资产所在行的「网页预览」。已知资产 ID 时，将单项说明中的 `preview` 路由接在展台地址后，例如 [Select · 选择器](http://127.0.0.1:4173/#controls/select)。

如果 4173 端口已占用，可运行 `node scripts/preview-components.mjs --port 4174`，并把预览链接中的端口改为 4174。

## 按任务选资产

先判断是否需要完整页面骨架或流程（Pattern），再选择可复用的业务组合（Block），最后补齐单个控件。已有页面只改相关区域时，直接从对应 Block 或组件查起。

| 场景 | 使用 |
| --- | --- |
| 主导航首页、列表与独立详情 | 主导航直达的首页和列表用 [一级页面](product-assets/patterns/first-level-page.json)。独立详情按面包屑层级使用 [二级页面](product-assets/patterns/second-level-page.json) 或 [三级页面](product-assets/patterns/third-level-page.json)。在当前列表临时查看记录并保留列表状态时，使用 [抽屉式页面](product-assets/patterns/drawer-page.json)。 |
| 按顺序填写、校验并最终确认；仅展示当前进度 | 前者用 [分步式任务](product-assets/patterns/step-task.json)，后者用 [步骤条](product-assets/navigation/steps.json)。 |
| 关键词或指定搜索范围；按多个字段筛选 | 前者用 [Search](product-assets/forms/search-input.json)，后者用 [Advanced Filter](product-assets/forms/advanced-filter.json)。 |
| 表单校验与提交；按字段配置一组输入或只读展示；仅查看键值 | 分别用 [Form](product-assets/forms/form.json)、[Form Block](product-assets/blocks/form-block.json)、[Read-only Form](product-assets/forms/read-only-form.json)。 |
| 通用卡片容器；复用设备表格或图表卡；组合卡片页签、分组树与设备卡片 | 分别用 [Section Card](product-assets/basic/section-card.json)、[Card Block](product-assets/blocks/card-block.json)、[Card Group](product-assets/blocks/card-group.json)。 |
| 普通数据表格；大量记录的虚拟化表格 | 分别使用 [Table](product-assets/data/table.json) 和 [Virtualized Table](product-assets/data/table-v2.json)，统一使用表头分隔线调宽及溢出列设置。 |
| 用文字页签切换表格类别；用「全部」和各类型的数量卡片筛选同一张表格 | 分别用 [Card Block 的带页签设备表格](product-assets/blocks/tabbed-device-table-card.json)和 [Card Group 的统计页签](product-assets/blocks/device-statistic-tabs.json)。 |
| 在同一层切换内容；弹出操作列表；原位展开补充内容 | 分别用 [Tabs](product-assets/navigation/tabs.json)、[Dropdown](product-assets/navigation/dropdown.json)、[Collapsible Menu](product-assets/navigation/collapsible-menu.json)。 |
| 一个独立操作；多项操作需要统一尺寸、顺序和对齐 | 分别用 [Button](product-assets/basic/button.json)和 [Button Actions](product-assets/blocks/button-actions.json)。 |

打开单项说明后先读 `when`、`use` 与 `api`。按任务查看 `parts`、`setup` 和最小 `example`，需要完整示例时再打开 `exampleFile`。如需找带页签设备表格，可直接读 [单项说明](product-assets/blocks/tabbed-device-table-card.json)。需要高级筛选时再读对应组件。

## 装配

如果任务同时需要页面骨架和业务区块，可参考 [一级页面加设备统计页签](asset-selection.md#组合示例) 的两项装配示例。跨工具使用时，为 AI 提供完整技能目录及读取权限，入口文件、单项说明、脚本和 Vue 资产均位于其中。

- Element Plus 组件使用项目已注册的标签、服务和指令。公共外观使用当前 HOTA Token 和组件样式。
- HOTA 内置图标、图表、IP 地址输入直接从项目的 `assets/shared/` 引入。其他 HOTA 资产按单项文件里的 `assetId` 复制并接线。

```sh
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,status-tag,content-state --check
node "<skillDir>/scripts/copy-assets.mjs" --dir "<project>" --assets first-level-page,status-tag,content-state
```

此示例显式选择 `content-state`，它不是一级页面骨架的自动依赖；不需要内容状态时不选。复制工具检查已有文件和版本，遇到改造冲突保留现有文件。项目使用复制的资产快照，升级时比较差异。运行契约见 [项目支持范围](runtime-contract.md)。

## 维护

为每个新增资产添加单项说明、分类链接和独立预览，预览按资产 ID 放在 `scripts/gallery/template/src/views/controls/<id>/index.vue`。独立选用的变体用单独的说明 ID，在 `parent` 中标出主资产，共用原有展台示例和 `assetId` 时可直接引用。版本、依赖、源码及复制目标登记于 [机器资产清单](asset-catalog.json)，安装和装配时由脚本读取。展台从单项说明生成详情路由和使用说明。

单项说明中的 `source` 定位预览示例。`implementation.runtime` 指出可直接使用的 Element Plus 组件，`implementation.source` 指向 HOTA 自有实现，`implementation.style` 在有独立样式入口时定位对应文件。业务示例引用项目内可导入的组件。单项说明如引用只在展台使用的辅助组件，应明确位置，并提供可用于业务页面的写法。
