// ============================================================
// 真实工程接入入口（预览不执行此文件；预览由 index.hotal.html 加载）
// 依赖：vue@^3.4、element-plus@^2.13.5、@element-plus/icons-vue@^2.3、dayjs@^1.11、less@^4.2（组件按需使用 Less）
//       （国际化按需启用，启用时另装 vue-i18n@^9.14 并接 src/i18n/）
// ============================================================
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
// App.vue 加载 HOTA 主题。
import App from './App.vue'

const app = createApp(App)
// EP 组件内置文案（分页等）默认中文；启用国际化后改由 App.vue 的 ElConfigProvider 跟随语言
app.use(ElementPlus, { locale: zhCn })
app.mount('#app')
