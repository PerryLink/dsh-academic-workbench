---
name: academic-grant-ethics
description: 课题与伦理工作台：用现有工具做基金/NSFC 形式、预算、伦理、DMP、数据集预检；只出清单、缺口与证据，不出通过/合规结论。
whenToUse: 用户要报基金/课题、准备伦理/IRB、写 DMP、做数据集卡或检查申请书附件时。
---

# 课题、伦理、DMP 与数据集

## 前置

- `dsh-grant-cn`、`dsh-nsfc-form-check`、`dsh-irb`、`dsh-dmp`、`dsh-dataset-card`
- `dsh-research-skills`（`data-management-plan` 等 SOP）
- `dsh-deliverables`（需要 Word/HTML 时用 `research-deliver`）
- 工具缺失时明确“未运行”；不要替代官方系统/模板。

## 硬规则

- **不做**伦理批准、合规判定、资助获批预测或法律意见。
- 不代写申请书正文；可以整理清单、预算算术、形式项、缺口。
- 指南/模板以当年官方为准；不内置未经验证的费率/额度/年龄规则。
- 数据集只保存哈希与检测结果；不把原始行/个人信息上传模型；IRB/DMP 由申请人/机构负责。
- 所有缺失项和未运行项显式；保留 `not_checked`。

## 步骤

1. **锁范围**：基金/项目类型、年度指南、申请人/单位、预算、伦理类型、数据计划、截止日期。
2. **基金**：运行 `grant_check`、`grant_budget`、`grant_pack`、`grant_report`（如安装）；列出材料/预算/形式缺口；不评判学术质量。
3. **NSFC 形式**：`nsfc_form_check`；检查匿名线索、敏感词、长度、附件；结果不等同于审查通过。
4. **伦理**：`irb_check`、`irb_risk`、`irb_export`；列 18 项清单/风险/保护措施；附“不是 IRB 决定”。
5. **DMP**：`dmp_scaffold`、`dmp_check`、`dmp_export`；列 10 节完整性/共享/留存/安全缺口；不替代资助方模板。
6. **数据集卡**：`dataset_inspect`、`dataset_pii`、`dataset_card`；PII 只在本地/脱敏，不存原始行。
7. **交付**：清单/报告/导出；需要格式交付时调用 `research-deliver`。
8. **人工签核**：申请人、伦理委员会、资助方各自负责；AI 不签字。

## 输出

- 基金/NSFC：预检报告、材料清单、预算算术、缺口。
- 伦理：预审清单、风险/保护建议、导入/审批清单。
- DMP/Datasheet：计划/数据卡 + 未检查/待确认项。
