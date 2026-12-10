# HOTA 项目源码

`main.js` 为标准入口、`App.vue` 负责装配。页面位于 `pages/<Page>/index.vue`，私有子组件和 API 放在该页目录。跨页共享 API 放在 `api/`。页面通过 Promise 服务读取数据，服务负责读取 `mock/` 或调用真实后台。

启用中英文时，在 `i18n/locales/` 维护同键双词典，并通过 `setLocale` 切换。业务记录由服务提供。

接入 Vue 3 与 Element Plus 2.13.1 工程时，同时复制用到的 HOTA Token、CSS、字体和其他资源（见项目根目录 `assets/`）。普通业务图标可用 `@element-plus/icons-vue`。确认来自鸿蒙图标库 HM Symbol 的浅色 SVG 保存于 `public/icons/hm-symbol/`，离线预览自动使用。
