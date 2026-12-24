# Risk, Dependency, Migration, and Stop Conditions

## Dependency Policy

Do not add dependencies by default. If necessary, plan must include:
- **Dependency name** and version constraint
- **Why existing code cannot solve it** (justify the addition)
- **Package manager** and install command
- **Files affected** (lockfile, config, imports)
- **Lockfile impact** (expected changes)
- **Security/licensing risk** if known
- **Fallback** if install is not allowed
- **Alternatives evaluated** only when dependency risk is non-trivial

## Database and Migration Policy

Any database change must be explicit. A migration step must include:
- **Schema change**: exact DDL or ORM change description
- **Migration file expectation**: naming convention, location
- **Rollback strategy**: down migration, manual rollback steps
- **Data migration risk**: data loss potential, volume impact
- **Verification command**: how to verify migration success
- **Environment warning**: dev/staging/prod implications
- **Backward compatibility**: does this break existing queries/code?
- **Zero-downtime consideration**: can this run without downtime?

Migration safety checklist:
- [ ] Rollback path is defined
- [ ] Existing data handling is explicit
- [ ] Production execution requires explicit user approval

Never hide database changes inside a generic implementation step.

## Security-Sensitive Planning

For auth, permission, secret, payment, or privacy-related work, include: abuse cases, negative tests, permission boundaries, validation rules, logging restrictions, secret handling rule. Prefer `.env.example` updates over modifying real `.env` files.

## Handling Partial Requirements

Identify exactly what remains. Example: Audit says login exists but missing invalid password handling, plan only invalid password handling and tests, not full login rewrite.

## Handling Missing Requirements

Plan from lowest-level dependency upward. Example: Password reset missing means token model, token generation service, request reset endpoint, reset confirmation endpoint, tests, and email integration if required.

## Handling Blocked Requirements

If blocked due to ambiguity, create a decision step, not code step. Example: "STEP-001: Resolve password expiration policy - Type: Decision Required, Commit Allowed: no". Do not plan code that depends on unknown product decisions without marking assumptions.

## Monorepo-Aware Planning

When the repository is a monorepo (detected by workspaces in package.json, lerna.json, pnpm-workspace.yaml, Cargo.toml workspace, go.work, or similar):

1. Identify affected packages: Map each requirement to the package(s) that need changes
2. Package-scoped steps: Each step should target one package when possible
3. Cross-package dependency ordering: If step in package A depends on package B, plan B first
4. Shared library impact: If shared library changes, list all downstream consumers
5. Integration boundary steps: Plan explicit integration tests for cross-package interactions
6. Package-specific verification: Use package-level test commands, not workspace-wide
7. Avoid scope creep: Do not assume implementation in one package covers all apps

Monorepo step format addition:

```markdown
- **Package**: [package name or "root"]
- **Cross-package deps**: [other packages affected]
```

## Stop Conditions

Define when Supreme Execute must stop. Default stop conditions:
- Plan lacks required fields
- Target files differ substantially from expected scope
- Unexpected dirty files exist
- Dependency installation required but not planned
- Migration required but not planned
- Tests fail for unrelated reasons and cannot be isolated
- Implementation requires product decision
- Secrets are encountered
- Large diff exceeds planned blast radius
