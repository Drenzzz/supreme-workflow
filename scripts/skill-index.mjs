#!/usr/bin/env node
/**
 * Builds the per-skill catalogue that GUIDE.md carries, from the skills
 * themselves. Run it to refresh GUIDE.md:
 *   node scripts/skill-index.mjs
 * With --check it only verifies (used by check-repo.mjs via buildSkillIndex).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
export const START = '<!-- supreme-workflow:skills:start -->'
export const END = '<!-- supreme-workflow:skills:end -->'

const ORDER = [
  'supreme-research', 'supreme-blueprint', 'supreme-analysis',
  'supreme-audit', 'supreme-planning', 'supreme-execute',
]

const field = (text, key) => {
  const m = text.match(new RegExp('^' + key + ':\\s*(.*)$', 'm'))
  return m ? m[1].trim() : ''
}

const folded = (text) => {
  const m = text.match(/^description:\s*>\s*\n((?: {2,}.*\n?)+)/m)
  if (!m) return field(text, 'description')
  return m[1].split('\n').map((l) => l.trim()).filter(Boolean).join(' ')
}

export function buildSkillIndex(base = root) {
  const lines = []
  for (const name of ORDER) {
    const text = fs.readFileSync(path.join(base, 'skills', name, 'SKILL.md'), 'utf8')
    const desc = folded(text).replace(/\s+/g, ' ').trim()
    const short = desc.length > 220 ? desc.slice(0, 217).trimEnd() + '...' : desc
    lines.push('- `' + name + '` — ' + short)
  }
  return lines.join('\n') + '\n'
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const guidePath = path.join(root, 'GUIDE.md')
  const guide = fs.readFileSync(guidePath, 'utf8')
  const start = guide.indexOf(START)
  const end = guide.indexOf(END)
  if (start === -1 || end === -1) { console.error('GUIDE.md markers not found'); process.exit(1) }
  const block = START + '\n\n' + buildSkillIndex(root) + '\n' + END
  fs.writeFileSync(guidePath, guide.slice(0, start) + block + guide.slice(end + END.length))
  console.log('GUIDE.md skill catalogue refreshed')
}
