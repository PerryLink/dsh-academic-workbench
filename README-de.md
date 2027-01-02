# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

**Auditierbare Forschungs-Workbench (skill-only) für DeepSeek Harness: bietet den Befehl `/science`, das Preset `Academic research` sowie drei wissenschaftliche Workflow-Skills.**

> Kompatibilität: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Nur Skills

## Schnellstart

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

Installieren Sie bei Bedarf ergänzende Forschungs-Plugins (`dsh-research-pack` usw.) und starten Sie über `Academic research` oder `/science`.

## Kernfunktionen

- **Manuskript-Vorprüfung (`academic-submission`)**: Orchestriert Zitationsprüfung, Behauptungsabgleich, Statistik-Audit und Retraction-Watch.
- **Förderung & Ethik (`academic-grant-ethics`)**: Koordiniert Antragsprüfung, IRB-Checklisten, DMP und Dataset-Cards.
- **Systematische Übersicht (`academic-sr-meta`)**: Begleitet PRISMA-Protokolle, Screening-Register und Meta-Analysen.

## Befehle & Werkzeuge

| Typ | Name | Beschreibung |
| --- | --- | --- |
| Slash-Befehl | `/science` | Forschungs-Workbench-Führung starten |
| Preset | `Academic research` | Standard-Orchestrierung für auditierbare Forschung |
| Skill | `academic-submission` | Manuskript-Vorprüfung und Einreichungs-Workflow |
| Skill | `academic-grant-ethics` | Förderung, IRB-Ethik, DMP und Dataset-Cards |
| Skill | `academic-sr-meta` | Systematische Übersicht und Meta-Analyse |

## Konfiguration

Keine zusätzlichen Konfigurationsschlüssel erforderlich. Siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen & Einschränkungen

- Keine neuen Werkzeuge, kein Dateisystem-I/O, kein Netzwerkzugriff und keine externen Modellaufrufe.
- Fehlt ein zugrunde liegendes Plugin, wird der Schritt ausdrücklich als „not run“ ausgewiesen.

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

Lizenziert unter [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
