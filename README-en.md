# dsh-academic-workbench

An **academic research workbench** (skill-only plugin) for DeepSeek Harness. It registers three skills — `academic-submission` (manuscript preflight/submission), `academic-grant-ethics` (grants, ethics, DMP, datasets) and `academic-sr-meta` (systematic review/meta-analysis) — plus the `/science` command and an `Academic research` preset built from existing host plugins. All actual computation and checks are performed by existing research tools; the package adds no tools, storage, network access or model calls.

> **Unofficial plugin**: community-maintained, not affiliated with or endorsed by DeepSeek; not reviewed, certified or security-audited by DeepSeek. It is an “auditable research workbench”, not a general search/PDF/LaTeX/experiment/compute workbench.
> 中文: [README.md](README.md)

Last verified: 2026-12-19 · DeepSeek Harness `0.3.0-rc.4` (`dsh --version`) · Node `v24.22.3`.

## Install (npm)

Version 0.1.3 is available on npm:

```sh
dsh plugin --profile <name> add dsh-academic-workbench@0.1.3
```

Alternatively, download `dsh-academic-workbench-0.1.2.tgz` from the [latest Release](https://github.com/PerryLink/dsh-academic-workbench/releases/latest) and install it offline:

```sh
dsh plugin --profile <name> add ./dsh-academic-workbench-0.1.2.tgz
```

Prerequisites:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-suite
dsh plugin --profile <name> add dsh-research-skills
dsh plugin --profile <name> add dsh-grant-cn
dsh plugin --profile <name> add dsh-nsfc-form-check
dsh plugin --profile <name> add dsh-irb
dsh plugin --profile <name> add dsh-dmp
dsh plugin --profile <name> add dsh-dataset-card
dsh plugin --profile <name> add dsh-lit-harvest
dsh plugin --profile <name> add dsh-sr-ledger
dsh plugin --profile <name> add dsh-meta-analysis
dsh plugin --profile <name> add dsh-deliverables
```

If the research suite is not yet on npm, install it from its README via a pinned GitHub commit. Missing tools are reported explicitly as “not run”.

## 3–5 minute quick start

1. Install this package and the prerequisites above.
2. Start the profile (for example `dsh web`), choose **Academic research** in the preset list if the host lists it, or stay on **Standard** and use `/science`.
3. Type `/science submission check samples/manuscript-sample.md` for a submission preflight, or `/science grant` / `/science sr`; the synthetic samples are `samples/manuscript-sample.md`, `samples/irb-sample.json` and `samples/dmp-sample.json`.
4. Expected behavior: tools such as `manuscript_check` report localized missing items/findings; statistics, citation, retraction and reproducibility checks report only reviewable results; list “not checked” items explicitly; missing tools are reported as “not run”.
5. Boundaries: ethics/funding/journals receive lists, gaps and evidence only — never an “approved/compliant/accepted/funded” conclusion; no ghostwriting of manuscripts or applications; no fabricated citations or data; inclusion/exclusion and RoB/GRADE decisions stay with humans.
6. The `Academic research` preset only composes existing host plugins and adds a persona constraint (`cordis.patch.yml` entry `preset-science`, `id: science`); it implements no UI and adds no tools. See [samples/README.md](samples/README.md) for synthetic samples and acceptance steps.

## What it does

- `academic-submission`: pre-submission structure/reporting guidelines/statements, statistics, citations, retractions, images, reproducibility checklist and reviewer-response coverage; outputs a findings list and reproducibility report card.
- `academic-grant-ethics`: grant/NSFC preflight, ethics checklist, DMP and dataset cards; lists and gaps only, no approval/compliance conclusions.
- `academic-sr-meta`: systematic review and meta-analysis; PRISMA counts, dual-screening trace, pooled effects/heterogeneity, evidence pack; does not perform search or inclusion decisions.
- Produces HTML/Word/PPT through `research-deliver` from `dsh-deliverables`.

## Security, permissions and data

- **Skill-only plus an existing-plugin preset**: runtime code only loads the skills and registers commands; the preset composes existing host plugins and defines no new tools, storage or external endpoint.
- **Permissions**: calls only installed research tools; does not replace search/submission/ethics systems; actual permissions come from the prerequisite packages and the DSH permission model.
- **Credentials**: never reads, stores or transmits passwords, OTPs, verification codes or API keys.
- **Data**: the package itself sends no data out; unpublished full texts, raw data and personal information do not go to the model, logs or screenshots; PII is handled locally/redacted; datasets keep only hashes and detection results. Host web/fs tools reused by the preset remain governed by DSH and profile permissions.
- **Telemetry**: none. No analytics, crash reporting or external endpoints.

## Boundaries

- Does not replace search/PDF/translation/LaTeX/lab notebooks/ELN/LIMS/GPU/compute/general editing.
- Does not replace IRB, funder, journal, advisor or author decisions; no “approved/compliant/accepted/funded” conclusions.
- No ghostwriting of manuscripts/applications; no fabricated citations/data; do not hide unchecked items.
- No upload of unpublished full texts/raw data to the cloud; manage authorization, redaction and local retention.
- Images report suspected/duplicated regions only, not “fraud”; statistics/citations report only locatable results.

## Compatibility and verification

- `engines.node`: `^22.19.0 || >=24.0.0`; `engines.dsh`: covers `0.2.x` through `<0.4.0-0`. Verified with DeepSeek Harness `0.3.0-rc.4` and Node `v24.22.3`; as of 2026-12-19 `0.3.0` final had not been released, so no claim is made for `0.3.0` final.
- 2026-12-19: `npm test` **11/11 passed** (skill loading, frontmatter edges, command registration/fallback, package metadata).
- 2026-12-19: installed this package's tarball into a temporary `DSH_HOME` profile and confirmed its plugin row in `--dump-config`; all five workbench packages install this way.
- Not run against real manuscripts/ethics/funding applications; `samples/` is synthetic, not a real manuscript or a ready-to-submit official template, and `demo.html` is a static demo page, not a DSH screenshot. The bundled `scripts/e2e.mjs` can smoke-test the install chain.

## License

Apache-2.0
