import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
export function installTheme(root, bilingual) {
  const source = path.join(here,'preview/assets')
  const assets = path.join(root,'src/assets')
  const copy = (a,b) => fs.cpSync(a,b,{recursive:true})
  copy(path.join(source,'font'),path.join(assets,'font'))
  for (const file of fs.readdirSync(path.join(source,'icons'))) {
    if (file.startsWith('table-')) copy(path.join(source,'icons',file),path.join(assets,'icons',file))
  }
  fs.mkdirSync(path.join(assets,'themes'),{recursive:true})
  const css = name => fs.readFileSync(path.join(source,'style',name),'utf8').replace(/^\uFEFF/,'')
  const skins = fs.readdirSync(path.join(source,'style/element')).filter(x=>x.endsWith('.css') && x!=='base.css').sort()
  // Keep HOTA's variable bridge but use the matching EP distribution from the scaffold.
  const bridge = css('element/base.css').replace(/^:root\{--el-color-white:[^\n]+\n/,'')
  const styles = [css('base.css'),css('light.css'),css('theme.css'),bridge,...skins.map(x=>css('element/'+x))]
  fs.writeFileSync(path.join(assets,'themes/hota.css'),'.hota-tree-node-lines { --hota-tree-level: 1; }\n'+styles.join('\n'))
  fs.mkdirSync(path.join(assets,'uploads'),{recursive:true})
  if (!bilingual) return
  copy(path.join(here,'standard/scripts/preview/i18n-scaffold/i18n'),path.join(root,'src/i18n'))
  const patch = (name,fn) => {
    const f = path.join(root,'src',name)
    fs.writeFileSync(f,fn(fs.readFileSync(f,'utf8')))
  }
  patch('main.ts',s=>s.replace('app.mount(', "installI18n(app)\napp.mount(").replace("import App from", "import { installI18n } from './i18n/index.ts'\nimport App from"))
  patch('App.vue',s=>s.replace('</script>', `import { computed, getCurrentInstance } from 'vue'
import { ElConfigProvider } from 'element-plus'
import i18n, { installI18n, EP_LOCALES } from './i18n/index.ts'
import type { SupportedLocale } from './i18n/index.ts'
const app = getCurrentInstance()?.appContext.app
if (app) installI18n(app)
const epLocale = computed(() => EP_LOCALES[i18n.global.locale.value as SupportedLocale])
</script>`).replace('<Page />','<ElConfigProvider :locale="epLocale"><Page /></ElConfigProvider>'))
  const dir = path.join(root,'src/pages')
  patch('pages/'+fs.readdirSync(dir)[0]+'/index.vue',s=>{
    s=s.replace('<script setup lang="ts">',"<script setup lang=\"ts\">\nimport { useI18n } from 'vue-i18n'\nconst { t } = useI18n()")
    const labels={'演示工作台':'app.title','输入名称搜索':'search.placeholder','查询':'search.button','名称':'table.name','状态':'table.status','更新时间':'table.updatedAt','已启用':'status.enabled','已停用':'status.disabled','加载失败':'app.loadError','重试':'app.retry'}
    for(const [label,key] of Object.entries(labels)){
      const call="t('msg.demo."+key+"')"
      s=s.replaceAll(">"+label+"<",">{{ "+call+" }}<").replaceAll("'"+label+"'",call)
      for(const attr of ['placeholder','label'])s=s.replaceAll(attr+'="'+label+'"',':'+attr+'="'+call+'"')
    }
    return s
  })
  for(const lang of ['en','zh-cn'])patch('i18n/locales/'+lang+'.ts',s=>s.replace('const messages: Record<string, string> = {',"const messages: Record<string, string> = {\n  'msg.demo.app.loadError': '"+(lang==='en'?'Loading failed':'加载失败')+"',\n  'msg.demo.app.retry': '"+(lang==='en'?'Retry':'重试')+"',"))
}
