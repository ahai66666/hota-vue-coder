# 按需国际化

初始化加 --i18n。预览和真实入口共用 src/i18n。维护 locales/zh-cn.js 和 en.js，使用相同的 msg.模块.分类.语义 键。通过 ElConfigProvider 同步 Element Plus 语言，按需求显示切换入口。语言切换不改变 HOTA 样式。
