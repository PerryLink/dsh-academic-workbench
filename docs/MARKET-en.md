# Academic Workbench (dsh-academic-workbench)

Skill-only auditable research workbench for DeepSeek Harness. Registers the `/science` command, `Academic research` preset, and three research workflow skills that orchestrate installed research plugins without adding new tools or network permissions.

## Bundled Workflow Skills

- **`academic-submission`**: Orchestrates manuscript preflight (citation verification, claim checks, statistical audits, retraction watch, and formatting checks).
- **`academic-grant-ethics`**: Coordinates grant application reviews, IRB ethics checklists, Data Management Plans (DMP), and dataset cards.
- **`academic-sr-meta`**: Guides PRISMA search logs, screening ledgers, and quantitative meta-analysis recomputation.

## Security Boundaries & Honest Degradation

- Registers zero new agent tools, performs zero filesystem I/O, and makes zero network or model calls.
- Delegates actual checks to installed companion plugins (e.g., `dsh-research-pack`, `dsh-grant-cn`); any missing dependency step is explicitly reported as "not run".
