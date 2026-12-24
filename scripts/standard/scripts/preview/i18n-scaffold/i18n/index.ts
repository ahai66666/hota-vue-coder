// ============================================================
// i18n 装配（vue-i18n@11.2.8）
// 词典放 ./locales/{locale}.ts；页面里 const { t } = useI18n()。
// key 命名：msg.{页面}.{分类}.{语义}，至少 3 个点。
// 切换语言：从本模块导入 setLocale / getLocale / 默认导出 i18n。
// Element Plus 组件内置文案经 epLocale 提供，在 App.vue 用 ElConfigProvider 跟随语言。
// ============================================================
import type { App } from 'vue'
import { createI18n } from 'vue-i18n'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import messagesZhCn from './locales/zh-cn.ts'
import messagesEn from './locales/en.ts'

export type SupportedLocale = 'zh-cn' | 'en'

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['zh-cn', 'en']

export const EP_LOCALES: Record<SupportedLocale, typeof zhCn> = {
  'zh-cn': zhCn,
  en,
}

function getInitialLocale(): SupportedLocale {
  try {
    const saved = localStorage.getItem('uxproto-locale') as SupportedLocale | null
    return saved && SUPPORTED_LOCALES.includes(saved) ? saved : 'zh-cn'
  } catch {
    return 'zh-cn'
  }
}

const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'zh-cn',
  messages: { 'zh-cn': messagesZhCn, en: messagesEn },
})

export function setLocale(locale: SupportedLocale): void {
  if (!SUPPORTED_LOCALES.includes(locale)) return
  i18n.global.locale.value = locale
  try {
    localStorage.setItem('uxproto-locale', locale)
  } catch {
    // 持久化失败不影响本次切换
  }
}

export function getLocale(): SupportedLocale {
  return i18n.global.locale.value as SupportedLocale
}

export default i18n

const HOTA_LABEL_KEYS = [
  'all',
  'cancel',
  'close',
  'confirm',
  'reset',
  'edit',
  'delete',
  'remove',
  'expand',
  'collapse',
  'advancedFilter',
  'selectedFilters',
  'selectPlaceholder',
  'filterActions',
  'saveFilter',
  'searchScope',
  'search',
  'keywordSearch',
  'searchPlaceholder',
  'index',
  'checkbox',
  'operation',
  'moreActions',
  'columnSettings',
  'visibleColumns',
  'dragReorder',
  'copy',
  'copied',
  'copyFailed',
  'uploadDropHint',
  'uploadSelectHint',
  'periodSuffix',
  'peak',
  'expandNav',
  'collapseNav',
  'accountManagement',
  'passwordManagement',
  'logout',
  'administrator',
  'tableCard',
  'tableSearch',
  'batchActions',
  'noData',
  'deviceDetails',
  'serialNumberPrefix',
  'systemVersionPrefix',
  'basicInfo',
  'deviceStatus',
  'deviceInfo',
  'groupMembership',
  'noGroups',
  'staticGroup',
  'dynamicGroup',
  'remarks',
  'upgradeLogs',
  'noUpgradeLogs',
  'userLogs',
  'noUserLogs',
  'joinGroup',
  'groupNameCol',
  'groupTypeCol',
  'groupLevelCol',
  'joinedAtCol',
  'timeCol',
  'versionCol',
  'resultCol',
  'userCol',
  'stateInitial',
  'stateLoading',
  'stateFiltered',
  'stateError',
  'stateForbidden',
  'taskProgress',
  'taskCompleted',
  'taskActions',
  'nextStep',
  'prevStep',
  'submit',
] as const

export interface HotaLabels extends Partial<Record<typeof HOTA_LABEL_KEYS[number], string>> {
  selected: (count: number) => string
  resizeColumn: (title: string) => string
  moveColumn: (title: string) => string
  viewDetail: (name: string) => string
}

function createHotaLabels(): HotaLabels {
  const labels: HotaLabels = {
    selected: (count: number) => translate('msg.hota.ui.selected', { count }),
    resizeColumn: (title: string) => translate('msg.hota.ui.resizeColumn', { title }),
    moveColumn: (title: string) => translate('msg.hota.ui.moveColumn', { title }),
    viewDetail: (name: string) => translate('msg.hota.ui.viewDetail', { name }),
  }
  for (const key of HOTA_LABEL_KEYS) {
    Object.defineProperty(labels, key, {
      enumerable: true,
      get: () => translate(`msg.hota.ui.${key}`),
    })
  }
  return labels
}

const installedApps = new WeakSet<App>()

export function installI18n(app: App): void {
  if (!installedApps.has(app)) {
    app.use(i18n)
    app.provide('hotaLabels', createHotaLabels())
    installedApps.add(app)
  }
}

export function translate(key: string, params?: Record<string, unknown>): string {
  return String(i18n.global.t(key, params || {}))
}
