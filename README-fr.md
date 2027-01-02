# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

**Établi de recherche académique auditable (skill-only) pour DeepSeek Harness : fournit la commande `/science`, le préréglage `Academic research` et trois compétences de workflow scientifique.**

> Compatibilité : DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Compétences uniquement

## Démarrage rapide

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

Installez au besoin les plugins scientifiques complémentaires (`dsh-research-pack`, etc.) puis activez `Academic research` ou `/science`.

## Capacités clés

- **Pré-vérification de manuscrits (`academic-submission`)** : Orchestre vérification des citations, affirmations, statistiques et rétractations.
- **Financements et éthique (`academic-grant-ethics`)** : Coordonne dossiers de subvention, listes IRB, DMP et fiches de jeux de données.
- **Revue systématique (`academic-sr-meta`)** : Guide les journaux PRISMA, le tri et les méta-analyses.

## Commandes et outils

| Type | Nom | Description |
| --- | --- | --- |
| Commande slash | `/science` | Lancer l'assistant d'établi de recherche |
| Préréglage | `Academic research` | Activer l'orchestration de recherche auditable |
| Compétence | `academic-submission` | Workflow de pré-vérification avant soumission |
| Compétence | `academic-grant-ethics` | Subventions, éthique IRB, DMP et fiches de données |
| Compétence | `academic-sr-meta` | Revue systématique et méta-analyse |

## Configuration

Aucune clé supplémentaire n'est requise. Voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité et restrictions

- Zéro nouvel outil, zéro E/S fichier, zéro appel réseau ou modèle externe.
- Toute étape dont le plugin sous-jacent est absent est signalée comme « not run ».

## Développement et licence

```bash
pnpm install
pnpm run check
```

Publié sous licence [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
