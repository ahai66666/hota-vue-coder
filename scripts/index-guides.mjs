import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {relative} from 'node:path'
import {guideFiles} from './asset-directories.mjs'
import {slash} from './project.mjs'
const root=fileURLToPath(new URL('../',import.meta.url))
const index=guideFiles().map(file=>{
  const {id,name,english,keywords,preview,when,api}=JSON.parse(readFileSync(file,'utf8'))
  return {id,name,english,keywords,preview,when,api,path:slash(relative(root,file))}
})
if(new Set(index.map(g=>g.id)).size!==index.length)throw Error('Duplicate guide ID')
writeFileSync(root+'references/guide-index.json',JSON.stringify(index,null,2)+'\n')
console.log(index.length,'guides')
