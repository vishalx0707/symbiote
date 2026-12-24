import { files } from './files.js'
import { copyFile, mkdir, rm } from 'node:fs/promises'

const output = new URL('../dist/', import.meta.url)
await rm(output, { recursive: true, force: true })
await mkdir(new URL('assets/', output), { recursive: true })
for (const file of Object.keys(files)) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(file, output))
}
