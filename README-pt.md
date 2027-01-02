# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**Bancada de pesquisa acadêmica auditável (skill-only) para DeepSeek Harness: fornece o comando `/science`, o preset `Academic research` e três habilidades de fluxo de pesquisa.**

> Compatibilidade: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Somente habilidades

## Início rápido

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

Instale os plugins de pesquisa complementares desejados (`dsh-research-pack`, etc.) e use o preset `Academic research` ou `/science`.

## Recursos principais

- **Pré-checagem de manuscritos (`academic-submission`)**: Orquestra verificação de citações, alegações, auditoria estatística e alerta de retratações.
- **Fomento e ética (`academic-grant-ethics`)**: Coordena revisão de propostas, checklists IRB, DMP e fichas de datasets.
- **Revisão sistemática (`academic-sr-meta`)**: Orienta registros PRISMA, triagem e recálculo de meta-análise.

## Comandos e ferramentas

| Tipo | Nome | Descrição |
| --- | --- | --- |
| Comando slash | `/science` | Inicia o fluxo da bancada acadêmica |
| Preset | `Academic research` | Ativa a orquestração de pesquisa auditável |
| Habilidade | `academic-submission` | Fluxo de pré-checagem e submissão de artigos |
| Habilidade | `academic-grant-ethics` | Fomento, ética IRB, DMP e fichas de datasets |
| Habilidade | `academic-sr-meta` | Revisão sistemática e meta-análise |

## Configuração

Nenhuma chave adicional é necessária. Veja [docs/configuration.md](docs/configuration.md).

## Limites de segurança e restrições

- Não registra novas ferramentas, não lê/grava arquivos e não faz chamadas de rede ou modelos externos.
- Etapas sem o plugin subjacente instalado são marcadas explicitamente como "not run".

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
