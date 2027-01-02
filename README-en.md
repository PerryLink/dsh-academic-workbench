# dsh-academic-workbench

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**Skill-only auditable academic research workbench for DeepSeek Harness: provides the `/science` command, `Academic research` preset, and three research workflow skills orchestrating installed research plugins.**

> Compatibility: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Skill-only · See [Market Detail (EN)](docs/MARKET-en.md) / [市场详情（中文）](docs/MARKET-zh.md)

## Quick Start

Install the plugin into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

This plugin is a skill-only orchestration layer (`not-bundle` in Desktop GUI is expected). Install companion research plugins as needed (`dsh-research-pack`, `dsh-research-skills`, `dsh-grant-cn`, `dsh-nsfc-form-check`) and run `research_doctor` to verify available tools.

Switch to the `Academic research` preset or invoke `/science` in chat, e.g.: `/science Check the manuscript draft in this folder against the pre-submission checklist.`

## Core Capabilities

- **Manuscript preflight (`academic-submission`)**: Orchestrates citation verification, claim checks, statistical audits, retraction watch, and manuscript formatting checks.
- **Grant & ethics compliance (`academic-grant-ethics`)**: Coordinates grant form checks, IRB ethics checklists, Data Management Plans (DMP), and dataset cards.
- **Systematic review & meta-analysis (`academic-sr-meta`)**: Guides PRISMA search logs, screening ledgers, and quantitative meta-analysis recomputation.
- **`/science` command & `Academic research` preset**: Loads auditable research workflow prompts and tool orchestration rules in one step.

## Commands & Tools

Registers zero new agent tools; exposes one slash command, one preset, and three workflow skills:

| Surface | Name | Purpose |
| --- | --- | --- |
| Slash command | `/science` | Launch the academic research workbench guidance |
| Preset | `Academic research` | Enable default orchestration preset for auditable research |
| Skill | `academic-submission` | End-to-end manuscript preflight and submission workflow |
| Skill | `academic-grant-ethics` | Grant application, IRB ethics, DMP, and dataset card workflow |
| Skill | `academic-sr-meta` | Systematic review ledger and meta-analysis workflow |

## Configuration

Skill-only orchestration layer with zero extra config keys. See [docs/configuration.md](docs/configuration.md) for mounting details and companion plugin lists.

## Security Boundaries & Limitations

- **Zero extra permissions**: Registers no new tools, performs no local file I/O, makes no network requests, and calls no external model APIs.
- **Honest degradation**: Any step whose underlying research plugin is missing is explicitly reported as "not run" rather than fabricated.
- **Scope**: Focused on auditable orchestration over installed plugins; does not bundle web search or PDF/LaTeX compilers. See [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
