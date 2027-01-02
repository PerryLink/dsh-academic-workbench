# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

**Аудируемая научная рабочая среда (skill-only) для DeepSeek Harness: предоставляет команду `/science`, пресет `Academic research` и три навыка для исследовательских процессов.**

> Совместимость: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Только навыки

## Быстрый старт

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

При необходимости установите сопутствующие научные плагины (`dsh-research-pack` и др.) и используйте пресет `Academic research` или команду `/science`.

## Основные возможности

- **Предпубликационная проверка (`academic-submission`)**: Оркестрация проверки ссылок, утверждений, статистики и отзывов статей.
- **Гранты и этика (`academic-grant-ethics`)**: Проверка грантовых заявок, чек-листов IRB, DMP и карточек датасетов.
- **Систематический обзор (`academic-sr-meta`)**: Ведение журналов PRISMA, реестра отбора и пересчёта мета-анализа.

## Команды и инструменты

| Тип | Название | Описание |
| --- | --- | --- |
| Слэш-команда | `/science` | Запуск сценариев научной рабочей среды |
| Пресет | `Academic research` | Пресет для аудируемой оркестрации исследований |
| Навык | `academic-submission` | Проверка рукописи перед подачей |
| Навык | `academic-grant-ethics` | Гранты, этика IRB, DMP и карточки датасетов |
| Навык | `academic-sr-meta` | Систематический обзор и мета-анализ |

## Конфигурация

Дополнительные ключи конфигурации не требуются. Подробнее см. [docs/configuration.md](docs/configuration.md).

## Границы безопасности и ограничения

- Не добавляет новых инструментов, не обращается к диску, сети или внешним моделям.
- При отсутствии нужного базового плагина шаг явно помечается как «not run».

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Лицензия [Apache-2.0](LICENSE). Community plugin, not affiliated with DeepSeek.
