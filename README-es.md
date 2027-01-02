# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**Banco de trabajo de investigación auditable (skill-only) para DeepSeek Harness: ofrece el comando `/science`, el preajuste `Academic research` y tres habilidades de flujo de trabajo científico.**

> Compatibilidad: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Solo habilidades

## Inicio rápido

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

Instala los complementos científicos auxiliares que necesites (`dsh-research-pack`, etc.) y activa el preajuste `Academic research` o el comando `/science`.

## Capacidades principales

- **Revisión previa de manuscritos (`academic-submission`)**: Orquesta verificación de citas, contraste de afirmaciones, auditoría estadística y alertas de retractación.
- **Subvenciones y ética (`academic-grant-ethics`)**: Coordina revisión de solicitudes, listas IRB, planes DMP y fichas de conjuntos de datos.
- **Revisión sistemática (`academic-sr-meta`)**: Guía registros PRISMA, cribado y recálculo de metaanálisis.

## Comandos y herramientas

| Tipo | Nombre | Descripción |
| --- | --- | --- |
| Comando slash | `/science` | Inicia el flujo de trabajo de investigación |
| Preajuste | `Academic research` | Activa la orquestación científica auditable |
| Habilidad | `academic-submission` | Flujo completo de prechequeo de manuscritos |
| Habilidad | `academic-grant-ethics` | Subvenciones, ética IRB, DMP y fichas de datos |
| Habilidad | `academic-sr-meta` | Revisión sistemática y metaanálisis |

## Configuración

No requiere claves adicionales. Consulta [docs/configuration.md](docs/configuration.md).

## Límites de seguridad y restricciones

- Sin herramientas nuevas, sin E/S local, sin red ni llamadas externas a modelos.
- Si falta un complemento subyacente, el paso se informa explícitamente como "not run".

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
