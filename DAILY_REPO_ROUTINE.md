# Daily Repo-Maintenance Routine: Notes

## What it does
Each day the scheduled task picks ONE repo, finds ONE small real problem, and takes it through issue → branch → PR → self-review → (merge if tiny).

## Repo rotation
Index = (day of year) mod 5.

| Index | Repo |
|-------|------|
| 0 | zeeshan9/starterkit |
| 1 | zeeshan9/zeeshan-nextjs-portfolio |
| 2 | zeeshan9/wealthspecter |
| 3 | zeeshan9/AppointEase |
| 4 | zeeshan9/ParcelMate |

`zeeshan9/.github-workflows` is only touched if the chosen repo's problem is a CI/workflow bug that lives there.

## Rules (summary)
- Real problems only: logic bug, dead code, wrong helper output, missing test, small README/docs error, or a small open issue.
- No filler changes, renames, sweeping refactors, installs, secrets/env/deploy/dependency changes.
- starterkit: never touch the Yarn PnP migration files (package.json, package-lock.json, babel.config.js, android/build.gradle, .pnp.cjs, .yarn/, yarn.lock).
- Branches are named `dev/<topic>`.
- Merge only if: one small file, a few lines, no dependency/config/build/workflow/lockfile changes, no behaviour change beyond the bug, CI green. Otherwise leave the PR open.
- Send a push notification (in `<routine_summary>` tags) when a PR is opened unmerged, something is merged, access is denied, or a step fails. Stay silent if nothing was done.

## Technical constraints learned
- Only `gh api` (REST) works; `gh pr`, `gh issue` and GraphQL are blocked.
- Repos other than starterkit must be attached with `add_repo` (access "push") first, then cloned.
- The proxy blocks deleting remote branches, so merged branches need manual cleanup.
- On the first run, issue/push/PR calls returned 403 (GitHub App access). They worked on a later retry.

## Log
| Date | Repo | Issue | PR | Problem | Result |
|------|------|-------|----|---------|--------|
| 2026-12-12 | starterkit | #5 | #6 | Stray 9-line "metrics" comment at top of `src/utils/validators.ts` | Merged |
| 2026-12-12 | zeeshan-nextjs-portfolio | #2 | #3 | README: wrong clone URL, and import from non-existent `@/components/ui` barrel | Merged |

## Branches needing manual deletion
- starterkit: `claude/remove-stray-metrics-comment`
- zeeshan-nextjs-portfolio: `dev/fix-readme-clone-and-imports`

## Setup checklist
- Claude GitHub App installed on all five repos: https://github.com/apps/claude/installations/select_target
- The scheduled task's stored prompt must be updated by the owner. I can't edit it from a session.
