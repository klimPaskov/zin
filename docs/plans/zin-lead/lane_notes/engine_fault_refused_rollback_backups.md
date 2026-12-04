# Rewrite-engine fault: a refused rollback leaves its backups in the workspace and its journal forever (zin-build, 23 Nov 2026)

Engine: hoi4-agent-tools checkout `src/hoi4_agent_tools/core/transactions.ts` at e6689acd (4.19.0 merge), used by ZIN's `tools/content/apply.mts`.

## What happened
- Transaction `txn_c7ebfb2c-d7fb-4079-89e0-7c541199b844` (ZIN apply of the ec904abe2 build, 1,322 files, one batch) wrote every file between 17:44 and 17:51.
- During it, another lane appended lines to `art/source/provenance.jsonl`, one of the targets. ZIN's `postValidate` hash check failed on that file.
- `restoreBeforeState` (transactions.ts about line 1465) checks every file before restoring any. The changed file matched neither its before nor its after hash, so it threw `TRANSACTION_ROLLBACK_STALE` before restoring anything. That is right: it kept the other lane's bytes and left the tree consistently applied.
- The manifest was written as `state: failed`, `rollbackStatus: failed`.

## The fault
1. **Backups stay in the workspace.** Apply moves each target to `<target>.hoi4-agent-<txn>.backup` inside the workspace (about lines 868 and 982). They are removed only on a successful apply (about line 1074) or a completed restoration (about lines 1494 to 1505). A refused rollback removes none, so 1,304 backup files stayed in the mod tree. They show stale text in searches (old "Ocean" names), and a sync or packager that copies the tree would carry them.
2. **Nothing cleans them up later.** `recoverTransaction` acts only on `applying` and `rolling_back`. `pruneExpiredJournals` removes expired journals of the current root only when they are `planned` or `rolled_back`, never `failed`. So the 218 MB journal (before-blobs) stays forever and counts against the journal quota. There is no discard or acknowledge route for a failed journal.

## Suggested engine fixes
- On a refused rollback, delete the backup of every file whose current bytes still equal its `afterSha256`; those files are applied and their before-bytes are already in the journal's blobs. Keep, or move out of the tree, only the backups of the conflicting files, and name those in the error.
- Better: never put backups in the workspace. The journal already holds verified before-blobs.
- Add an explicit route to discard a `failed` journal (with its owner check), and let `pruneExpiredJournals` reclaim an expired `failed` journal once the workspace verifies as its after-state.

## What zin-build did by hand
- Removed exactly the 1,304 files named `*.hoi4-agent-txn_c7ebfb2c-d7fb-4079-89e0-7c541199b844.backup`. None was tracked. Each original was tracked and equal to HEAD; the 1,304th backed up `gfx/interface/zin/dialogs/event_minimize.dds`, whose deletion is committed.
- Removed only that transaction's cache directory `~/.zin-content-workflow/storage/zin/cache/transactions/txn_c7ebfb2c-...`. The engine's own `removeOrphanJournalHeads` drops its head on the next prune.
- A converging re-apply right after (transaction `txn_673f1200-...`, 1 file) ended `applied`, so the engine was not blocked. The ZIN commit is 5ce2aeac5.
