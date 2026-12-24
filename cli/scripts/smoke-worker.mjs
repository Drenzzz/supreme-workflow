import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { AGENTS, SKILL_NAMES, resolveTargets, detectAgents, detectConflicts, detectDuplicateReads, installSkills, installedVersion, updateAll, updatePointers, VERSION } from '../lib/install.mjs'

const failures = []
const check = (label, actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  console.log(ok ? 'ok   ' + label + ':' : 'FAIL ' + label + ':', actual, ok ? '' : '(expected ' + JSON.stringify(expected) + ')')
  if (!ok) failures.push(label)
}

check('six skills in chain order', SKILL_NAMES, ['supreme-research', 'supreme-blueprint', 'supreme-analysis', 'supreme-audit', 'supreme-planning', 'supreme-execute'])
check('fresh project detects no agents', detectAgents('project'), [])
check('seventeen agents over eleven folders', [AGENTS.length, resolveTargets('project').length], [17, 11])
check('shared-folder agents collapse to one target', resolveTargets('project', ['antigravity', 'copilot', 'kimi']).length, 1)

const targets = resolveTargets('project', ['claude'])
const skills = ['supreme-research', 'supreme-audit']
let written = installSkills({ skills, targets, overwrite: false })
check('install writes chosen skills', written.length, 2)
assert.ok(fs.existsSync(path.join(targets[0].path, 'supreme-research', 'SKILL.md')))
assert.ok(fs.existsSync(path.join(targets[0].path, 'supreme-audit', 'references', 'shared', 'prompt-defense.md')))
let pointers = updatePointers({ targets, skills })
check('pointer written to CLAUDE.md', pointers.map((p) => path.basename(p)), ['CLAUDE.md'])
const pointer = fs.readFileSync(pointers[0], 'utf8')
assert.ok(pointer.includes('<!-- supreme-workflow:start -->'))
assert.ok(pointer.includes('supreme-research -> supreme-blueprint'))
check('conflicts sees both installed folders', detectConflicts({ skills, targets }).length, 2)
written = installSkills({ skills, targets, overwrite: false })
check('no overwrite keeps existing', written.length, 0)
written = installSkills({ skills, targets, overwrite: true })
check('overwrite reinstalls', written.length, 2)
check('installed version is the package version', installedVersion(targets[0].path), VERSION)
check('duplicate reads named for claude+cline', detectDuplicateReads({ targets: resolveTargets('project', ['claude', 'cline']), location: 'project' }).length, 1)

updatePointers({ targets, skills })
const again = fs.readFileSync(pointers[0], 'utf8')
check('pointer is idempotent (one block)', (again.match(/supreme-workflow:start/g) || []).length, 1)

const upd = updateAll()
check('update refreshes the project folder once', upd.results.filter((r) => r.location === 'project').length, 1)

if (failures.length > 0) { console.error(failures.length + ' check(s) failed: ' + failures.join(', ')); process.exit(1) }
console.log('all checks passed')
