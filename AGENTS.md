# Project instructions

Read `CONTRIBUTING.md` before changing this project.

The owner authorizes committing and pushing every verified playable milestone to
`EiNSTeiN-/astra-tomb-raider-test`. Follow the publication exclusions in
`.gitignore`, review the staged content, and preserve asset attribution. Do not
publish private data or claim unverified graphics, pacing, or audio quality.

## Ongoing disk cleanup

Manage temporary disk usage throughout development. Review retained files after
large capture or profiling batches, at milestone completion, when changing
tasks, and before pausing or handing off. During long investigations, remove
superseded runs incrementally instead of keeping every iteration. Check disk
usage before starting another large artifact batch.

Keep dependencies, toolchains, caches, downloaded inputs, build outputs and
verification artifacts while they are useful for active development, pending
comparisons, unresolved failures or review. Avoid deleting useful cached output
only to regenerate or download it immediately. Record the purpose of substantial
retained temporary data and when it can be removed in the current resume notes.

Once those files are no longer needed, promptly remove obsolete captures,
recordings, profiles, logs, reports, archived checkouts, duplicate builds,
conversion intermediates and stale caches. Preserve concise findings and any
selected durable evidence in their intended locations before deleting bulk
artifacts. Keep temporary data under the ignored `local/staging/` directory.

Protect source code, uncommitted work, required runtime assets, intentional
documentation images, licenses, provenance, user data, local configuration and
Git history. Retain the local Node installation and useful installed
dependencies while they support development. Confirm files are not in use before
removing them; skip protected mounts and never follow directory symlinks during
cleanup. Follow the CPU budget in `CONTRIBUTING.md`, and release finished
workers, browsers and preview servers promptly.
