---
name: qa-verification
description: Use when independently reviewing a change, verifying Unreal build or test evidence, issuing a QA verdict, or deciding whether a branch may pass the master merge gate.
---

# QA verification

Read `AGENTS.md`, the task acceptance criteria, the relevant `context/qa/context.md` current block, and only the relevant source-of-truth project material.

1. Inspect the actual branch, diff, touched files, and task requirements.
2. Do not edit source files or assets. Report defects to `game-lead` with reproduction steps and evidence.
3. Run game tests only when game-lead requests them. Use a separate project Saved directory and a separate UserDir, including for autosaves and respawns. For a regression on an existing save, copy it to the test location. Keep a read-only baseline of the live save filenames and hashes outside the live directory. If a live save changes, preserve both available versions as evidence outside the game, stop the affected check, and report the change. Never automatically restore, overwrite, or delete a live save.
4. A PASS requires actual results and artifacts: command, exit code, log path, and any required fresh build outputs. If not run, say `NOT RUN`; do not infer PASS.
5. Return `PASS`, `FAIL`, or `NOT RUN`, the exact evidence, issues, and untested scope.

Git's `.githooks/reference-transaction` blocks prepared updates to `refs/heads/master`, including fast-forward, using `.claude/QA_OK`; `pre-merge-commit` and `pre-push` are additional checks. QA never creates the marker. Only `game-lead` may create it after attestation and must remove it after merge.
