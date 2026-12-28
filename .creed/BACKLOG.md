# AgentCreed Backlog

<!-- ↓↓↓ agentcreed ↓↓↓ -->

This file is used to collect tasks for the project codebase discovered during development (e.g. refactoring, duplicated or unused code, bugs, missing tests, missing or outdated documentation, changes out of the current task scope). Findings about agent instructions belong in `SUGGESTIONS.md`.

This file holds pending tasks only, as a numbered list. Resolved items are deleted, never marked as done. When resolved items are deleted, the remaining items are renumbered.

<!-- ↑↑↑ agentcreed ↑↑↑ -->

1. [QA][High][Data integrity] Concurrent updates to the same file can lose one caller's change.
   - Basis: inferred
   - Evidence: `src/_private/file-helpers.ts:59`, `src/functions/update-text-file.ts:23`, `src/functions/update-json-file.ts:42`, `src/functions/update-yaml-file.ts:42`. Each update reads the current file and later writes a complete replacement, but the shared helpers have no per-file lock or compare-and-write protection.
   - Impact: Two callers updating the same file at the same time can both finish successfully while only the last complete replacement remains.
   - Fix and verify: Serialize updates for the same resolved path and preserve each caller's intended change, or document and test a no-concurrency guarantee. Add concurrent update tests that assert both changes remain.

2. [QA][Medium][Data integrity] File updates and creations are not atomic.
   - Basis: inferred
   - Evidence: `src/_private/file-helpers.ts:74`, `src/_private/file-helpers.ts:96-97`. Update and create operations write directly to the target path with `writeFileSync`; they have no temporary-file, rename, or rollback step.
   - Impact: A failure during writing can leave an existing file truncated or only partially replaced, and callers may not be able to safely retry.
   - Fix and verify: Write to a sibling temporary file, flush and rename it into place, and preserve the prior file if the operation fails. Test an injected write failure for both existing and missing targets.
