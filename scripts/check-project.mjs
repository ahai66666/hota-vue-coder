import fs from 'node:fs'
import path from 'node:path'
import {listFiles,slash} from './project.mjs'
const args=process.argv.slice(2)
if(!args.includes('--dir'))throw Error('Use --dir project')
const src=path.resolve(args[args.indexOf('--dir')+1],'src')
const files=listFiles(src).map(f=>slash(path.relative(src,f)))
const read=f=>fs.readFileSync(path.join(src,f),'utf8')
const pages=files.filter(f=>/^pages\/[^/]+\/index\.vue$/.test(f))
if(!pages.length)throw Error('Missing page entry')
for(const file of files.filter(f=>/\.(vue|m?[jt]s)$/.test(f))){
  const content=read(file)
  if(!/(^|\/)api\//.test(file)&&/(?:from\s*|import\s*\(?\s*)['"][^'"]*\/mock\//.test(content))throw Error('Direct mock access: '+file)
  if(file.includes('/mock/')&&!/-data\.[jt]s$/.test(file))console.warn('Review mock name:',file)
  if(/^components\/(Hota|AdvancedFilter|AsideBlock|ButtonActions|CollapsibleMenu|FormBlock|HeaderBlock|PageHeader|ReadOnlyForm|SearchInput|SectionCard|StatusTag|table\/|tag\/|menu\/|card-block\/|card-group\/)/.test(file)){
    const bizKeys=[...content.matchAll(/msg\.(?!hota\.)[\w.-]+/g)].map(m=>m[0])
    if(bizKeys.length)console.warn('Shared component uses business i18n key:',file,bizKeys[0])
  }
}
if(files.some(f=>f.startsWith('i18n/'))){
  const readLocale=lang=>files.includes('i18n/locales/'+lang+'.ts')?read('i18n/locales/'+lang+'.ts'):read('i18n/locales/'+lang+'.js')
  const keys=lang=>[...readLocale(lang).matchAll(/['"](msg\.[\w.-]+)['"]\s*:/g)].map(m=>m[1]).sort()
  const zh=keys('zh-cn'),en=keys('en')
  if(!zh.length||new Set(zh).size!==zh.length||zh.join()!==en.join())throw Error('Check locale keys')
  const mainEntry=files.includes('main.ts')?read('main.ts'):read('main.js')
  if(!mainEntry.includes('installI18n')||!read('App.vue').includes('installI18n'))throw Error('Missing locale setup')
  console.log('Locale pairs:',zh.length)
}
console.log('Pages:',pages.join(', '))
