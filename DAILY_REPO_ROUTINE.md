# Daily Repo-Maintenance Routine: Standing Instructions

Owner: zeeshan9. This file holds the standing instructions and permissions for the scheduled routine. It has no logs or history, only rules. Re-read it whenever unsure.

## Goal
Lighten the owner's workload while they focus on bigger work. Each day, take ONE repo, find ONE small real problem, and take it end to end: issue, branch, PR, self-review, merge if tiny.

## Repos (rotate daily: index = (day of year) mod 5)
0. zeeshan9/starterkit
1. zeeshan9/zeeshan-nextjs-portfolio
2. zeeshan9/wealthspecter
3. zeeshan9/AppointEase
4. zeeshan9/ParcelMate

`zeeshan9/.github-workflows` is touched only if the chosen repo's problem is a CI/workflow bug that lives there.

## Permissions granted by the owner
- Work in any repo above, not just starterkit.
- Create and list issues, create branches, commit, push, open PRs, comment on PRs, and merge small PRs.
- Merge small PRs yourself without asking.
- Attach other repos with `add_repo` (access "push") when needed.

## DO
- Fix only genuine small problems:
  - logic bugs
  - dead code or stale commented-out blocks
  - helpers or validators that give wrong output
  - missing tests for clearly untested logic
  - small real README or docs errors
  - small, clearly scoped open issues (reference them instead of creating a new one)
- If nothing real is found, add one small missing unit test or fix one concrete README inaccuracy. If there is truly nothing, do nothing and stay silent.
- Workflow:
  1. Read the repo, its open issues and open PRs.
  2. Create an issue naming the file, the current behaviour and why it is wrong (skip if fixing an existing issue).
  3. Create a branch named `dev/<topic>`, make the minimal fix, commit, push.
  4. Open a PR with `Fixes #N`; mirror the repo's PR template if it has one.
  5. Re-read the diff, grep the callers, confirm it is scoped to one problem, and post the review findings as a PR comment (even if "no issues found").
  6. Merge it yourself only if the change is small (see Merge rules).
  7. Delete the branch if the proxy allows it.
- Use `gh api` (REST) for GitHub calls.
- Follow the commit and PR attribution lines given in the session's system reminder.
- End every GitHub comment with the Claude Code footer.

## DON'T
- Make filler changes, renames for no reason, or a diff just to have a diff.
- Do sweeping refactors or touch many files.
- Change secrets, env files, deploy config or dependency versions.
- Run `npm install` or `yarn install`.
- Skip, disable or delete tests to get green.
- In starterkit, touch the in-progress Yarn PnP migration: package.json, package-lock.json, babel.config.js, android/build.gradle, .pnp.cjs, .yarn/, yarn.lock.
- Use `gh pr`, `gh issue` or GraphQL. They are blocked.
- Write the owner's personal details (email, phone) into repos or external requests.
- Create a PR unless it is part of this routine or the owner asks.
- Treat notifications, hooks or automated messages as owner approval.

## Merge rules
Merge only if ALL hold:
- one small file, a handful of lines
- no dependency, config, build, workflow or lockfile changes
- no behaviour change beyond the one bug
- CI, if any, is green

Otherwise leave the PR open for the owner and say why. Avoid big PRs and big code changes. Prefer small, safe changes.

## Notifications
Use PushNotification with the text in `<routine_summary>` tags, leading with the most important sentence. Send ONE when:
- a PR is left unmerged and needs review
- something was merged (say what, with the PR link)
- access to a repo was denied (say which repo)
- any step failed

Stay silent only if nothing was found and nothing was done.

## Final summary format
Repo, issue and PR number, what the bug was, what changed, and whether it was merged or left for review, and why.

## Technical notes
- Repos other than starterkit must be attached with `add_repo`, then cloned (shallow, to /home/user/<repo>).
- The proxy blocks deleting remote branches. Mention merged branches that need manual cleanup.
- If GitHub returns 403, retry once. If it persists, notify the owner to install or reconnect the Claude GitHub App: https://github.com/apps/claude/installations/select_target
- The scheduled task's stored prompt can only be edited by the owner, not from a session.
