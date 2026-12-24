# HOTA 动效规范

- 使用主题变量。悬停、淡入和图标切换用 `--motion-duration-fast`（140ms），数字、页签和局部展开用 `--motion-duration-base`（240ms），侧栏或描边绘制用 `--motion-duration-slow`（400ms）。
- 默认用 `--motion-ease-standard`。仅小图标、拖入提示等短反馈可用 `--motion-ease-spring`。明确列出过渡属性，避免 all、循环装饰、整表重播和延迟提交。颜色沿用 HOTA 语义变量。
- 数值频繁刷新时传 `:animated="false"`。复制只在写入成功后显示对勾。行内告警用 `<div class="hota-inline-alert" :aria-hidden="closed" :inert="closed"><div><ElAlert ... /></div></div>`。保留无内边距的内层容器，关闭时转移焦点，外层折叠完成前不要卸载。
- 系统设置 `prefers-reduced-motion: reduce` 时主题统一取消过渡。位移效果放入 no-preference，脚本直接显示目标值。功能、提示和焦点不能依赖动画结束事件。
- Vue 在 onBeforeUnmount 中取消计时器、rAF、媒体查询监听和观察器，异步回调需忽略过期结果。验证快速重复操作、键盘操作和运行中切换减少动态效果。
- 菜单与侧栏采用 [Lucian UX/UI Prompt #417](https://lucianlabs.dev/uxui-prompt/#417) 的折叠时序。直接绑定 HotaMenu 的 collapsed，业务层无需延时。FirstLevelPage 负责 600ms 栏宽过渡，HotaMenu 负责文字退场及 550ms 激活滑块。自定义菜单插槽沿用 ElMenuItem 和 ElSubMenu，文字加 hota-menu-motion__label，前置图标加 hota-menu-leading-icon。配色沿用 HOTA Token。
- [Lucian #449 Pagination](https://lucianlabs.dev/uxui-prompt/#449) 由 HotaPagination 跟踪 ElPagination 当前页，胶囊滑动与挤压 550ms，页码窗口滚入 400ms、滚出 300ms。业务层直接绑定页码和每页条数。
