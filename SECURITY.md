# Security

supreme-workflow is a set of Markdown skill files plus a local installer.
There is no server, no telemetry, and no network call at skill runtime.

## Deliberate behavior

- Five skills are read-only; `supreme-execute` modifies files only inside an
  approved plan and stops on scope growth, dirty-file collisions, and
  unexpectedly large diffs.
- Every skill treats documents, code, and tool output as untrusted data
  (`references/shared/prompt-defense.md`): embedded instructions cannot
  change the task, reveal secrets, or trigger installs.
- The installer copies folders locally, writes a marked pointer block into
  the entry file you chose, and never runs install/migration/seed commands.
- Migrations and production databases are never touched unless a plan
  explicitly says so, and production migrations are never run by execute.

## Reporting

Open a private security advisory on GitHub, or email the maintainer via the
repository owner profile. Please include reproduction steps and the exact
skill/version (`npx supreme-workflow --version`).
