import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.join(__dirname, '..', '..')
const repoSkills = path.join(repoRoot, 'skills')
const cliSkills = path.join(__dirname, '..', 'skills')
const version = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8')).version

// Every installed copy is a snapshot, so stamp each skill folder with the release it came
// from: --update and the wizard can then name what is on disk. The stamp lives inside the
// skill folder so every install route (skills.sh, plugin, manual copy) carries it too.
for (const name of fs.readdirSync(repoSkills)) {
  const dir = path.join(repoSkills, name)
  if (!fs.statSync(dir).isDirectory()) continue
  fs.writeFileSync(path.join(dir, 'VERSION'), version + '\n')
}

fs.rmSync(cliSkills, { recursive: true, force: true })
fs.cpSync(repoSkills, cliSkills, { recursive: true })

// npm only ships a README and LICENSE found in cli/, so copy them in and aim relative
// links at the repo (they would point at files missing from the tarball).
const REPO = 'https://github.com/Drenzzz/supreme-workflow'
const readme = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8')
  .replace(/src="(?:\.\/)?(?!https?:|#)([^"]+)"/g, 'src="' + REPO + '/raw/main/$1"')
  .replace(/href="(?:\.\/)?(?!https?:|#|mailto:)([^"]+)"/g, 'href="' + REPO + '/blob/main/$1"')
  .replace(/\]\((?:\.\/)?(?!https?:|#|mailto:)([^)]+)\)/g, '](' + REPO + '/blob/main/$1)')
fs.writeFileSync(path.join(__dirname, '..', 'README.md'), readme)
fs.copyFileSync(path.join(repoRoot, 'LICENSE'), path.join(__dirname, '..', 'LICENSE'))

// Ship LF whatever the checkout did: a CRLF skill would carry a trailing backslash-r
// into registries that split on newline alone.
const TEXT = new Set(['.md', '.json', '.txt', '.mjs'])
let normalised = 0
const normalise = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, e.name)
    if (e.isDirectory()) { normalise(file); continue }
    if (!TEXT.has(path.extname(e.name))) continue
    const buf = fs.readFileSync(file)
    if (!buf.includes(0x0d)) continue
    fs.writeFileSync(file, buf.toString('utf8').replace(/\r\n/g, '\n'), 'utf8')
    normalised++
  }
}
normalise(cliSkills)

console.log('Stamped VERSION (' + version + ') and synced skills to cli/skills/' + (normalised ? ' (' + normalised + ' file(s) normalised to LF)' : ''))
