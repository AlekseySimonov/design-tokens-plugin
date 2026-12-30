import { writeFile } from 'node:fs/promises'
import { text } from 'node:stream/consumers'
import { ConventionalChangelog } from 'conventional-changelog'

const changelog = new ConventionalChangelog()
  .loadPreset('conventionalcommits')
  .readRepository()
  .options({ releaseCount: 0 })
  .context({ version: 'Unreleased' })

const changes = await text(changelog.writeStream())
await writeFile('CHANGELOG.md', `# Changelog\n\n${changes.trim()}\n`)
