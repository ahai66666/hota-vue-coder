import { fileURLToPath } from 'node:url'
import { listFiles } from './project.mjs'

export const assetDirectories = ['components','blocks','patterns'].map(name =>
  fileURLToPath(new URL('../'+name+'/',import.meta.url))
)
export function guideFiles(directories = assetDirectories) {
  return [directories].flat().flatMap(listFiles).filter(file=>file.endsWith('.json')).sort()
}
