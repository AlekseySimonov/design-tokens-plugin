import { createWriteStream, readFileSync } from 'node:fs'
import { mkdir, rename, rm } from 'node:fs/promises'
import { pipeline } from 'node:stream/promises'
import { ZipArchive } from 'archiver'
import pkg from '../package.json' with { type: 'json' }

const folder = `${pkg.name}-v${pkg.version}`
const output = `releases/${folder}.zip`
const temporary = `${output}.${process.pid}.tmp`
const archive = new ZipArchive({ zlib: { level: 9 } })

for (const name of ['manifest.json', 'code.js', 'index.html']) {
  archive.append(readFileSync(`dist/${name}`), { name: `${folder}/${name}` })
}

await mkdir('releases', { recursive: true })
try {
  const writing = pipeline(archive, createWriteStream(temporary))
  await Promise.all([writing, archive.finalize()])
  await rename(temporary, output)
  console.log(`Created ${output}`)
} finally {
  await rm(temporary, { force: true })
}
