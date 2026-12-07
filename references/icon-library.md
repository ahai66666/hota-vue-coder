# HOTA 图标库

- **业务页面先按用途查库，再引用 ID。** 在项目根目录查看 `assets/icons/catalog.json`，或从 Skill 运行 `node "<skillDir>/scripts/preview-icons.mjs" --list`。搜索、筛选、展开、账号、反馈分别用相应 ID；不要按图片相似度猜名或拿通用图标替代品牌和状态。
- 从项目 `assets/shared/icon.js` 导入并注册 Icon，例如 `<Icon name="search" size="var(--size_level8)" :stroke-width="1.5" />`。图标按钮的可访问名称放在按钮上，不放在图标上。装饰容器可以引用 `folder-filled` 或 `server-filled`，不写内联 SVG。
- 动态来源（如 `:name="action.icon"`）把所有可能 ID 写进 `hota-project.json` 的 `icons.include`；无须为全是字面量的简单二选一重复登记。只使用实际需要的 ID，不把整个 Lucide 字库当作 HOTA 资产。
- 表格排序、筛选的不同状态由现有皮肤自动引用图标库文件；对话框状态用明确的 `dialog-*`；HOTA Server 品牌位用 `brand-hota-server`。Element Plus 自带且 HOTA 未覆盖的 UI 图标继续由 Element Plus 管理；背景、示例图片和未被引用的旧演示素材不纳入业务图标。
- 在组件预览的「图标库」中按名称、场景、别名或 ID 搜索。需要独立离线图册时运行：`node "<skillDir>/scripts/preview-icons.mjs" --out "<不存在的路径>/hota-icon-library.html"`。父目录须已存在。图册支持搜索、分类、复制 ID 和下载单个 SVG/PNG。图册是生成结果，不在里面加图标。

## 补充图标

维护 Skill 的 `scripts/preview/assets/icons/catalog.json`（不要直接改已生成的预览）。使用唯一的 kebab-case ID，并写清中文用途和分类。aliases 记录常用搜索词，usage 写适用场景以及必要的易混淆用法。组件原生交互图标在对应的单项资产说明中注明。优先复用现有 ID。

- 使用已随包提供的 Lucide 图形：加入 `{"id":"已有 Lucide ID","label":"中文用途","category":"操作","kind":"lucide"}`。
- 自带 SVG/PNG：把经确认可用的文件放入同一个 `icons/` 目录，写入 `kind: "file"` 和 `file`，文件名使用带扩展名的英文小写短横线格式。用 Icon 引用登记 ID；这类文件保留源色。如需继承当前颜色，按已有 `kind: "glyph"` 的节点格式维护，并在不同色阶和背景实测。
- 引入第三方图标时，在对应条目中记录来源 URL、原始资源名及许可依据。HarmonyOS 的 sys.symbol.* 供原生组件引用；导入 Vue 图标库的素材需要可本地渲染，并已确认允许随项目分发。
- 运行 `preview-icons.mjs --list` 和维护测试；用一个实际组件验证颜色、尺寸、交互状态及断网预览。修改完成后重新生成图册。
- 新项目会拷贝完整的本地图标登记和图形，不需要访问 Skill 目录或外网。旧项目保留自己的快照；旧快照仍可按旧规则构建。要使用新版图标库或更新引用它的资产，请先在新 HOTA 脚手架中验证，再择机迁移旧项目，不覆盖现有修改。
