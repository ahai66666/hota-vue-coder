import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
const here = path.dirname(fileURLToPath(import.meta.url))
export async function run(task) {
  const args = process.argv.slice(2)
  const dirIndex = args.findIndex(a=>a==='--dir'||a==='-d')
  const root = dirIndex>=0 && args[dirIndex+1] ? path.resolve(args[dirIndex+1]) : ''
  if (args.includes('--legacy-layout') || (root && fs.existsSync(path.join(root,'hota-project.json')) && !fs.existsSync(path.join(root,'src/assets/themes/hota.css')))) {
    return import('./legacy-'+task+'.mjs')
  }
  if(task==='copy-assets')return import('./select-assets.mjs')
  if(task==='package'){
    if(!root || !fs.existsSync(path.join(root,'preview-data.js')))throw Error('Build the project first')
    const out=path.resolve(args.includes('--out')?args[args.indexOf('--out')+1]:root+'-delivery')
    if(out.startsWith(root+path.sep))throw Error('Choose an output outside the source')
    fs.mkdirSync(out)
    for(const file of ['index.hotal.html','preview-data.js','src','public'])fs.cpSync(path.join(root,file),path.join(out,file),{recursive:true})
    console.log('RESULT: OK\nHTML_PATH: '+path.join(out,'index.hotal.html'))
    return
  }
  const invoke=(name,params)=>{
    const child=spawnSync(process.execPath,[path.join(here,'standard/scripts',name+'.mjs'),...params],{stdio:'inherit'})
    if(child.status!==0) process.exit(child.status||1)
  }
  if(task==='init'){
    const get=k=>args.includes(k)?args[args.indexOf(k)+1]:null
    const exact=args.includes('--project-dir')?(get('--project-dir')?.startsWith('--')?args[0]:get('--project-dir')||args[0]):null,name=get('--name'),folder=get('--artifact-folder')
    const positional=args.filter((v,i)=>!v.startsWith('--')&&!['--name','--artifact-folder','--project-dir'].includes(args[i-1]))
    const slug=name||positional.at(-1)||(exact&&path.basename(exact))
    const base=exact||folder||positional[1]&&positional[0]||process.env.ARTIFACT_FOLDER||process.cwd()
    if(!slug)throw Error('Use init.mjs [artifact-folder] <slug>')
    return invoke(task,[base,slug,...(exact?['--project-dir']:[]),...(args.includes('--i18n')?['--i18n']:[])])
  }
  if(root && ['build','fetch-icons'].includes(task)) {
    const {prepareIcons}=await import('./prepare-icons.mjs')
    prepareIcons(root)
  }
  if(task==='build'&&root) invoke('cleanup-starter',['--dir',root])
  invoke(task,args)
}
