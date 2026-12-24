import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {relative,resolve} from 'node:path'
import {guideFiles} from './asset-directories.mjs'
import {slash} from './project.mjs'
const root=fileURLToPath(new URL('../',import.meta.url))
const args=process.argv.slice(2)
if(args.length && !(args.length===2 && args[0]==='--out' && args[1].trim())) {
  throw Error('Usage: node scripts/index-guides.mjs [--out <directory>]')
}
const output=args.length ? resolve(args[1]) : resolve(root,'preview')
const index=guideFiles().map(file=>{
  const {id,name,english,keywords,preview,when,api}=JSON.parse(readFileSync(file,'utf8'))
  return {id,name,english,keywords,preview,when,api,path:slash(relative(root,file))}
})
if(new Set(index.map(g=>g.id)).size!==index.length)throw Error('Duplicate guide ID')
writeFileSync(root+'references/guide-index.json',JSON.stringify(index,null,2)+'\n')
console.log(index.length,'guides')

// Publish the offline gallery only after the guide index is up to date.
execFileSync(process.execPath,[resolve(root,'scripts/preview-components.mjs'),'--out',output],{stdio:'inherit'})
