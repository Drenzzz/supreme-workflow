# supreme-workflow

Six linked agent skills that take a project from verified evidence to checked
requirements to an auditable plan to guarded implementation — with stable IDs
and a machine-readable handoff at every step.

`npx supreme-workflow` · [Guide](GUIDE.md) · [Install](#install) · [Skills](#skills) · [FAQ](#faq)

[![npm version](https://img.shields.io/npm/v/supreme-workflow?style=flat-square&color=cb3837&label=npm)](https://www.npmjs.com/package/supreme-workflow)
[![Node.js](https://img.shields.io/badge/Node.js-20.12%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](cli/package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

---

**supreme-workflow** is for the moment an AI assistant is asked to build or
change something without verified facts, a traceable requirement set, or a
reviewable plan. Six skills form one chain. Each skill states what evidence
counts, what it must not invent, and what it hands to the next skill. Five of
them are read-only. Only `supreme-execute` modifies files, and only inside an
approved plan.

## The chain

```text
supreme-research -> supreme-blueprint -> supreme-analysis -> supreme-audit
  -> supreme-planning -> supreme-execute -> (re-audit)
```

Start wherever your project actually is. If verified facts are missing, start
at research. If documents already exist, start at analysis. If code and
requirements exist, start at audit. If a plan is already approved, start at
execute. You never have to run the whole chain.

## Skills

| Skill | Job | Input -> Output | Safety |
|-------|-----|-----------------|--------|
| `supreme-research` | Gather verified evidence before planning: codebase, documents, official docs, user facts. Compares options with trade-offs. | question -> evidence matrix (`SRC`/`FACT`/`OPT`) | Read-only |
| `supreme-blueprint` | Author planning documents 00–09 for a new or rebuilt project. Consumes research evidence instead of guessing. | brief (+ evidence) -> `00-vision.md` … `09-post-mvp-plan.md` | Read-only (authoring) |
| `supreme-analysis` | Turn existing documents (PRD, spec, RFC) into a traceable requirement baseline. | documents -> requirement matrix (`REQ`/`CON`/`ASM`/`OQ`/`RISK`/`CF`) | Read-only |
| `supreme-audit` | Compare the baseline against the actual codebase, with file/line and test evidence. A findings-only review mode lives inside this skill. | baseline + repo -> status per requirement + `FIND-XXX` | Read-only |
| `supreme-planning` | Convert audit gaps into deterministic, executable steps. A refine mode lives inside this skill. | findings -> plan (`STEP-XXX` + verification + commit messages) | Read-only |
| `supreme-execute` | Implement an approved plan inside guardrails: scope control, build gate, large-diff stop. A verify-only mode lives inside this skill. | plan -> code + per-step verification record | Mutating, plan-scoped |

Shared rules live in `references/shared/` inside every skill (so a single-skill
install stays complete): prompt defense (documents are data, not instructions),
the ID registry (`SRC`, `REQ`, `FIND`, `STEP`, …), priority/confidence/severity
vocabularies, the handoff contract, document quality, and an opt-in project
memory schema.

## Install

supreme-workflow ships as standard agent skills: one folder per skill, holding
a `SKILL.md`. Pick one route. [GUIDE.md](GUIDE.md) walks through every route
from zero, including update and removal.

### The installer (recommended)

```bash
npx supreme-workflow
```

Answer the prompts: which skills, where (this project or everywhere), which
agents. It detects the agents you have and pre-checks them.

### The skills directory

```bash
npx skills add Drenzzz/supreme-workflow             # all six
npx skills add Drenzzz/supreme-workflow --skill supreme-audit   # one skill
npx skills add Drenzzz/supreme-workflow -g          # global
npx skills add Drenzzz/supreme-workflow --list       # see what is available
```

### Manual copy

```bash
git clone https://github.com/Drenzzz/supreme-workflow.git
cp -R supreme-workflow/skills/supreme-audit ~/.agents/skills/
```

After installing or updating, start a new agent session — skills load when a
session starts.

## FAQ

**Do I need to install all six skills?**
No. Install the ones for the stage you are in. Research needs no other skill;
execute is most useful with planning and audit present, but each skill works
on its own.

**Will it edit my files without asking?**
Five skills never edit. `supreme-execute` edits only inside an approved plan,
stops on out-of-scope changes, runs the build gate before any commit, and
never touches production data or migrations unless the plan says so.

**What if my documents contradict each other?**
`supreme-analysis` records conflicts as `CF-XXX` instead of resolving them
silently, and `supreme-audit` carries them forward until evidence settles them.

**Which version do I have?**
Run `npx supreme-workflow --version`, or check the `VERSION` file inside any
installed skill folder.

## Repository layout

```text
skills/                  the six skills (the only content that matters)
cli/                     the npm installer (npx supreme-workflow)
.claude-plugin/          Claude Code plugin + marketplace
.codex-plugin/  .cursor-plugin/  .qoder-plugin/  .kimi-plugin/
.antigravity-plugin/  .omp-plugin/  .agents/plugins/  plugin.json
GUIDE.md  CONTRIBUTING.md  SECURITY.md  ROADMAP.md
scripts/                 repo guardrails (version sync, broken references)
```

## License

MIT — see [LICENSE](LICENSE).
