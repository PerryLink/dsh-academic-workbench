# dsh-academic-workbench

**Auditable academic research workbench (skill-only plugin) for DeepSeek Harness, providing `/science`, the `Academic research` preset, and 3 workflow skills.**

[简体中文](README.md)

<!-- automd:npm-downloads -->
> npm total downloads: **780** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-academic-workbench); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

`dsh-academic-workbench` is a lightweight, skill-only workbench plugin for DeepSeek Harness. It registers three structured research skills — `academic-submission`, `academic-grant-ethics`, and `academic-sr-meta` — together with the `/science` command and the `Academic research` preset.

All computations, checks, and evidence recording are delegated to existing research plugins mounted in the host. This plugin adds no new tools, no local storage, no network calls, and no extra model invocations.

## Quick Start

Install from npm into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

You can also download the `.tgz` tarball from the [latest Release](https://github.com/PerryLink/dsh-academic-workbench/releases/latest) for offline installation. Recommended companion packages:

```bash
dsh plugin --profile <name> add dsh-research-pack
dsh plugin --profile <name> add dsh-research-skills
dsh plugin --profile <name> add dsh-grant-cn
dsh plugin --profile <name> add dsh-nsfc-form-check
```

> **Before you start**: This is a **skill-only orchestration plugin (CLI-installed; showing `not-bundle` in Desktop GUI is expected)**. Install the canonical research suite `dsh-research-pack` (formerly `dsh-research-suite`) first and run `research_doctor` in chat to verify underlying tools; any missing companion plugin is reported as "not run".

Switch to the `Academic research` preset or run `/science` (for example: `/science Run the pre-submission checklist on the draft manuscript in this directory`) to start a guided workflow.

## Core Capabilities

- **Submission Pre-Check (`academic-submission`)**: Orchestrates citation verification, claim checking, statistical checks, retraction screening, and manuscript compliance.
- **Grant & Ethics Compliance (`academic-grant-ethics`)**: Coordinates domestic grant checks, IRB ethics checklists, data management plans (DMP), and dataset cards.
- **Systematic Review & Meta-Analysis (`academic-sr-meta`)**: Guides PRISMA screening ledgers and reproducible meta-analysis workflows.
- **`/science` Command & `Academic research` Preset**: Provides a single entry point to activate the workbench rules and skill routing.

## How It Works

1. You invoke `/science` or select the `Academic research` preset to start a task.
2. The active skill inspects which underlying research tools are mounted in the current DeepSeek Harness session and dispatches checks in order.
3. Whenever an expected companion plugin is not installed, the workbench explicitly reports that step as "not run" rather than guessing or fabricating results.

## Commands, Tools & UI

| Surface | Name | Purpose |
| --- | --- | --- |
| Command | `/science` | Launches the academic research workbench workflow |
| Preset | `Academic research` | Activates the auditable research orchestration preset |
| Skill | `academic-submission` | End-to-end manuscript pre-check and submission workflow |
| Skill | `academic-grant-ethics` | Grant, ethics/IRB, DMP, and dataset card workflow |
| Skill | `academic-sr-meta` | Systematic review ledger and meta-analysis workflow |

## Configuration

This skill-only plugin requires no configuration. See [docs/configuration.md](docs/configuration.md) for mount details and companion package notes.

## Security Boundaries, Permissions & Known Limitations

- **Zero extra permissions**: Registers no executable tools, performs no file I/O, makes no network requests, and issues no direct model calls.
- **Honest degradation**: Missing companion tools are transparently reported as "not run".
- **Scope**: Designed for orchestrating auditable research plugins; it is not a general web search engine, PDF/LaTeX compiler, or compute runner.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1` · Node.js `>= 22.19.0` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensions & Advanced Usage

- **Modular installation**: Install only the subset of companion plugins you need (for example, `dsh-research-pack` for manuscript and review workflows, or add `dsh-grant-cn`, `dsh-irb`, `dsh-dmp`, and `dsh-dataset-card` for grant and compliance work).

## FAQ

**Can I use `dsh-academic-workbench` without installing every companion plugin?**
Yes. Installed tools run normally, and any step whose tool is absent is explicitly reported as "not run".

**Does this plugin send my manuscript to external servers?**
No. `dsh-academic-workbench` contains no network code; any network behavior comes strictly from the underlying research plugins you choose to install.

## Ecosystem & Interoperability

`dsh-academic-workbench` sits on top of `dsh-research-pack`, `dsh-research-skills`, `dsh-grant-cn`, `dsh-nsfc-form-check`, and related PerryLink research plugins. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek and not officially audited or certified.

<!-- automd:footer -->
