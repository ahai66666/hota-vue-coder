# 页面交接

- 预览入口：index.page.html。请携带整个目录，HTML 仍依赖 assets 中的本地运行库、字体和图片。
- 源码：app.vue、app.css、src/；业务数据经 src/api/ 的 Promise 服务提供，mock 放在对应 api/mock/。
- 修改源码后需重新运行 hota-vue-coder 的 build.mjs 与 verify-build.mjs；不要直接改预览 HTML。
- hota-project.json 记录初始资源版本、在线图标开关与已复制资产；build-info.json 记录本次构建输入，用于发现过期预览。
- 资源是项目独立副本。不要用另一个项目的 assets 覆盖；公共改进应回到技能中维护，再按差异升级。
- 接入真实工程：保留组件、样式、Token 与需要的图片；在已有 Vue 3 + Element Plus 2.13.5 工程中装配入口。shared/chart.js 依赖全局 echarts，shared/icon.js 的 Lucide 数据由预览构建注入；迁移时分别接入工程中的 echarts 和图标数据/组件，不能只复制这两个文件。
- 预览构建仅移除可擦除 TypeScript 语法，不做类型检查。正式工程请使用已有类型检查流程。
