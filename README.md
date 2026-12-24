# HOTA Vue Coder

HOTA 的 Vue 3、Element Plus 和 TypeScript 设计资产库，提供组件、业务区块（Block）、页面模式（Pattern）和本地预览。AI 从 [SKILL.md](SKILL.md) 进入，按任务查阅 [产品资产总目录](references/assets.md)。

## 仓库目录

- [components/](references/components_index.md) 基础控件、分类说明与 HOTA 自有实现
- [blocks/](references/blocks_index.md) 业务组合、变体和源码
- [patterns/](references/patterns_index.md) 页面骨架、流程和源码
- [references/](references/assets.md) 用途索引、设计与工程规范
- [scripts/](scripts/) 检索、装配、构建和组件展台
- [preview/](preview/index.hotal.html) 可双击打开的组件、Block、Pattern 预览
- agents/ 宿主展示元数据

## 从哪里找一个资产

文档按 **总入口 → 分类索引 → 单项 JSON** 组织。分类目录的 `index.md` 说明适用场景并链接到单项说明和预览。

| 想找什么 | 使用说明 | 源码在哪 |
| --- | --- | --- |
| 按钮、表格、选择器等基础组件 | [总目录](references/assets.md)下对应分类的索引与单项 JSON | 标准组件使用项目注册的 Element Plus 标签。HOTA 自有组件在 [components/](components/)，公共样式在 [scripts/preview/assets/style/](scripts/preview/assets/style/) |
| Card Group、Form Block、Header、Aside 等业务组合 | [Block 分类索引](blocks/index.md) | [blocks/](blocks/) 下的对应目录，例如 [card-group/](blocks/card-group/) |
| 一级、二级、三级页面和分步式任务 | [Pattern 分类索引](patterns/index.md) | [patterns/](patterns/) 下的对应目录，例如 [first-level-page/](patterns/first-level-page/) |
| 图标名称、使用场景和可引用 ID | [图标使用规则](references/icon-library.md) | [图标登记表](scripts/preview/assets/icons/catalog.json)、同目录素材和[共享 Icon 源码](scripts/preview/assets/shared/icon.js) |
| 预览站里的交互示例 | 单项 JSON 的 `preview` 是预览路由，`source` 指向示例文件 | [scripts/gallery/template/src/views/controls/](scripts/gallery/template/src/views/controls/) |

以「一级页面 + 设备统计页签」为例，分别查阅 [一级页面说明](patterns/first-level-page.json)和[设备统计页签说明](blocks/device-statistic-tabs.json)。新工程装配时使用 `first-level-page,device-statistic-tabs`。旧版兼容工程使用 `first-level-page,card-group`，详见 [组合示例](references/asset-selection.md#组合示例)。

## 维护验证

每次更新组件、Block、Pattern、设计变量、图标、示例或说明后，在 Skill 根目录运行 `node scripts/index-guides.mjs`。脚本先更新索引，再生成 `preview/index.hotal.html` 和配套资源，输出 HTML_PATH 后退出。需要输出到其他位置时可用 `--out <目录>` 指定。构建失败时修复后重新运行。

## 打开预览

### 离线预览

直接双击 Skill 内的 `preview/index.hotal.html` 即可浏览组件、Block、Pattern 和图标库，无需启动服务。分享或下载 Skill 时请保留整个 `preview/` 目录，其中包含 HTML 和配套的 `assets/`。资产维护命令会重建此预览，打开中的页面刷新后显示最新内容。

### 实时预览

在仓库根目录运行以下命令。

```sh
node scripts/preview-components.mjs
```

打开 [HOTA 组件预览](http://127.0.0.1:4173/)。在左侧「设计基础」下打开 [图标库](http://127.0.0.1:4173/#icon-library)。组件、Block 和 Pattern 的分类索引也提供单项预览链接。

在其他 AI 工具中安装时，请用新安装的完整目录运行以上脚本，并打开终端打印的地址。预览由该进程启动时所在的 Skill 版本构建。如果旧预览仍占用 4173，可以用 `node scripts/preview-components.mjs --port 4187` 单独启动，再打开 `http://127.0.0.1:4187/#icon-library`。

## 旧版兼容工程目录

新工程按 [SKILL.md](SKILL.md) 交付。

装配后的项目使用自己的资源副本。业务 Vue 文件从项目目录导入组件和视图。

| 生成项目中的路径 | 用途 |
| --- | --- |
| `src/App.vue`、`src/main.js` | 页面装配和标准 Vue 入口 |
| `src/pages/<Page>/` | 页面入口、局部组件和页面专用服务 |
| `src/api/mock/` | 跨页服务的演示数据 |
| `src/i18n/locales/` | 按需生成的中英文词典 |
| `public/library/` | Element Plus 2.13.1 等本地运行库 |
| `src/components/` | 已装配的 HOTA 组件和 Block |
| `src/views/` | 已装配的 Pattern 和项目页面 |
| `assets/` | 当前项目使用的 Token、样式和 HOTA 资产 |
| `hota-project.json` | 项目配置和资产装配记录 |
| `hota-asset-plan.json` | 记录选用了哪些资产，以及在哪个 Vue 文件里使用 |
| `index.hotal.html` | 构建生成的离线页面，打开时保留同目录的 `assets/` 和 `public/` |

项目装配以 [实际登记的复制路径](references/asset-catalog.json)为准。首次使用请从 [SKILL.md 的运行与交付](SKILL.md#运行与交付)开始。
