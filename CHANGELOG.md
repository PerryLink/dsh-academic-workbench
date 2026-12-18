# Changelog

## 0.1.1 — 2026-12-18

- Compatibility: declare DeepSeek Harness `0.3.0-rc.4` support in `engines.dsh` (append `>=0.3.0-0 <0.4.0-0`; existing clauses kept), add the README verification stamp (`dsh-v0.3.0-rc.4` / 2026-12-18) and record the 2026-12-18 verification run. No runtime or skill-content change.
- Bump the GitHub Release tarball names in the README to 0.1.1.

## 0.1.0

- First skill-only academic workbench package.
- Registers `academic-submission`, `academic-grant-ethics` and `academic-sr-meta`.
- Reuses existing evidence, preflight, grant/NSFC, IRB, DMP, dataset, SR and meta-analysis tools; no new checker, storage or evidence format.
