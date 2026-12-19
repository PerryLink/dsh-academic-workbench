---
name: academic-sr-meta
description: 系统综述与元分析工作台：用现有文献/筛选/合并工具完成 PRISMA 留痕、证据表、效应量与异质性/森林数据；不替代检索和纳入裁决。
whenToUse: 用户要做系统综述、PRISMA 流程、Meta 分析、证据表或森林图数据时。
---

# 系统综述与元分析

## 前置

- `dsh-lit-harvest`：`lit_search`、`lit_sufficiency`、`lit_harvest_run`
- `dsh-sr-ledger`：`sr_init`、`sr_import`、`sr_screen`、`sr_prisma`
- `dsh-meta-analysis`：`ma_pool`、`ma_convert`、`ma_report`
- `dsh-research-suite` 的 `claim_check`、`cite_verify`、`retraction_watch`、`research_report`
- `dsh-deliverables`：需要 HTML/Word 时用 `research-deliver`
- 工具缺失时写“未运行”，不要用模型记忆替代检索/筛选/合并。

## 硬规则

- 不替代 Elicit/PubMed/CNKI 的检索；只用已导出的记录或 `lit_search` 作为来源。
- 方案/PICO/纳排标准必须先写；两人筛选、冲突和裁决由人；模型不裁决纳入。
- RoB/GRADE 由人；不做自动化质量判断。
- Meta 分析只做已有方法（fixed/DL random、Q/I²/τ²、森林数据等）；不擅自扩展模型。
- 不隐藏未找到/未核验/撤稿；不把检索截断/失败当无结果。
- 不承诺发表或“系统综述合格”。

## 步骤

1. **方案**：明确问题/PICO、纳排、来源、时间窗、双人筛选流程；`sr_init` 建协议。
2. **导入**：`sr_import` 导入 RIS/BibTeX/CSL/CSV；记录去重和来源计数。
3. **补充检索**：按需 `lit_search` / `lit_harvest_run`；保留截断/失败；不替代人工检索策略。
4. **筛选**：`sr_screen` 记录纳入/排除/冲突；人工复核；`sr_prisma` 输出 PRISMA 计数。
5. **证据表**：整理研究、样本、效应量、SE/CI；`cite_verify`/`retraction_watch` 检查关键引用。
6. **合并**：`ma_convert`、`ma_pool`、`ma_report`；报告固定/随机效应、Q、I²、τ²、森林数据；不擅自加 meta 回归/亚组自动分析。
7. **交付**：`research_report` 记录，`research-deliver` 输出；附 PRISMA/证据表/森林数据/未检查项。
8. **人工复核**：作者/方法学家确认纳入、RoB/GRADE 与结论。

## 输出

- PRISMA 流程计数、筛选日志、证据表。
- 合并结果与异质性/森林数据；未检查/未找到/撤稿清单。
- 证据包；不构成方法学或发表保证。
