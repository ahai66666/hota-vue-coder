import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {listFiles,assertNoLinks} from './project.mjs'
const assets=fileURLToPath(new URL('./preview/assets/',import.meta.url))
const names={
  'server':'Monitor','server-filled':'Platform','folder':'Folder','folder-filled':'FolderOpened',
  'dialog-info':'InfoFilled','dialog-success':'SuccessFilled','dialog-warning':'WarningFilled','dialog-error':'CircleCloseFilled',
  'panel-left-open':'Expand','panel-left-close':'Fold','circle-user-round':'User','file-up':'Upload',
  'grip-vertical':'Rank','chevron-down':'ArrowDown','file-text':'Document','folder-input':'FolderAdd',
  'list-checks':'List','scroll-text':'Tickets','trash-2':'Delete','x':'Close','house':'House',
  'settings':'Setting','package':'Box','pencil':'EditPen','funnel':'Filter','search':'Search',
  'plus':'Plus','ellipsis':'MoreFilled','check':'Check','eye':'View','clock':'Clock','remove':'Remove'
}
export function prepareIcons(root){
  const dir=path.join(root,'src/assets')
  const file=path.join(dir,'icon.js')
  assertNoLinks(root,file)
  const read=f=>fs.readFileSync(f,'utf8')
  const text=listFiles(path.join(root,'src')).filter(f=>/\.(vue|m?js)$/.test(f)&&f!==file).map(read).join('\n')
  if(!text.includes('assets/icon.js'))return
  const brand=text.includes('brand-hota-server')
  const decor=text.includes('DecorativeIcon')
  const used=Object.entries(names).filter(([name])=>text.includes('"'+name+'"')||text.includes("'"+name+"'")||(decor&&name==='folder-filled'))
  const imports=[...new Set(used.map(([,name])=>name))].sort()
  const marker='// Generated HOTA icon adapter'
  if(fs.existsSync(file)&&!read(file).startsWith(marker))throw Error('Custom icon.js retained. Merge before generating icons.')
  const logo=path.join(dir,'hota-server-logo.png')
  if(brand&&!fs.existsSync(logo))fs.copyFileSync(path.join(assets,'icons/hota-server-logo.png'),logo)
  const module=fs.existsSync(path.join(dir,'icons/entry.js'))?'./icons/entry.js':'@element-plus/icons-vue'
  const code=[
    marker,"import { h } from 'vue'",
    brand?"import logo from './hota-server-logo.png'":'',
    "import { "+imports.join(', ')+" } from '"+module+"'",
    'const icons = { '+used.map(([key,value])=>JSON.stringify(key)+': '+value).join(', ')+' }',
    "export const Icon = { props: { name: String, size: [Number,String], color: String, strokeWidth: [Number,String] },",
    "  render() { const size = typeof this.size === 'number' ? this.size+'px' : this.size || '1em'",
    "    const style = {width:size,height:size,color:this.color,flex:'none',verticalAlign:'middle'}",
    brand?"    if(this.name==='brand-hota-server')return h('img',{src:logo,alt:'',style:{...style,width:'auto'}})":'',
    "    const glyph = icons[this.name]",
    "    return glyph ? h(glyph,{style,'aria-hidden':'true'}) : null",
    "  }","}",
    decor?read(path.join(assets,'shared/icon.js')).split('export const decorativeIconTones').slice(1).map(s=>'export const decorativeIconTones'+s).join(''):''
  ].join('\n')
  fs.writeFileSync(file,code)
}
