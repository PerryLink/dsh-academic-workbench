# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**面向 DeepSeek Harness 的可稽核科研工作台（skill-only 外掛）：提供 `/science` 指令、`Academic research` 預設與 3 套科研工作流技能。**

> 相容性：DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 純技能零額外工具

## 快速上手

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

搭配 `dsh-research-pack`、`dsh-research-skills`、`dsh-grant-cn` 等前置科研外掛後，切換至 `Academic research` 預設或輸入 `/science` 即可開始。

## 核心能力

- **論文預檢與投稿（`academic-submission`）**：編排引用核驗、論斷核對、統計複算與撤稿預警。
- **課題與倫理合規（`academic-grant-ethics`）**：串聯基金申報核查、倫理審查清單、DMP 與資料集卡片。
- **系統綜述與統合分析（`academic-sr-meta`）**：引導 PRISMA 檢索台帳、篩選紀錄與統合分析複算。

## 指令與工具

| 入口類型 | 名稱 | 說明 |
| --- | --- | --- |
| 斜線指令 | `/science` | 喚醒科研工作台工作流引導 |
| 預設 | `Academic research` | 啟用可稽核科研編排預設 |
| 技能 | `academic-submission` | 論文預檢與投稿全流程編排 |
| 技能 | `academic-grant-ethics` | 課題申報、倫理審查、DMP 與資料集卡片編排 |
| 技能 | `academic-sr-meta` | 系統綜述台帳與統合分析編排 |

## 配置

無需額外設定鍵，詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界與已知限制

- 不新增工具、不讀寫本機檔案、不連網、不呼叫外部模型 API。
- 缺少前置科研外掛的步驟會明確標示「未運行（not run）」，絕不偽造結果。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

採用 [Apache-2.0](LICENSE) 授權條款。Community plugin, not affiliated with DeepSeek.
