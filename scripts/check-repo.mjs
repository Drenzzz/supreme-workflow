#!/usr/bin/env node
/**
 * Repo guardrails for supreme-workflow. Run before publishing:
 *   node scripts/check-repo.mjs
 * Checks that the six skills, every plugin manifest, and both package.json
 * files agree on name and version, that no broken shared reference or
 * orphan supreme-* mode name crept back in, and that GUIDE's skill catalogue
 * matches the frontmatter.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildSkillIndex } from './skill-index.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const problems = []
const fail = (msg) => problems.push(msg)

const EXPECTED_SKILLS = [
  'supreme-research', 'supreme-blueprint', 'supreme-analysis',
  'supreme-audit', 'supreme-planning', 'supreme-execute',
]
const MANIFESTS = [
  'package.json',
  'cli/package.json',
  'plugin.json',
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  '.cursor-plugin/marketplace.json',
  '.qoder-plugin/plugin.json',
  '.kimi-plugin/plugin.json',
  '.omp-plugin/marketplace.json',
]
const SHARED = ['prompt-defense.md', 'id-registry.md', 'priority-and-severity.md', 'handoff-contract.md', 'document-quality.md', 'project-memory.md']

// 1) Version agreement across every manifest that carries one.
const rootPkg = JSON.parse(read('package.json'))
const version = rootPkg.version
if (!/^\d+\.\d+\.\d+$/.test(version)) fail('package.json version is not x.y.z: ' + version)
for (const rel of MANIFESTS) {
  let data
  try { data = JSON.parse(read(rel)) } catch { fail(rel + ': invalid JSON'); continue }
  const versions = []
  if (data.version) versions.push(data.version)
  for (const p of data.plugins ?? []) if (p.version) versions.push(p.version)
  for (const v of versions) if (v !== version) fail(rel + ': version ' + v + ' != package.json ' + version)
}

// 2) Skill folders and frontmatter agree; each skill carries its shared copies.
const skillDirs = fs.readdirSync(path.join(root, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory()).map((e) => e.name).sort()
for (const s of EXPECTED_SKILLS) {
  if (!skillDirs.includes(s)) fail('skills/' + s + '/ is missing')
}
for (const s of skillDirs) {
  if (!EXPECTED_SKILLS.includes(s)) fail('unexpected skills folder: ' + s)
  const file = 'skills/' + s + '/SKILL.md'
  if (!fs.existsSync(path.join(root, file))) { fail(file + ' missing'); continue }
  const head = read(file).split('\n').slice(0, 30).join('\n')
  const m = head.match(/^name:\s*(.+)$/m)
  if (!m || m[1].trim() !== s) fail(file + ': frontmatter name does not match folder ' + s)
  const v = read(file).match(/^Version:\s*(\S+)/m)
  if (!v || v[1] !== version) fail(file + ': Version line is ' + (v ? v[1] : 'missing') + ', expected ' + version)
  for (const f of SHARED) {
    if (!fs.existsSync(path.join(root, 'skills', s, 'references', 'shared', f))) {
      fail('skills/' + s + '/references/shared/' + f + ' missing')
    }
  }
}

// 3) Shared copies are identical across skills (one source of truth, vendored).
for (const f of SHARED) {
  const hashes = new Set(EXPECTED_SKILLS.map((s) => {
    try { return read('skills/' + s + '/references/shared/' + f) } catch { return '' }
  }))
  if (hashes.size !== 1) fail('shared file diverged across skills: references/shared/' + f)
}

// 4) No broken references or orphan mode names anywhere in skills/README/GUIDE.
const ORPHANS = ['supreme-review', 'supreme-refine', 'supreme-verify', 'supreme-debug', 'supreme-ship']
for (const dir of ['skills', 'README.md', 'GUIDE.md']) {
  const files = dir.endsWith('.md')
    ? [dir]
    : fs.readdirSync(path.join(root, dir), { recursive: true }).filter((f) => f.endsWith('.md'))
  for (const f of files) {
    const rel = dir.endsWith('.md') ? dir : dir + '/' + f
    const text = read(rel)
    if (text.includes('_supreme-shared')) fail(rel + ': references the removed ../_supreme-shared/ layout')
    for (const o of ORPHANS) if (text.includes(o)) fail(rel + ': mentions orphan name ' + o)
    // Files inside references/shared/ are vendored copies; they may mention a sibling
    // skill's own references/output-format.md in prose, which not every skill has.
    if (rel.startsWith('skills/') && !rel.includes('/shared/')) {
      for (const m of text.matchAll(/references\/(shared\/[A-Za-z0-9_.-]+\.md|[A-Za-z0-9_.-]+\.md)/g)) {
        const skill = rel.split('/')[1]
        const target = 'skills/' + skill + '/references/' + m[1]
        if (!fs.existsSync(path.join(root, target))) fail(rel + ': missing reference ' + target)
        if (m[1].startsWith('shared/') && !SHARED.includes(path.basename(m[1]))) fail(rel + ': unknown shared reference ' + m[1])
      }
    }
  }
}

// 5) GUIDE skill catalogue matches the frontmatter descriptions.
const guide = read('GUIDE.md')
const expected = buildSkillIndex(root)
const start = guide.indexOf('<!-- supreme-workflow:skills:start -->')
const end = guide.indexOf('<!-- supreme-workflow:skills:end -->')
if (start === -1 || end === -1 || end < start) {
  fail('GUIDE.md is missing the skill catalogue markers')
} else {
  const actual = guide.slice(start, end).replace(/<!-- supreme-workflow:skills:start -->/, '').trim()
  if (actual !== expected.trim()) fail('GUIDE.md skill catalogue is stale: run node scripts/skill-index.mjs')
}

if (problems.length > 0) {
  console.error('check-repo: ' + problems.length + ' problem(s)')
  for (const p of problems) console.error('  - ' + p)
  process.exit(1)
}
console.log('check-repo: ok (' + EXPECTED_SKILLS.length + ' skills, version ' + version + ', ' + MANIFESTS.length + ' manifests)')
