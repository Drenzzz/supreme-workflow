# The supreme-workflow guide

supreme-workflow is six linked skills for the AI assistant you already use.
They take a project from verified evidence to checked requirements to an
auditable plan to guarded implementation.

Use this guide to choose an installation route and follow its install,
update, or removal steps. If you are new, start with
[What is supreme-workflow?](#what-is-supreme-workflow). If you already know
what you need, jump to [Choose an installation route](#choose-an-installation-route).

## Table of Contents

- [What is supreme-workflow?](#what-is-supreme-workflow)
- [The chain](#the-chain)
- [Install, update, and remove](#install-update-and-remove)
  - [Choose an installation route](#choose-an-installation-route)
  - [Before you start](#before-you-start)
  - [The installer](#the-installer)
  - [The skills directory](#the-skills-directory)
  - [Manual copy](#manual-copy)
  - [Agent plugins](#agent-plugins)
  - [The Pi package](#the-pi-package)
- [Skills](#skills)
- [Reference](#reference)
  - [Which version do I have?](#which-version-do-i-have)
  - [Where each agent reads supreme-workflow from](#where-each-agent-reads-supreme-workflow-from)
  - [What is a skill?](#what-is-a-skill)
  - [What supreme-workflow does not do](#what-supreme-workflow-does-not-do)
- [Troubleshooting](#something-is-wrong)
- [Contributing](#contributing)

## What is supreme-workflow?

Six skills, one chain, one rule set:

- **Evidence first.** `supreme-research` collects verified facts (codebase,
  documents, official docs for the installed version, user statements) before
  anyone plans. Unverified claims become open questions, not assumptions in
  disguise.
- **Traceable requirements.** `supreme-analysis` turns documents into a
  baseline where every requirement carries a source, a priority, a
  confidence, and testable acceptance criteria.
- **Evidence-backed audit.** `supreme-audit` compares the baseline with the
  actual code. A requirement is `Done` only when implementation **and**
  verification evidence both exist.
- **Executable plans.** `supreme-planning` converts audit gaps (`FIND-XXX`)
  into steps (`STEP-XXX`) with scope, verification commands, rollback notes,
  and commit messages.
- **Guarded execution.** `supreme-execute` implements an approved plan inside
  scope, stops on large unexpected diffs, and runs the project's real build
  gate before any commit.

Five skills are read-only. Only `supreme-execute` modifies files, and only
inside an approved plan. Some skills carry internal modes (a findings-only
review inside audit, a refine pass inside planning, a verify-only pass inside
execute); those are not separate skills and need no separate install.

## The chain

```text
supreme-research -> supreme-blueprint -> supreme-analysis -> supreme-audit
  -> supreme-planning -> supreme-execute -> (re-audit)
```

| Start here when… | Skill |
|---|---|
| Facts are unverified; a choice needs options and trade-offs | `supreme-research` |
| No planning document exists and one is needed | `supreme-blueprint` |
| Documents exist and need a requirement baseline | `supreme-analysis` |
| Code and requirements both exist and must be compared | `supreme-audit` |
| Audit gaps need an executable plan | `supreme-planning` |
| A plan is approved and ready to implement | `supreme-execute` |

## Install, update, and remove

### Choose an installation route

| If you want to… | Choose |
|---|---|
| Install for one project or everywhere, with agent detection | [The installer](#the-installer) |
| Copy skill folders using the skills directory tool | [The skills directory](#the-skills-directory) |
| Copy folders by hand | [Manual copy](#manual-copy) |
| Install through your agent's plugin manager | [Agent plugins](#agent-plugins) |
| Let Pi manage the package | [The Pi package](#the-pi-package) |

Pick one route to avoid duplicate installations. After installing or
updating, start a new agent session: skills load when a session starts.

### Before you start

The installer and the skills directory route need Node.js 20.12 or newer.
Check it:

```bash
node -v
```

If you see `v20.12.0` or higher, you are ready. The manual copy route needs
only a terminal.

### The installer

*Copies the skill folders you pick into your project or home folder, and (for
a project install) writes a pointer block into the entry file so the skills
reload every session.*

1. Go to your project folder.
2. Run it:

```bash
npx supreme-workflow
```

3. Answer the prompts: which skills (all six pre-selected, chain order),
   install location (`This project` first time), which agent(s) — detected
   agents are pre-checked.
4. Confirm. Existing folders prompt an overwrite choice; picking
   `Overwrite them` is the update.

Update without prompts:

```bash
npx supreme-workflow --update
```

See the installed version:

```bash
npx supreme-workflow --version
```

Remove: delete the `supreme-*` skill folders from your agent's skills
folder, and delete the block between `<!-- supreme-workflow:start -->` and
`<!-- supreme-workflow:end -->` in `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` /
`QWEN.md` if present.

### The skills directory

```bash
npx skills add Drenzzz/supreme-workflow
npx skills add Drenzzz/supreme-workflow --skill supreme-audit   # one skill
npx skills add Drenzzz/supreme-workflow -g                      # global
npx skills add Drenzzz/supreme-workflow --list                   # list first
```

This route copies the same folders the installer writes, without the
session pointer. Run the installer afterwards if you also want the pointer.

### Manual copy

```bash
git clone https://github.com/Drenzzz/supreme-workflow.git
cp -R supreme-workflow/skills/supreme-audit ~/.agents/skills/   # example
```

Copy only the `supreme-*` folders you want into your agent's skills folder
(`~/.agents/skills/`, `.claude/skills/`, `.codex/skills/`, and so on). Each
folder is self-contained, including its `references/shared/` copies.

### Agent plugins

These load the skills straight from this repository through the agent's own
plugin manager; nothing is copied, and updates follow the manager's own
flow (the installer cannot update a plugin copy).

| Agent | Install |
|---|---|
| Claude Code | `/plugin marketplace add Drenzzz/supreme-workflow` then `/plugin install supreme-workflow@supreme-workflow` |
| Codex | `codex plugin marketplace add Drenzzz/supreme-workflow` then install `supreme-workflow` |
| Cursor | `agent plugin marketplace add https://github.com/Drenzzz/supreme-workflow` |
| Kimi Code | In a session: `/plugins install https://github.com/Drenzzz/supreme-workflow` |
| Cline | `cline plugin install https://github.com/Drenzzz/supreme-workflow.git --force` |
| Oh My Pi | `omp plugin install supreme-workflow@supreme-workflow` |
| Qoder | Settings > Plugins, import from this repository |
| Antigravity | `agy plugin install https://github.com/Drenzzz/supreme-workflow` |

### The Pi package

The root `package.json` declares `pi.skills`, so Pi loads `./skills` from
this repository directly.

## Skills

<!-- supreme-workflow:skills:start -->

- `supreme-research` — Gather verified evidence before planning: existing codebase, documents, library and API docs, or user/market research. Entry point of the supreme-workflow chain: feeds supreme-blueprint with sourced facts so architect...
- `supreme-blueprint` — Author compact, stack-neutral planning documents (00-09) for a new or rebuilt project before any code exists. Second step of the supreme-workflow chain: it consumes verified evidence from supreme-research, then feeds...
- `supreme-analysis` — Analyze planning documents, PRDs, requirements specs, or any project documentation. Use when the user has a document (Markdown, PDF, DOCX) that describes a project, feature, or requirement and needs a structured break...
- `supreme-audit` — Audit and review an existing project against analyzed requirements or PRD findings. Use after supreme-analysis to check what's implemented, missing, risky, buggy, under-tested, or security-sensitive. Includes a findin...
- `supreme-planning` — Create and refine a structured implementation plan from analysis and audit results. Use after supreme-analysis and supreme-audit to produce, improve, de-risk, and sequence step-by-step implementation with verification...
- `supreme-execute` — Execute and verify implementation steps from the supreme-planning output. Use after supreme-planning to implement code changes, create files, validate outcomes, inspect diffs, and optionally commit completed steps. In...

<!-- supreme-workflow:skills:end -->

Each skill also documents its own modes, safety posture, and handoff
contract in its `SKILL.md`.

## Reference

### Which version do I have?

```bash
npx supreme-workflow --version
```

or read the `VERSION` file inside any installed `supreme-*` folder.

### Where each agent reads supreme-workflow from

Project installs write into the agent's project skills folder; global
installs write into the agent's home skills folder. Shared folders
(`.agents/skills`) serve several agents at once. The installer's agent
table (`cli/lib/install.mjs`) is the authoritative mapping.

### What is a skill?

A folder holding a `SKILL.md` file: frontmatter (`name`, `description` with
triggers) plus instructions, and optional `references/` loaded only when a
task needs them. Agents match the description to decide whether to load it.

### What supreme-workflow does not do

- It does not invent requirements, stack choices, or metrics. Unverified
  facts become open questions.
- Read-only skills never edit files. `supreme-execute` edits only inside an
  approved plan and stops when scope grows.
- It never connects to production databases, runs production migrations,
  prints secrets, or commits outside plan-approved steps.

## Something is wrong

- **Old version still loads:** start a new agent session; skills are loaded
  at session start.
- **`npx supreme-workflow` refuses without a terminal:** the wizard needs an
  interactive shell. Use `--update` for unattended updates, or the manual
  copy route.
- **Node too old:** the installer needs Node 20.12+. Update Node or use the
  manual copy route.
- **A skill seems missing:** descriptions trigger loading. Ask in the
  skill's own words (see its `SKILL.md` triggers), or check the install
  folder actually holds the folder.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
