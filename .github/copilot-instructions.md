# Repository instructions — Wer bin ich jetzt?

Before every task, chat, agent handoff, model change, or account change, load and follow the repository's shared project context. Do not rely on the current chat's memory.

Read these files before acting:
- @../AGENTS.md
- @../cpt.md
- @../CLAUDE.md
- @../MASTERPLAN_2035_MONETARISIERUNG.md
- @../README.md

Then inspect the current branch, latest commit, working-tree changes, relevant implementation files, and tests. The repository state is the source of truth; a plan is not an implemented feature.

Do not start implementation until the required files have been read. If they cannot be accessed, say so and request the missing context. At the end of each task, update cpt.md with the current state, changed files, test results, commit/branch, risks, and the next concrete step.

Core product promise: "Mit Beleg. Ohne Schönreden." Preserve the evidence rules, privacy rules, no-personal-score principle, and product boundaries in AGENTS.md and CLAUDE.md. The existing app is a vanilla HTML/CSS/JS prototype deployed through Netlify Functions; do not introduce a framework, database, analytics, payments, accounts, or third-party service without a clear approved task and a reasoned implementation plan.

Required project check after code changes: node tests/regeln.mjs. Never claim a test passed unless you actually ran it and verified its exit code.
