#!/usr/bin/env node
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const worker = path.join(__dirname, 'smoke-worker.mjs')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'supreme-smoke-'))
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'supreme-home-'))
const env = { ...process.env, HOME: home, USERPROFILE: home }
for (const k of ['KIMI_CODE_HOME', 'CLINE_DIR', 'XDG_DATA_HOME', 'HERMES_HOME']) delete env[k]

const result = spawnSync(process.execPath, [worker], { cwd: tmp, env, encoding: 'utf8' })
console.log(result.stdout.trim())
if (result.status !== 0) console.error('worker stderr:', result.stderr)

const reasons = []
if (result.status !== 0) reasons.push('worker exited ' + result.status)
if (!fs.existsSync(path.join(tmp, '.claude', 'skills', 'supreme-research', 'SKILL.md'))) reasons.push('supreme-research was not installed')

const noTty = spawnSync(process.execPath, [path.join(__dirname, '..', 'index.mjs')], { cwd: tmp, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
const refused = noTty.status === 1 && /needs a terminal/.test(noTty.stderr)
console.log('no-terminal run: exit ' + noTty.status + ' | refused: ' + refused)
if (!refused) reasons.push('a no-terminal run should exit 1 and say why')

fs.rmSync(tmp, { recursive: true, force: true })
fs.rmSync(home, { recursive: true, force: true })
if (reasons.length > 0) { console.error(reasons.join('\n')); process.exit(1) }
console.log('smoke test passed')
