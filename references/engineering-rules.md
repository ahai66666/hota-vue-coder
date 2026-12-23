# HOTA 工程约定

视觉与交互仅使用 HOTA 的 references/assets.md 中三类索引与对应单项说明。App.vue 加载原始 HOTA 样式。

## 四、文件组织规范

### 规则 4.1：页面一页一目录

```
src/
└── pages/
    └── DeviceList/                  # init返回的PAGE，沿用脚手架约定
        ├── index.vue                # 页面入口
        └── components/
            ├── search-form.vue      # 子组件，小写中划线命名
            └── data-table.vue
```

### 规则 4.2：组件替换时必须重新检查拆分要求

当因编译错误或其他原因更换组件时，必须重新检查新组件是否需要拆分文件。

### 规则 4.3：跨文件通信机制

**场景 1：父子组件通信（相邻层级）**

- 父传子：子组件使用 `defineProps` 定义 props。
- 子通知父：使用 `emit` 触发。

**场景 2：局部跨层上下文**

共享范围局限于同一组件树时，可使用provide/inject避免逐层透传；提供者管理修改入口。不要仅凭超过两层引入全局store。

**场景 3：跨页面或全局共享状态**

真实工程按既有状态管理方案处理；当前离线运行没有Pinia，不自行引入未映射依赖。局部状态留在拥有它的组件，子组件不直接修改父props或注入的只读状态。

---



## 六、异步数据加载规范

### 规则 6.1：无依赖请求并行，依赖请求按顺序

```js
// 无数据依赖时，避免不必要的串行等待
await getTableData()
await getInfoData()

// ✅ 正确：并行发出
await Promise.all([getTableData(), getInfoData()])

// 有依赖时按顺序，不为并行破坏参数与时序
const info = await getInfoData()
await getTableData({ ownerId: info.id })
```

---



## 八、内存管理规范

### 规则 8.1：局部注册的事件总线使用完后必须将其反注册

```js
import { onMounted, onUnmounted } from 'vue'

const customEvent1 = () => {}

onMounted(() => {
  eventBus.on('customEvent1', customEvent1)
})

onUnmounted(() => {
  eventBus.off('customEvent1', customEvent1)
})
```

### 规则 8.2：尽可能在同步创建侦听器

若在异步回调函数中创建侦听器（包括 watch、watchEffect）必须在组件卸载时手动停止。

```js
import { watch, onUnmounted } from 'vue'

let disposed = false
let unwatch

promise.then(() => {
  if (disposed) return
  unwatch = watch(source, handleChange)
})

onUnmounted(() => {
  disposed = true
  unwatch?.()
})
```

---

定时器、事件监听、ResizeObserver及手动创建的图表实例同样在卸载时取消/释放；未使用的资源不额外造清理代码。



## 九、日期处理规范

### 规则 9.1：日期处理统一用 dayjs

```js
// ✅ 正确
import dayjs from 'dayjs'
const now = dayjs()

// ❌ 错误
import moment from 'moment'
const now = moment()
```

---



## 十、国际化规范

> 国际化按用户需求启用；未要求多语言时直接写中文。预览已有可选 vue-i18n 接线，
> 以下 key/词典规则仅适用于已启用国际化的工程，不额外要求中文页面改造词典。

### 规则 10.1：禁止在代码中直接写死中英文字符串做语言显示

```js
// ✅ 正确：使用国际化 Key
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
ElMessage.success(t('msg.yieldAnalysis.success.queryOk'))

// ❌ 错误：直接写死中文
ElMessage.success('查询成功')
```

> 边界：`t()` 只包「前端决定的文案」（界面文案 + 枚举显示名），不包「后端给的数据值」。
> 对数据值 `t()` 的真实系统会把接口返回的标题/描述渲染成 key 路径——违反「对接后端页面零改动」。

### 规则 10.2：中英文文件独立且key成对一致

词典分别放 `src/i18n/locales/zh-cn.ts` 与 `en.ts`，同一key表示同一语义且两边都提供翻译；按 `msg.模块.分类.语义` 命名，至少3个点。词典过大时才按模块拆分，由语言入口聚合，遵循800行审视约定。不生成两套Vue页面，不在组件里写locale条件大对象。

公共安装接线复用i18n-scaffold；demo词典应按业务更新。安装必须先于useI18n与mount，语言状态只使用i18n的响应式locale；不复制一份locale状态。导航、校验、提示、空态、aria-label及图表界面文案都按适用场景覆盖。Element Plus内置文案通过ElConfigProvider跟随locale。中文回落不能当作英文已完成。

在模板t(key)或computed中计算翻译；避免const label=t(key)或初始化配置数组固化旧语言。切换可用性由源码自查并如实标明运行状态，不新增词典门禁。

### 规则 10.3：词典只收界面文案与枚举显示名，记录内容不进词典

判定法：对接真实后端后，这个词典条目还用得上吗？用得上才收。

```js
// ✅ 正确：枚举显示名——封闭集合 code→label，词典对接后保留（仅对齐后端 code 表）
t(`msg.event5.level.${event.level}`)      // level: 'critical' → '严重'
t(`msg.event5.status.${event.status}`)    // status: 'pending' → '待处理'

// ❌ 错误：记录内容——开放文本，存于 mock、对接后被真实数据取代
t(`msg.event5.mock.title.${event.title}`) // 真实后端标题进来 → 显示整条 key 路径
```

- 界面文案（标签/按钮/提示/空态）与枚举显示名（level/status/业务域等封闭集合）进词典；
- 记录内容（标题/描述/资源名称/人名/时长等）原样渲染，不进词典、不 `t()` 包装；
- 拿不准取值是否封闭集合时，按记录内容处理（保守口径）。

---



## 十三、服务、mock与交互

- 业务记录、统计值和图表数据只经服务层的Promise接口获取；页面专用服务可放src/pages/{PAGE}/api/，跨页面服务放src/api/，mock放对应api/mock/，由服务层消费；页面/子组件不直接import mock，也不内嵌整批模拟记录。替换真实后端时保持服务接口与返回结构。
- 菜单/栏目结构、按钮定义、枚举映射等静态UI配置可放组件或业务辅助模块，不为每个数组创建假接口。业务数据与配置混合时分离业务部分。
- 多语言仅翻译界面文案和封闭枚举，开放业务内容原样显示。若明确要求双语业务记录，由服务按locale返回或在服务层选择独立语言mock，不在页面写双语记录分支。
- 缺少真实数据时标明演示，不编造企业资历与业绩。按钮必须有实际动作/服务或明确说明未接入，不用成功toast冒充提交完成。
- 表单按rules校验，提交有pending防重复及失败反馈；请求按实际场景提供加载、空、错误和重试，不给简单页强加所有状态UI。
- 查询/重置必须同步UI与服务参数，重置/切页大小时回第一页；分页、筛选、详情使用真实关联数据。独立请求可并行，依赖请求按顺序；搜索竞态用请求序号/取消等避免旧结果覆盖。
- 模拟接口遵循同样分页/筛选/错误返回语义。界面状态在组件，后端可替换数据在服务/mock。

