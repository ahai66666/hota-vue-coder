import {componentLayout} from './component-layout.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripTypeScriptTypes } from 'node:module'
import { assertNoLinks, slash } from './project.mjs'
const skill=fileURLToPath(new URL('../',import.meta.url))
const args=process.argv.slice(2)
const option=k=>args.includes(k)?args[args.indexOf(k)+1]:undefined
const root=fs.realpathSync(option('--dir'))
const read=f=>fs.readFileSync(f,'utf8')
const catalog=JSON.parse(read(path.join(skill,'references/asset-catalog.json'))).assets
let layout=componentLayout(catalog)
const sources=new Map(catalog.flatMap(a=>(a.files||[]).map(f=>[f.target,path.join(skill,f.source)])))
const guides=new Map(JSON.parse(read(path.join(skill,'references/guide-index.json'))).map(g=>[g.id,g.path]))
const planned=new Map()
const entries=[]
function follow(target) {
  if(planned.has(target))return
  const src=sources.get(target)
  if(!src)throw Error('Missing HOTA dependency '+target)
  const out=path.resolve(root,layout.output(target))
  if(layout.output(target)!==target && fs.existsSync(path.join(root,target)))throw Error('Existing nested component: '+target+' — migrate it before copying')
  assertNoLinks(root,out)
  let body=read(src)
  if(target.endsWith('.vue'))body=body.replace(/<script lang="ts">([\s\S]*?)<\/script>/g,(_,code)=>
    '<script>\n'+stripTypeScriptTypes(code,{mode:'transform'}).trim()+'\n</script>')
  const imports=body
  body=layout.rewrite(target,body)
  body=body.replace(/(["'])(?:\.\.\/)+assets\/shared\/icon\.js\1/g,()=>JSON.stringify(slash(path.relative(path.dirname(out),path.join(root,'src/assets/icon.js')))))
  if(fs.existsSync(out)&&read(out)!==body)throw Error('ASSET_CONFLICT: '+target+' (keep project customizations)')
  planned.set(target,body)
  for(const [,spec] of imports.matchAll(/from\s*['"](\.[^'"]+\.vue)['"]/g))follow(path.posix.normalize(path.posix.join(path.posix.dirname(target),spec)))
}
for(const requested of option('--assets').split(',')){
  const id=layout.source(requested)
  const guide=guides.has(id)?JSON.parse(read(path.join(skill,guides.get(id)))):null
  const asset=catalog.find(a=>a.id===(guide?.assetId||id))
  const exact=asset?.files?.find(f=>f.source===guide?.implementation?.source)
  const entry=exact?.target||asset?.files?.find(f=>f.target.endsWith('/index.vue'))?.target||asset?.files?.[0]?.target
  if(!asset&&!sources.has(id))throw Error('Unknown asset '+id)
  if(!entry&&asset?.kind==='builtin'){console.log(id,asset.runtimeTag||asset.runtimeExport||asset.runtimeDirective,guide?.when);continue}
  if(!exact&&asset?.files?.length>1&&!entry?.endsWith('/index.vue'))throw Error('Select a specific variant ID or src/... path for '+id)
  entries.push(entry||id)
  console.log(id,guide?.when||'')
}
const owner=option('--page')
if(owner){
  if(!/^[A-Z][A-Za-z0-9]*$/.test(owner))throw Error('Expected --page PageName')
  const paths=new Map()
  for(const entry of entries){
    if(!entry.startsWith('src/components/'))throw Error('Only component and Block entries can be page-local')
    const shared=layout.output(entry)
    const name=path.posix.basename(shared,'.vue')
    const local=(name==='index'?path.posix.basename(path.posix.dirname(shared)):name).replace(/([a-z0-9])([A-Z])/g,'$1-$2').toLowerCase()
    if(fs.existsSync(path.join(root,shared)))throw Error('Already shared: '+shared+' — reuse or migrate its callers')
    paths.set(entry,'src/pages/'+owner+'/components/'+local+'.vue')
  }
  if(new Set(paths.values()).size!==paths.size)throw Error('Duplicate local name')
  layout=componentLayout(catalog,paths)
}
entries.forEach(follow)
if(!args.includes('--check')){
  for(const [name,body] of planned){
    const file=path.join(root,layout.output(name))
    if(!fs.existsSync(file)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body,{flag:'wx'})}
  }
  const { prepareIcons }=await import('./prepare-icons.mjs')
  prepareIcons(root)
}
console.log('RESULT: OK\nFILES: '+[...planned.keys()].map(layout.output).join(', '))
