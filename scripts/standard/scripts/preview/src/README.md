# HOTA Vue 3 + TypeScript 页面交付件

本目录即生成产物，可直接拷入 Vue 3.5.18 + TypeScript 5.4.5 + Element Plus 2.13.1 工程。

## 技术栈基线

- Vue：`3.5.18`（Composition API + `<script setup lang="ts">`）
- TypeScript：`5.4.5`
- Element Plus：`2.13.1`、`@element-plus/icons-vue`：`2.3.2`
- vue-i18n：`11.2.8`（按需启用）
- ECharts：`6.1.0`
- 样式：原生 CSS + CSS Variables（无 Less/Sass 依赖）
- 兼容工程参考：`vite@^5.0.0`、`@vitejs/plugin-vue@^5.0.0`、`vue-tsc@^1.8.0`

## 目录结构

- `src/main.ts`：真实工程入口示例
- `src/App.vue`：应用壳（单点导入 `src/assets/themes/hota.css`）
- `src/pages/{Page}/index.vue`：页面入口，局部组件放同目录 `components/`
- `src/components/`：HOTA 公共组件（保持源码一致，方便研发复用）与跨页业务组件
- `src/api/`：Promise 业务服务；`src/api/mock/` 为演示数据，接真实后端时删除
- `src/i18n/`：按需国际化（`zh-cn.ts` 与 `en.ts` 成对维护）

## 离线预览与接入

1. 双击同级 `index.hotal.html` 即可在浏览器离线预览（需保留同级 `public/` 与 `preview-data.js`）。
2. 安装依赖（若工程尚未安装）：`npm i vue@3.5.18 element-plus@2.13.1 @element-plus/icons-vue@2.3.2 echarts@6.1.0 dayjs`（双语工程另装 `vue-i18n@11.2.8`）。
3. 接入正式工程时，删除 `src/api/mock/` 并替换 `src/api/*.ts` 中的异步服务实现即可。
