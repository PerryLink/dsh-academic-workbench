---
name: academic-submission
description: 科研论文投稿工作台：用现有工具做结构/报告规范/声明、统计、引文、撤稿、图像、复现清单和审稿回复检查，输出带定位的问题清单与证据。
whenToUse: 用户准备投稿、做投稿前自检、需要审稿回复覆盖/复现清单或论文预检报告时。
---

# 学术论文预检与投稿工作台

## 前置

- `@perrylink/dsh-research-suite`（`manuscript_check`、`statcheck`、`cite_verify`、`claim_check`、`retraction_watch`、`repro_audit`、`research_report` 等）
- `dsh-research-skills`（`manuscript-preflight`、`reviewer-response` 等 SOP）
- `dsh-deliverables`（需要 HTML/Word 交付时用 `research-deliver`）
- 工具缺失时明确“未运行”；不要用模型记忆替代检查。

## 硬规则

- 只检查用户提供的稿件/材料；不补造数据、不代写、不替作者投递。
- 检查结论必须有定位（章节/字符范围/页/claim id）；列出“未检查项”。
- 不声称期刊录用标准已满足；不替代编辑/审稿人/导师。
- 图像只报告疑似重复/匹配区域，不判断“造假”；统计/引文仅报告可复核结果。
- 稿件未发表内容不上传云端；结果留在本地/用户指定目录。
- 保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态，不把未核验改成已核验。

## 步骤

1. **锁范围**：稿件版本、目标期刊/报告规范、补充材料、数据/代码是否提供、截止时间。
2. **结构/声明**：`manuscript_check`、`reporting_check`，按 CONSORT/STROBE/PRISMA 等起始清单输出缺失项与定位。
3. **统计**：`statcheck` 检查 t/F/χ²/r/z、df、p；报告不一致项，不解释为“造假”。
4. **引文/claim**：`cite_verify`、`claim_check`、`retraction_watch`；逐条给 verdict；未找到/未核验单列。
5. **图像**：如图片可用，运行 `image_integrity`；只列疑似区域。
6. **复现**：`repro_audit` 生成代码/环境/数据/seed/图哈希清单；不执行项目代码。
7. **投稿包**：`submission_pack` 扫描封面信、图编号、表格、补充材料与声明。
8. **审稿回复**：用 `response_letter` 或 `reviewer-response` 做逐条覆盖矩阵；不接受/未回应项显式。
9. **交付**：`research_report` 记录证据，`research-deliver` 输出 HTML/Word；附问题清单、复现报告卡、未检查项。

## 输出

- 检查项/结论/定位/未检查项；复现报告卡；审稿回复覆盖表（如适用）。
- 修复顺序：阻断 → 警告 → 可选。
- 证据引用/哈希；不构成录用、伦理或法律意见。
