import {posix as path} from 'node:path'

// Keep source IDs stable. Only the generated application's paths change.
export function componentLayout(catalog, overrides = new Map()) {
  const names = new Map([['src/components/dropdown/item.vue','src/components/HotaDropdownItem.vue']])
  for (const asset of catalog) {
    const files = asset.files || []
    if (files.length !== 1 || !/^src\/components\/[^/]+\/index\.vue$/.test(files[0].target)) continue
    if (!/^[A-Z]\w+$/.test(asset.component)) throw Error('Invalid component name '+asset.id)
    names.set(files[0].target,'src/components/'+asset.component+'.vue')
  }
  for(const [key,value] of overrides) names.set(key,value)
  const original = new Map([...names].map(([key,value])=>[value,key]))
  if (original.size !== names.size) throw Error('Duplicate component file name')
  const output = file => names.get(file) || file
  function rewrite(file, text) {
    return text.replace(/(\bfrom\s*|\bimport\s*(?:\(\s*)?)(['"])(\.\.?\/[^'"\n]+)\2/g,
      (all,prefix,quote,spec)=>{
        const target = path.join(path.dirname(file),spec)
        if (!names.has(file) && !names.has(target)) return all
        const rel = path.relative(path.dirname(output(file)),output(target))
        return prefix+quote+(rel.startsWith('.')?'':'./')+rel+quote
      })
  }
  return {output, source: file => original.get(file)||file, rewrite}
}
